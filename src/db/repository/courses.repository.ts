import { eq, and, desc, asc, sql, count, like, or } from "drizzle-orm";
import { db } from "@/db/index";
import {
  courses,
  categories,
  courseSections,
  lessons,
  appUsers,
  type NewCourse,
  type Course,
  type NewCourseSection,
  type NewLesson,
} from "@/db/schema/app";

/**
 * Course repository — courses domain data access.
 *
 * ARCHITECTURE.md §10.1 Course Management:
 * - Courses managed independently from presentation
 * - Supports curriculum sections and lessons
 */

export type CourseWithDetails = Course & {
  category?: { id: number; name: string; slug: string } | null;
  instructor?: { id: number; email: string; fullName: string } | null;
  sectionCount: number;
  lessonCount: number;
};

export const courseRepository = {
  async findById(id: number): Promise<CourseWithDetails | null> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
    if (!course) return null;

    const [category] = await db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
      })
      .from(categories)
      .where(eq(categories.id, course.categoryId ?? -1))
      .limit(1);

    const [instructor] = await db
      .select({
        id: appUsers.id,
        email: appUsers.email,
        fullName: appUsers.fullName,
      })
      .from(appUsers)
      .where(eq(appUsers.id, course.instructorId ?? -1))
      .limit(1);

    const sectionCount = await db
      .select({ count: count() })
      .from(courseSections)
      .where(eq(courseSections.courseId, id));

    const lessonCount = await db
      .select({ count: count() })
      .from(lessons)
      .innerJoin(courseSections, eq(lessons.sectionId, courseSections.id))
      .where(eq(courseSections.courseId, id));

    return {
      ...course,
      category: category ? { id: category.id, name: category.name, slug: category.slug } : null,
      instructor: instructor
        ? {
            id: instructor.id,
            email: instructor.email,
            fullName: instructor.fullName,
          }
        : null,
      sectionCount: Number(sectionCount[0]?.count ?? 0),
      lessonCount: Number(lessonCount[0]?.count ?? 0),
    };
  },

  async findBySlug(slug: string): Promise<CourseWithDetails | null> {
    const [course] = await db.select().from(courses).where(eq(courses.slug, slug)).limit(1);
    if (!course) return null;
    return this.findById(course.id);
  },

  async create(data: NewCourse): Promise<Course> {
    const [{ id }] = await db.insert(courses).values(data).$returningId();
    return this.findById(id) as Promise<Course>;
  },

  async update(id: number, data: Partial<Course>): Promise<Course | null> {
    await db
      .update(courses)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(courses.id, id));
    return this.findById(id) as Promise<CourseWithDetails | null>;
  },

  async delete(id: number): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;
    await db.delete(courses).where(eq(courses.id, id));
    return true;
  },

  async list({
    page = 1,
    pageSize = 10,
    search,
    categoryId,
    instructorId,
    status = "published",
    level,
    isFree,
    sort = "createdAt",
    order = "desc",
  }: {
    page?: number;
    pageSize?: number;
    search?: string;
    categoryId?: number;
    instructorId?: number;
    status?: string;
    level?: string;
    isFree?: boolean;
    sort?: string;
    order?: "asc" | "desc";
  } = {}): Promise<{ courses: CourseWithDetails[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const conditions = [];

    if (search) {
      conditions.push(or(like(courses.title, `%${search}%`), like(courses.slug, `%${search}%`)));
    }
    if (categoryId) conditions.push(eq(courses.categoryId, categoryId));
    if (instructorId) conditions.push(eq(courses.instructorId, instructorId));
    if (status) conditions.push(eq(courses.status, status));
    if (level) conditions.push(eq(courses.level, level));
    if (isFree !== undefined) conditions.push(eq(courses.isFree, isFree));

    const where = conditions.length ? and(...conditions) : undefined;
    const orderDir = order === "asc" ? asc : desc;
    const sortField =
      sort === "title" ? courses.title : sort === "price" ? courses.price : courses.createdAt;

    const [rows, [{ total }]] = await Promise.all([
      db
        .select()
        .from(courses)
        .where(where)
        .orderBy(orderDir(sortField))
        .limit(pageSize)
        .offset(offset),
      db.select({ total: count() }).from(courses).where(where),
    ]);

    const coursesWithDetails = await Promise.all(rows.map((c) => this.findById(c.id)));

    return {
      courses: coursesWithDetails.filter((c): c is CourseWithDetails => c !== null),
      total: Number(total),
    };
  },

  async createSection(data: NewCourseSection) {
    const [{ id }] = await db.insert(courseSections).values(data).$returningId();
    return this.findSectionById(id);
  },

  async findSectionById(id: number) {
    const [section] = await db
      .select()
      .from(courseSections)
      .where(eq(courseSections.id, id))
      .limit(1);
    return section ?? null;
  },

  async listSections(courseId: number) {
    return db
      .select()
      .from(courseSections)
      .where(eq(courseSections.courseId, courseId))
      .orderBy(asc(courseSections.order));
  },

  async createLesson(data: NewLesson) {
    const [{ id }] = await db.insert(lessons).values(data).$returningId();
    return this.findLessonById(id);
  },

  async findLessonById(id: number) {
    const [lesson] = await db.select().from(lessons).where(eq(lessons.id, id)).limit(1);
    return lesson ?? null;
  },

  async listLessons(sectionId: number) {
    return db
      .select()
      .from(lessons)
      .where(eq(lessons.sectionId, sectionId))
      .orderBy(asc(lessons.order));
  },

  async incrementStudentCount(courseId: number) {
    await db
      .update(courses)
      .set({ studentCount: sql`${courses.studentCount} + 1` })
      .where(eq(courses.id, courseId));
  },

  async decrementStudentCount(courseId: number) {
    await db
      .update(courses)
      .set({ studentCount: sql`${courses.studentCount} - 1` })
      .where(eq(courses.id, courseId));
  },
};
