/**
 * Course catalog domain tables.
 *
 * categories, courses, course_sections, lessons.
 */

import {
  bigint,
  boolean,
  decimal,
  int,
  json,
  mediumtext,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** Course categories. */
export const categories = mysqlTable(
  "categories",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    description: mediumtext("description"),
    imageUrl: varchar("image_url", { length: 500 }),
    color: varchar("color", { length: 16 }).default("#0f172a"),
    isActive: boolean("is_active").notNull().default(true),
    sortOrder: int("sort_order").notNull().default(0),
    courseCount: int("course_count").notNull().default(0),
    legacyWpId: bigint("legacy_wp_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    isActiveIdx: index("categories_is_active_idx").on(table.isActive),
  })
);

/** Courses. */
export const courses = mysqlTable(
  "courses",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 300 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    shortDescription: mediumtext("short_description"),
    description: mediumtext("description"),
    imageUrl: varchar("image_url", { length: 500 }),
    categoryId: bigint("category_id", { mode: "number", unsigned: true }).references(
      () => categories.id
    ),
    instructorId: bigint("instructor_id", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    level: varchar("level", { length: 32 }).notNull().default("Beginner"),
    price: int("price").notNull().default(0),
    salePrice: int("sale_price"),
    durationMinutes: int("duration_minutes").notNull().default(0),
    language: varchar("language", { length: 32 }).notNull().default("en"),
    status: varchar("status", { length: 32 }).notNull().default("draft"),
    isFree: boolean("is_free").notNull().default(false),
    isFeatured: boolean("is_featured").notNull().default(false),
    offersCertificate: boolean("offers_certificate").notNull().default(false),
    requirements: json("requirements").$type<string[]>().default([]),
    learningOutcomes: json("learning_outcomes").$type<string[]>().default([]),
    audience: mediumtext("audience"),
    tags: json("tags").$type<string[]>().default([]),
    rating: decimal("rating", { precision: 3, scale: 2 })
      .notNull()
      .default("0.00"),
    reviewCount: int("review_count").notNull().default(0),
    studentCount: int("student_count").notNull().default(0),
    legacyWpId: bigint("legacy_wp_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    certificateTemplate: varchar("certificate_template", { length: 500 }),
    introVideoUrl: varchar("intro_video_url", { length: 500 }),
    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    categoryIdIdx: index("courses_category_id_idx").on(table.categoryId),
    instructorIdIdx: index("courses_instructor_id_idx").on(table.instructorId),
    statusIdx: index("courses_status_idx").on(table.status),
    isFreeIdx: index("courses_is_free_idx").on(table.isFree),
    isFeaturedIdx: index("courses_is_featured_idx").on(table.isFeatured),
    createdAtIdx: index("courses_created_at_idx").on(table.createdAt),
    publishedAtIdx: index("courses_published_at_idx").on(table.publishedAt),
  })
);

/** Course sections (curriculum blocks). */
export const courseSections = mysqlTable(
  "course_sections",
  {
    id: serial("id").primaryKey(),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 300 }).notNull(),
    order: int("order").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    courseIdIdx: index("course_sections_course_id_idx").on(table.courseId),
    courseOrderIdx: index("course_sections_course_order_idx").on(
      table.courseId,
      table.order
    ),
  })
);

/** Lessons. */
export const lessons = mysqlTable(
  "lessons",
  {
    id: serial("id").primaryKey(),
    sectionId: bigint("section_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courseSections.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 300 }).notNull(),
    slug: varchar("slug", { length: 300 }).unique(),
    type: varchar("type", { length: 32 }).notNull().default("video"),
    description: mediumtext("description"),
    content: mediumtext("content"),
    durationMinutes: int("duration_minutes").notNull().default(0),
    order: int("order").notNull().default(0),
    isPreview: boolean("is_preview").notNull().default(false),
    videoUrl: varchar("video_url", { length: 500 }),
    videoProvider: varchar("video_provider", { length: 32 }),
    videoEmbedCode: text("video_embed_code"),
    legacyWpId: bigint("legacy_wp_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    sectionIdIdx: index("lessons_section_id_idx").on(table.sectionId),
    sectionOrderIdx: index("lessons_section_order_idx").on(
      table.sectionId,
      table.order
    ),
  })
);
