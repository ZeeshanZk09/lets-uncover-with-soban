/**
 * Blog domain tables.
 *
 * blog_categories, blog_posts.
 *
 * Note: blog_categories is separate from course `categories`.
 */

import {
  bigint,
  boolean,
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

/** Blog article categories (independent of course categories). */
export const blogCategories = mysqlTable(
  "blog_categories",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    description: mediumtext("description"),
    sortOrder: int("sort_order").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
  })
);

/** Blog posts. */
export const blogPosts = mysqlTable(
  "blog_posts",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 300 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    excerpt: mediumtext("excerpt"),
    content: mediumtext("content").notNull(),
    coverImageUrl: varchar("cover_image_url", { length: 500 }),
    authorId: bigint("author_id", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    blogCategoryId: bigint("blog_category_id", {
      mode: "number",
      unsigned: true,
    }).references(() => blogCategories.id),
    seoTitle: varchar("seo_title", { length: 300 }),
    seoDescription: mediumtext("seo_description"),
    tags: json("tags").$type<string[]>().default([]),
    readingTimeMinutes: int("reading_time_minutes").notNull().default(0),
    featured: boolean("featured").notNull().default(false),
    status: varchar("status", { length: 32 }).notNull().default("draft"),
    publishedAt: timestamp("published_at"),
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
    authorIdIdx: index("blog_posts_author_id_idx").on(table.authorId),
    blogCategoryIdIdx: index("blog_posts_blog_category_id_idx").on(
      table.blogCategoryId
    ),
    statusIdx: index("blog_posts_status_idx").on(table.status),
    featuredIdx: index("blog_posts_featured_idx").on(table.featured),
    publishedAtIdx: index("blog_posts_published_at_idx").on(table.publishedAt),
    createdAtIdx: index("blog_posts_created_at_idx").on(table.createdAt),
  })
);
