import { bigint, int, mysqlTable, serial, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const comments = mysqlTable("wp_comments", {
  commentId: serial("comment_id"),
  commentPostId: bigint("comment_post_ID", { mode: "number" }).notNull().default(0),
  commentAuthor: varchar("comment_author", { length: 255 }).notNull().default(""),
  commentAuthorEmail: varchar("comment_author_email", { length: 100 }).notNull().default(""),
  commentAuthorUrl: varchar("comment_author_url", { length: 200 }).notNull().default(""),
  commentAuthorIp: varchar("comment_author_IP", { length: 100 }).notNull().default(""),
  commentDate: timestamp("comment_date").notNull(),
  commentDateGmt: timestamp("comment_date_gmt").notNull(),
  commentContent: text("comment_content").notNull(),
  commentKarma: int("comment_karma").notNull().default(0),
  commentApproved: varchar("comment_approved", { length: 20 }).notNull().default("1"),
  commentAgent: varchar("comment_agent", { length: 255 }).notNull().default(""),
  commentType: varchar("comment_type", { length: 20 }).notNull().default(""),
  commentParent: bigint("comment_parent", { mode: "number" }).notNull().default(0),
  userId: bigint("user_id", { mode: "number" }).notNull().default(0),
});

export const commentMeta = mysqlTable("wp_commentmeta", {
  metaId: serial("meta_id"),
  commentId: bigint("comment_id", { mode: "number" }).notNull().default(0),
  metaKey: varchar("meta_key", { length: 255 }),
  metaValue: text("meta_value"),
});
