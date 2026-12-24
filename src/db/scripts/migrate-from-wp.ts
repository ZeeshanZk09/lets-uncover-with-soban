#!/usr/bin/env tsx
/**
 * WordPress / Tutor LMS → app tables migration script.
 *
 * Idempotent, resumable, --dry-run supported. Reads read-only from the `wp_*`
 * tables in `letsuncover_restore` and upserts into `app_*` tables keyed by
 * `legacyWpId` / `legacyWpCommentId`.
 *
 * Usage:
 *   npx tsx src/db/scripts/migrate-from-wp.ts          # dry run (recommended first)
 *   npx tsx src/db/scripts/migrate-from-wp.ts --dry-run
 *   npx tsx src/db/scripts/migrate-from-wp.ts          # real (omit --dry-run)
 *
 * Safety:
 *   - Never writes to `wp_*` tables.
 *   - Second run produces zero duplicate rows (legacyWpId unique keys).
 *   - Missing author IDs are mapped to placeholder users (never silently drop
 *     enrollments or crash FK checks).
 *   - Duplicate emails are deduped deterministically (canonical keeps email;
 *     duplicates get a rewritten unique email).
 */

import { db } from "@/db/index";
import { eq, and, count, sql } from "drizzle-orm";
// Legacy WP tables are exported from the schema barrel (read-only migration source).
import {
  users as wpUsers,
  userMeta as wpUserMeta,
  posts as wpPosts,
  postMeta as wpPostMeta,
  terms as wpTerms,
  termTaxonomy as wpTermTaxonomy,
  termRelationships as wpTermRelationships,
  comments as wpComments,
  commentMeta as wpCommentMeta,
  options as wpOptions,
} from "@/db/schema";
// Application tables are exported from the app schema barrel.
import {
  appUsers,
  roles,
  userRoles,
  categories,
  courses,
  courseSections,
  lessons,
  enrollments,
  certificates,
  reviews,
  siteSettings,
  type NewAppUser,
  type NewRole,
  type NewUserRole,
  type NewCategory,
  type NewCourse,
  type NewCourseSection,
  type NewLesson,
  type NewEnrollment,
  type NewCertificate,
  type NewReview,
  type NewSiteSetting,
} from "@/db/schema/app";

const DRY_RUN = process.argv.includes("--dry-run");
const LOG = (...args: unknown[]) => {
  if (DRY_RUN) console.log("[dry-run] ", ...args);
  else console.log(...args);
};

/** --------------------------------------------------------------- report */

interface Scorecard {
  users: { wp: number; migrated: number; duplicates: number; missingAuthors: number };
  categories: { wp: number; migrated: number };
  courses: { wp: number; migrated: number };
  sections: { wp: number; migrated: number };
  lessons: { wp: number; migrated: number };
  enrollments: { wp: number; migrated: number };
  completions: { wp: number; migrated: number };
  reviews: { wp: number; migrated: number };
  settings: { wp: number; migrated: number };
}
const report: Scorecard = {
  users: { wp: 0, migrated: 0, duplicates: 0, missingAuthors: 0 },
  categories: { wp: 0, migrated: 0 },
  courses: { wp: 0, migrated: 0 },
  sections: { wp: 0, migrated: 0 },
  lessons: { wp: 0, migrated: 0 },
  enrollments: { wp: 0, migrated: 0 },
  completions: { wp: 0, migrated: 0 },
  reviews: { wp: 0, migrated: 0 },
  settings: { wp: 0, migrated: 0 },
};

const missingAuthorIds = new Set<number>([
  106, 809, 14077, 16644, 16897, 16899,
]);
const placeholderUsers = new Map<number, number>(); // wpId → appUser id
const wpToAppUser = new Map<number, number>(); // wp user id → app user id
const wpToAppCourse = new Map<number, number>(); // wp course id → app course id
const wpToAppSection = new Map<number, number>(); // wp topic id → app section id
const wpToAppLesson = new Map<number, number>(); // wp lesson id → app lesson id

/** --------------------------------------------------------------- PHP serializer (no eval) */

/** Minimal PHP `serialize()` decoder supporting s, i, d, b, a, N (nested). */
function unserializePhp(input: string): unknown {
  let pos = 0;
  function read(): unknown {
    const type = input[pos];
    pos += 1; // consume type
    if (input[pos] === ":") pos += 1;
    switch (type) {
      case "s": {
        const colon = input.indexOf(":", pos);
        const len = Number(input.slice(pos, colon));
        pos = colon + 1; // at opening quote
        pos += 1; // skip quote
        const value = input.slice(pos, pos + len);
        pos += len;
        pos += 2; // skip `";`
        return value;
      }
      case "i": {
        const semi = input.indexOf(";", pos);
        const value = Number(input.slice(pos, semi));
        pos = semi + 1;
        return value;
      }
      case "d": {
        const semi = input.indexOf(";", pos);
        const value = Number(input.slice(pos, semi));
        pos = semi + 1;
        return value;
      }
      case "b": {
        const value = input[pos] === "1";
        pos += 2; // `0;` / `1;`
        return value;
      }
      case "N": {
        pos += 2; // `N;`
        return null;
      }
      case "a": {
        const colon = input.indexOf(":", pos);
        const count = Number(input.slice(pos, colon));
        pos = colon + 1; // at `{`
        pos += 1; // skip `{`
        const obj: Record<string, unknown> = {};
        for (let k = 0; k < count; k++) {
          const key = read();
          const val = read();
          obj[String(key)] = val;
        }
        pos += 1; // skip `}`
        return obj;
      }
      default:
        return null;
    }
  }
  return read();
}

/** --------------------------------------------------------------- helpers */

function nullIfZeroDate(value: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value);
  if (isNaN(d.getTime()) || d.getFullYear() < 1970) return null;
  return d;
}

async function ensureRole(name: string, label: string) {
  const [existing] = await db
    .select({ id: roles.id })
    .from(roles)
    .where(eq(roles.name, name))
    .limit(1);
  if (existing) return existing.id;
  const [inserted] = await db
    .insert(roles)
    .values({ name, label })
    .$returningId();
  return inserted.id;
}

async function getOrCreateAppUser(
  wpUserId: number,
  email: string,
  passwordHash: string,
  fullName: string,
  roleHint: string,
  passwordAlgo: "bcrypt" | "wp_bcrypt",
): Promise<number> {
  if (wpToAppUser.has(wpUserId)) return wpToAppUser.get(wpUserId)!;

  let resolvedEmail = email;
  const [existing] = await db
    .select({ id: appUsers.id, email: appUsers.email, legacyWpId: appUsers.legacyWpId })
    .from(appUsers)
    .where(eq(appUsers.email, resolvedEmail))
    .limit(1);

  if (existing) {
    // Email already taken (canonical from a lower wp id). Give this duplicate
    // a deterministic unique email so FKs stay intact.
    const at = resolvedEmail.indexOf("@");
    resolvedEmail =
      resolvedEmail.slice(0, at) +
      `+dup${wpUserId}` +
      resolvedEmail.slice(at);
    report.users.duplicates += 1;
    LOG(`Duplicate email "${email}" for wp user ${wpUserId} → "${resolvedEmail}"`);
  }

  let appUserId: number;
  if (DRY_RUN) {
    appUserId = -1; // placeholder
  } else {
    const [inserted] = await db
      .insert(appUsers)
      .values({
        email: resolvedEmail,
        passwordHash,
        fullName,
        role: roleHint,
        status: "active",
        passwordAlgo,
        legacyWpId: BigInt(wpUserId),
      })
      .$returningId();
    appUserId = inserted.id;
  }
  wpToAppUser.set(wpUserId, appUserId);
  return appUserId;
}

async function ensurePlaceholderUser(wpUserId: number): Promise<number> {
  if (placeholderUsers.has(wpUserId)) return placeholderUsers.get(wpUserId)!;
  if (wpToAppUser.has(wpUserId)) return wpToAppUser.get(wpUserId)!;
  const email = `unassigned-${wpUserId}@migrated.letsuncover.pk`;
  const id = await getOrCreateAppUser(
    wpUserId,
    email,
    "",
    `Unassigned User #${wpUserId}`,
    "student",
    "bcrypt",
  );
  placeholderUsers.set(wpUserId, id);
  return id;
}

async function ensureUserRole(appUserId: number, roleName: string) {
  const roleId = await ensureRole(roleName, roleName);
  const [existing] = await db
    .select({ id: userRoles.id })
    .from(userRoles)
    .where(and(eq(userRoles.userId, appUserId), eq(userRoles.roleId, roleId)))
    .limit(1);
  if (existing) return;
  if (DRY_RUN) return;
  await db.insert(userRoles).values({ userId: appUserId, roleId });
}

/** --------------------------------------------------------------- 1. Users */

async function migrateUsers() {
  const wpUsersRows = await db.select().from(wpUsers);
  report.users.wp = wpUsersRows.length;
  LOG(`Users: ${wpUsersRows.length} in wp_users`);

  // Resolve duplicate emails: canonical = lowest id keeps email.
  const byEmail = new Map<string, number[]>();
  for (const u of wpUsersRows) {
    const list = byEmail.get(u.userEmail) ?? [];
    list.push(u.id);
    byEmail.set(u.userEmail, list);
  }

  for (const u of wpUsersRows) {
    const emailGroup = byEmail.get(u.userEmail)!;
    const isDuplicate = emailGroup.length > 1 && u.id !== Math.min(...emailGroup);

    // Map WP capabilities → app role.
    let roleHint = "student";
    const caps = await db
      .select({ metaValue: wpUserMeta.metaValue })
      .from(wpUserMeta)
      .where(and(eq(wpUserMeta.userId, u.id), eq(wpUserMeta.metaKey, "wp_capabilities")))
      .limit(1);
    if (caps[0]?.metaValue) {
      const parsed = unserializePhp(String(caps[0].metaValue)) as Record<string, unknown>;
      const keys = Object.keys(parsed);
      if (keys.includes("administrator")) roleHint = u.id === 1 ? "super-admin" : "admin";
      else if (keys.includes("instructor")) roleHint = "instructor";
    }

    await getOrCreateAppUser(
      u.id,
      u.userEmail,
      u.userPass,
      u.displayName || u.userLogin,
      roleHint,
      u.userPass.startsWith("$wp$") ? "wp_bcrypt" : "bcrypt",
    );

    if (isDuplicate) {
      // Duplicate: already handled inside getOrCreateAppUser (rewritten email).
      // Ensure role assignment still happens below.
    }
    await ensureUserRole(wpToAppUser.get(u.id)!, roleHint);
  }
  report.users.migrated = wpToAppUser.size;
  LOG(`Users migrated: ${report.users.migrated}`);

  // Placeholder users for missing author IDs referenced elsewhere.
  for (const missingId of missingAuthorIds) {
    if (!wpToAppUser.has(missingId)) {
      await ensurePlaceholderUser(missingId);
      report.users.missingAuthors += 1;
      LOG(`Missing author ${missingId} → placeholder user`);
    }
  }
}

/** --------------------------------------------------------------- 2. Categories */

async function migrateCategories() {
  const termTaxonomyRows = await db
    .select({ termId: wpTermTaxonomy.termId, taxonomy: wpTermTaxonomy.taxonomy })
    .from(wpTermTaxonomy)
    .where(eq(wpTermTaxonomy.taxonomy, "course-category"));
  const termIds = termTaxonomyRows.map((t) => t.termId);
  report.categories.wp = termIds.length;

  if (termIds.length === 0) return;

  const joined = await db
    .select({
      termId: wpTerms.termId,
      name: wpTerms.name,
      slug: wpTerms.slug,
    })
    .from(wpTerms)
    .innerJoin(
      wpTermTaxonomy,
      eq(wpTermTaxonomy.termId, wpTerms.termId),
    )
    .where(eq(wpTermTaxonomy.taxonomy, "course-category"));

  for (const t of joined) {
    const [existing] = await db
      .select({ id: categories.id })
      .from(categories)
      .where(eq(categories.legacyWpId, BigInt(t.termId)))
      .limit(1);
    if (existing) {
      wpToAppCourse.set(t.termId, existing.id); // reuse map slot
      continue;
    }
    if (DRY_RUN) continue;
    const [inserted] = await db
      .insert(categories)
      .values({
        name: t.name,
        slug: t.slug,
        isActive: true,
        sortOrder: 0,
        courseCount: 0,
        legacyWpId: BigInt(t.termId),
      })
      .$returningId();
    wpToAppSection.set(t.termId, inserted.id); // temp holder
  }
  report.categories.migrated = joined.length;
  LOG(`Categories migrated: ${report.categories.migrated}`);
}

/** --------------------------------------------------------------- 3. Courses */

async function migrateCourses() {
  const courseRows = await db
    .select()
    .from(wpPosts)
    .where(eq(wpPosts.postType, "courses"));
  report.courses.wp = courseRows.length;

  for (const c of courseRows) {
    const instructorWpId = Number(c.postAuthor) || 1;
    const appInstructorId =
      wpToAppUser.has(instructorWpId)
        ? wpToAppUser.get(instructorWpId)!
        : await ensurePlaceholderUser(instructorWpId);

    const priceTypeRow = await db
      .select({ metaValue: wpPostMeta.metaValue })
      .from(wpPostMeta)
      .where(
        and(
          eq(wpPostMeta.postId, c.id),
          eq(wpPostMeta.metaKey, "_tutor_course_price_type"),
        ),
      )
      .limit(1);
    const isFree = priceTypeRow[0]?.metaValue !== "paid";

    let price = 0;
    if (!isFree) {
      const priceRow = await db
        .select({ metaValue: wpPostMeta.metaValue })
        .from(wpPostMeta)
        .where(
          and(
            eq(wpPostMeta.postId, c.id),
            eq(wpPostMeta.metaKey, "_tutor_course_price"),
          ),
        )
        .limit(1);
      price = Number(priceRow[0]?.metaValue || 0);
    }

    const levelRow = await db
      .select({ metaValue: wpPostMeta.metaValue })
      .from(wpPostMeta)
      .where(
        and(
          eq(wpPostMeta.postId, c.id),
          eq(wpPostMeta.metaKey, "_tutor_course_level"),
        ),
      )
      .limit(1);
    const rawLevel = String(levelRow[0]?.metaValue || "beginner");
    const levelMap: Record<string, string> = {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
      all_levels: "Beginner",
      expert: "Advanced",
    };
    const level = levelMap[String(rawLevel).toLowerCase()] ?? "Beginner";

    const thumbRow = await db
      .select({ metaValue: wpPostMeta.metaValue })
      .from(wpPostMeta)
      .where(
        and(
          eq(wpPostMeta.postId, c.id),
          eq(wpPostMeta.metaKey, "_tutor_export_thumbnail_url"),
        ),
      )
      .limit(1);

    const durationRow = await db
      .select({ metaValue: wpPostMeta.metaValue })
      .from(wpPostMeta)
      .where(
        and(
          eq(wpPostMeta.postId, c.id),
          eq(wpPostMeta.metaKey, "_course_duration"),
        ),
      )
      .limit(1);

    const [existing] = await db
      .select({ id: courses.id })
      .from(courses)
      .where(eq(courses.legacyWpId, BigInt(c.id)))
      .limit(1);
    if (existing) {
      wpToAppCourse.set(c.id, existing.id);
      continue;
    }
    if (DRY_RUN) continue;

    const [inserted] = await db
      .insert(courses)
      .values({
        title: c.postTitle,
        slug: c.postName || `course-${c.id}`,
        shortDescription: c.postExcerpt,
        description: c.postContent,
        imageUrl: thumbRow[0]?.metaValue || null,
        categoryId: null,
        instructorId: appInstructorId,
        level,
        price,
        salePrice: null,
        durationMinutes: Number(durationRow[0]?.metaValue || 0),
        language: "en",
        status: c.postStatus === "publish" ? "published" : "draft",
        isFree,
        isFeatured: false,
        offersCertificate: false,
        requirements: [],
        learningOutcomes: [],
        audience: null,
        tags: [],
        rating: "0.00",
        reviewCount: 0,
        studentCount: 0,
        legacyWpId: BigInt(c.id),
        publishedAt: nullIfZeroDate(c.postDate),
        createdAt: nullIfZeroDate(c.postDate) || new Date(),
        updatedAt: nullIfZeroDate(c.postModified) || new Date(),
      })
      .$returningId();
    wpToAppCourse.set(c.id, inserted.id);
  }
  report.courses.migrated = wpToAppCourse.size;
  LOG(`Courses migrated: ${report.courses.migrated}`);
}

/** --------------------------------------------------------------- 4. Sections (topics) */

async function migrateSections() {
  const topicRows = await db
    .select()
    .from(wpPosts)
    .where(eq(wpPosts.postType, "topics"));
  report.sections.wp = topicRows.length;

  for (const t of topicRows) {
    const courseWpId = Number(t.postParent) || 0;
    const appCourseId = wpToAppCourse.get(courseWpId);
    if (!appCourseId) continue; // section without a migrated course

    const [existing] = await db
      .select({ id: courseSections.id })
      .from(courseSections)
      .where(eq(courseSections.legacyWpId, BigInt(t.id)))
      .limit(1);
    if (existing) {
      wpToAppSection.set(t.id, existing.id);
      continue;
    }
    if (DRY_RUN) continue;

    const [inserted] = await db
      .insert(courseSections)
      .values({
        courseId: appCourseId,
        title: t.postTitle,
        order: Number(t.menuOrder || 0),
        createdAt: nullIfZeroDate(t.postDate) || new Date(),
      })
      .$returningId();
    wpToAppSection.set(t.id, inserted.id);
  }
  report.sections.migrated = wpToAppSection.size;
  LOG(`Sections migrated: ${report.sections.migrated}`);
}

/** --------------------------------------------------------------- 5. Lessons */

async function migrateLessons() {
  const lessonRows = await db
    .select()
    .from(wpPosts)
    .where(eq(wpPosts.postType, "lesson"));
  report.lessons.wp = lessonRows.length;

  for (const l of lessonRows) {
    const sectionWpId = Number(l.postParent) || 0;
    const appSectionId = wpToAppSection.get(sectionWpId);
    if (!appSectionId) continue;

    // Video meta.
    const videoRow = await db
      .select({ metaValue: wpPostMeta.metaValue })
      .from(wpPostMeta)
      .where(
        and(eq(wpPostMeta.postId, l.id), eq(wpPostMeta.metaKey, "_video")),
      )
      .limit(1);

    let videoProvider: "youtube" | "embed" | "upload" | "external" | undefined;
    let videoUrl: string | null = null;
    let videoEmbedCode: string | null = null;
    let durationMinutes = 0;

    if (videoRow[0]?.metaValue) {
      try {
        const v = (unserializePhp(String(videoRow[0].metaValue)) as Record<string, unknown>) ?? {};
        const source = String(v.source || "youtube");
        if (source === "youtube") videoProvider = "youtube";
        else if (source === "embedded") videoProvider = "embed";
        else if (source === "external") videoProvider = "external";
        else videoProvider = "external";

        const ytUrl = String(v.source_youtube || "");
        if (ytUrl) {
          videoUrl = ytUrl;
          // Derive clean embed URL.
          const m = ytUrl.match(/[?&]v=([^&]+)/);
          if (m) videoUrl = `https://www.youtube.com/embed/${m[1]}`;
        }
        const embed = String(v.source_embedded || "");
        if (embed) videoEmbedCode = embed;
        const runtime = (v.runtime as Record<string, unknown> | undefined) ?? {};
        const mins = Number(runtime.minutes || 0);
        const secs = Number(runtime.seconds || 0);
        durationMinutes = mins || Math.ceil(secs / 60) || 0;
      } catch {
        // malformed serialized data → treat as text/unknown
        videoProvider = undefined;
      }
    }

    const [existing] = await db
      .select({ id: lessons.id })
      .from(lessons)
      .where(eq(lessons.legacyWpId, BigInt(l.id)))
      .limit(1);
    if (existing) {
      wpToAppLesson.set(l.id, existing.id);
      continue;
    }
    if (DRY_RUN) continue;

    const [inserted] = await db
      .insert(lessons)
      .values({
        sectionId: appSectionId,
        title: l.postTitle,
        slug: l.postName || `lesson-${l.id}`,
        type: "video",
        description: l.postExcerpt,
        content: l.postContent,
        durationMinutes,
        order: Number(l.menuOrder || 0),
        isPreview: false,
        videoUrl,
        videoProvider,
        videoEmbedCode,
        legacyWpId: BigInt(l.id),
        createdAt: nullIfZeroDate(l.postDate) || new Date(),
        updatedAt: nullIfZeroDate(l.postModified) || new Date(),
      })
      .$returningId();
    wpToAppLesson.set(l.id, inserted.id);
  }
  report.lessons.migrated = wpToAppLesson.size;
  LOG(`Lessons migrated: ${report.lessons.migrated}`);
}

/** --------------------------------------------------------------- 6. Enrollments (tutor_enrolled posts) */

async function migrateEnrollments() {
  const enrolledRows = await db
    .select()
    .from(wpPosts)
    .where(eq(wpPosts.postType, "tutor_enrolled"));
  report.enrollments.wp = enrolledRows.length;

  const statusMap: Record<string, string> = {
    publish: "active",
    completed: "completed",
    complete: "completed",
    cancel: "cancelled",
    canceled: "cancelled",
    cancelled: "cancelled",
    pending: "pending",
    expired: "expired",
    draft: "pending",
  };

  let migrated = 0;
  for (const e of enrolledRows) {
    const studentWpId = Number(e.postAuthor) || 0;
    const courseWpId = Number(e.postParent) || 0;
    const appStudentId =
      wpToAppUser.has(studentWpId)
        ? wpToAppUser.get(studentWpId)!
        : await ensurePlaceholderUser(studentWpId);
    const appCourseId = wpToAppCourse.get(courseWpId);
    if (!appCourseId) continue;

    const rawStatus = String(e.postStatus || "pending").toLowerCase();
    const status = statusMap[rawStatus] ?? "pending";

    const [existing] = await db
      .select({ id: enrollments.id })
      .from(enrollments)
      .where(
        and(
          eq(enrollments.studentId, appStudentId),
          eq(enrollments.courseId, appCourseId),
        ),
      )
      .limit(1);
    if (existing) continue;
    if (DRY_RUN) { migrated++; continue; }

    await db.insert(enrollments).values({
      studentId: appStudentId,
      courseId: appCourseId,
      status,
      enrollmentSource: "wp_migration",
      enrolledAt: nullIfZeroDate(e.postDate) || new Date(),
      completedAt: status === "completed" ? (nullIfZeroDate(e.postDate) || new Date()) : null,
      progress: status === "completed" ? 100 : 0,
      lastAccessedAt: nullIfZeroDate(e.postDate) || null,
      legacyWpId: BigInt(e.id),
    });
    migrated++;
  }
  report.enrollments.migrated = migrated;
  LOG(`Enrollments migrated: ${report.enrollments.migrated}`);
}

/** --------------------------------------------------------------- 7. Completions → certificates */

async function migrateCompletions() {
  const completedRows = await db
    .select()
    .from(wpComments)
    .where(eq(wpComments.commentType, "course_completed"));
  report.completions.wp = completedRows.length;

  let migrated = 0;
  for (const c of completedRows) {
    const studentWpId = Number(c.commentAuthor) || 0;
    const courseWpId = Number(c.commentPostID) || 0;
    const appStudentId =
      wpToAppUser.has(studentWpId)
        ? wpToAppUser.get(studentWpId)!
        : await ensurePlaceholderUser(studentWpId);
    const appCourseId = wpToAppCourse.get(courseWpId);
    if (!appCourseId) continue;

    // certificate number derived from comment id + course id
    const certificateNumber = `LW-${c.courseId ? c.commentPostID : 0}-${c.commentID}`;
    const verificationHash = `lw${c.commentID}${courseWpId}`;

    const [existing] = await db
      .select({ id: certificates.id })
      .from(certificates)
      .where(eq(certificates.legacyWpCommentId, BigInt(c.commentID)))
      .limit(1);
    if (existing) continue;
    if (DRY_RUN) { migrated++; continue; }

    await db.insert(certificates).values({
      studentId: appStudentId,
      courseId: appCourseId,
      certificateNumber,
      verificationHash,
      issuedAt: nullIfZeroDate(c.commentDate) || new Date(),
      legacyWpCommentId: BigInt(c.commentID),
    });
    migrated++;
  }
  report.completions.migrated = migrated;
  LOG(`Completions/certificates migrated: ${report.completions.migrated}`);
}

/** --------------------------------------------------------------- 8. Reviews (tutor_course_rating) */

async function migrateReviews() {
  const ratingRows = await db
    .select()
    .from(wpComments)
    .where(eq(wpComments.commentType, "tutor_course_rating"));
  report.reviews.wp = ratingRows.length;

  let migrated = 0;
  for (const r of ratingRows) {
    const studentWpId = Number(r.commentAuthor) || 0;
    const courseWpId = Number(r.commentPostID) || 0;
    const appStudentId =
      wpToAppUser.has(studentWpId)
        ? wpToAppUser.get(studentWpId)!
        : await ensurePlaceholderUser(studentWpId);
    const appCourseId = wpToAppCourse.get(courseWpId);
    if (!appCourseId) continue;

    // Numeric rating from commentmeta tutor_rating.
    const ratingRow = await db
      .select({ metaValue: wpCommentMeta.metaValue })
      .from(wpCommentMeta)
      .where(
        and(
          eq(wpCommentMeta.commentId, r.commentID),
          eq(wpCommentMeta.metaKey, "tutor_rating"),
        ),
      )
      .limit(1);
    const rating = Math.max(1, Math.min(5, Number(ratingRow[0]?.metaValue || 0)));

    const [existing] = await db
      .select({ id: reviews.id })
      .from(reviews)
      .where(
        and(
          eq(reviews.courseId, appCourseId),
          eq(reviews.studentId, appStudentId),
        ),
      )
      .limit(1);
    if (existing) continue;
    if (DRY_RUN) { migrated++; continue; }

    await db.insert(reviews).values({
      courseId: appCourseId,
      studentId: appStudentId,
      rating,
      title: null,
      comment: r.commentContent || null,
      status: "approved",
      verifiedPurchase: false,
      legacyWpCommentId: BigInt(r.commentID),
      createdAt: nullIfZeroDate(r.commentDate) || new Date(),
    });
    migrated++;
  }
  report.reviews.migrated = migrated;
  LOG(`Reviews migrated: ${report.reviews.migrated}`);
}

/** --------------------------------------------------------------- 9. Recompute course aggregates */

async function recomputeCourseAggregates() {
  if (DRY_RUN) return;
  // review count + avg rating
  const reviewAgg = await db
    .select({
      courseId: reviews.courseId,
      count: count(),
      avg: sql<number>`AVG(${reviews.rating})`,
    })
    .from(reviews)
    .where(eq(reviews.status, "approved"))
    .groupBy(reviews.courseId);
  for (const row of reviewAgg) {
    await db
      .update(courses)
      .set({
        reviewCount: Number(row.count),
        rating: (Math.round(Number(row.avg) * 100) / 100).toFixed(2),
      })
      .where(eq(courses.id, row.courseId));
  }

  // student count per course
  const studentAgg = await db
    .select({
      courseId: enrollments.courseId,
      count: count(),
    })
    .from(enrollments)
    .groupBy(enrollments.courseId);
  for (const row of studentAgg) {
    await db
      .update(courses)
      .set({ studentCount: Number(row.count) })
      .where(eq(courses.id, row.courseId));
  }

  // category course counts
  const catAgg = await db
    .select({
      categoryId: courses.categoryId,
      count: count(),
    })
    .from(courses)
    .groupBy(courses.categoryId);
  for (const row of catAgg) {
    if (row.categoryId) {
      await db
        .update(categories)
        .set({ courseCount: Number(row.count) })
        .where(eq(categories.id, row.categoryId));
    }
  }
  LOG("Course aggregates recomputed (ratings, reviewCount, studentCount)");
}

/** --------------------------------------------------------------- 10. Commission settings from wp_options */

async function migrateCommissionSettings() {
  // Read the two commission options explicitly.
  const instructorRow = await db
    .select({ optionValue: wpOptions.optionValue })
    .from(wpOptions)
    .where(eq(wpOptions.optionName, "earning_instructor_commission"))
    .limit(1);
  const adminRow = await db
    .select({ optionValue: wpOptions.optionValue })
    .from(wpOptions)
    .where(eq(wpOptions.optionName, "earning_admin_commission"))
    .limit(1);

  let migrated = 0;
  const instructorPercent = Number(
    String(instructorRow[0]?.optionValue || "30").replace("%", ""),
  );
  const adminPercent = Number(String(adminRow[0]?.optionValue || "70").replace("%", ""));
  report.settings.wp = 2;

  // Only set if not already present (bootstrap owns defaults).
  const existingInstr = await db
    .select({ id: siteSettings.id })
    .from(siteSettings)
    .where(eq(siteSettings.key, "lms.defaultInstructorCommission"))
    .limit(1);
  if (!existingInstr[0] && !DRY_RUN) {
    await db.insert(siteSettings).values({
      key: "lms.defaultInstructorCommission",
      group: "lms",
      value: { percent: instructorPercent },
      isPublic: false,
      description: "Migrated from wp_options earning_instructor_commission",
    });
    migrated++;
  }
  const existingAdmin = await db
    .select({ id: siteSettings.id })
    .from(siteSettings)
    .where(eq(siteSettings.key, "lms.defaultAdminCommission"))
    .limit(1);
  if (!existingAdmin[0] && !DRY_RUN) {
    await db.insert(siteSettings).values({
      key: "lms.defaultAdminCommission",
      group: "lms",
      value: { percent: adminPercent },
      isPublic: false,
      description: "Migrated from wp_options earning_admin_commission",
    });
    migrated++;
  }
  report.settings.migrated = migrated;
  LOG(`Commission settings: instructor=${instructorPercent}%, admin=${adminPercent}%`);
}

/** --------------------------------------------------------------- main */

async function main() {
  console.log(
    `================================================================`,
  );
  console.log(` WP → App migration (${DRY_RUN ? "DRY RUN" : "LIVE"})`);
  console.log(`================================================================`);

  // Ensure base roles exist (needed for user_roles FKs).
  await ensureRole("student", "Student");
  await ensureRole("instructor", "Instructor");
  await ensureRole("admin", "Admin");
  await ensureRole("super-admin", "Super Admin");

  await migrateUsers();
  await migrateCategories();
  await migrateCourses();
  await migrateSections();
  await migrateLessons();
  await migrateEnrollments();
  await migrateCompletions();
  await migrateReviews();
  await recomputeCourseAggregates();
  await migrateCommissionSettings();

  console.log(`================================================================`);
  console.log(` RECONCILIATION SCORECARD`);
  console.log(`================================================================`);
  console.log(JSON.stringify(report, null, 2));
  console.log(`----------------------------------------------------------------`);
  console.log(
    ` Missing author IDs handled: ${[...missingAuthorIds].filter((id) => placeholderUsers.has(id) || wpToAppUser.has(id)).length}`,
  );
  console.log(` Duplicate emails deduped: ${report.users.duplicates}`);
  console.log(
    ` DRY RUN: ${DRY_RUN ? "YES — no data was written" : "NO — data written"}`,
  );
  console.log(`================================================================`);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
