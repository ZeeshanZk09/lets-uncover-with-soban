import { bigint, int, mysqlTable, serial, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const posts = mysqlTable("wp_posts", {
  id: serial("id"),
  postAuthor: bigint("post_author", { mode: "number" }).notNull().default(0),
  postDate: timestamp("post_date").notNull(),
  postDateGmt: timestamp("post_date_gmt").notNull(),
  postContent: text("post_content").notNull(),
  postTitle: text("post_title").notNull(),
  postExcerpt: text("post_excerpt").notNull(),
  postStatus: varchar("post_status", { length: 20 }).notNull().default("publish"),
  commentStatus: varchar("comment_status", { length: 20 }).notNull().default("open"),
  pingStatus: varchar("ping_status", { length: 20 }).notNull().default("open"),
  postPassword: varchar("post_password", { length: 255 }).notNull().default(""),
  postName: varchar("post_name", { length: 200 }).notNull().default(""),
  toPing: text("to_ping").notNull(),
  pinged: text("pinged").notNull(),
  postModified: timestamp("post_modified").notNull(),
  postModifiedGmt: timestamp("post_modified_gmt").notNull(),
  postContentFiltered: text("post_content_filtered").notNull(),
  postParent: bigint("post_parent", { mode: "number" }).notNull().default(0),
  guid: varchar("guid", { length: 255 }).notNull().default(""),
  menuOrder: int("menu_order").notNull().default(0),
  postType: varchar("post_type", { length: 20 }).notNull().default("post"),
  postMimeType: varchar("post_mime_type", { length: 100 }).notNull().default(""),
  commentCount: bigint("comment_count", { mode: "number" }).notNull().default(0),
});

export const postMeta = mysqlTable("wp_postmeta", {
  metaId: serial("meta_id"),
  postId: bigint("post_id", { mode: "number" }).notNull().default(0),
  metaKey: varchar("meta_key", { length: 255 }),
  metaValue: text("meta_value"),
});
