/**
 * Review domain tables.
 *
 * reviews.
 */

import {
  bigint,
  boolean,
  int,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";
import { courses } from "./courses";

/** Course reviews (moderated; recompute course/instructor ratings). */
export const reviews = mysqlTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    rating: int("rating").notNull(),
    title: varchar("title", { length: 300 }),
    comment: text("comment"),
    status: varchar("status", { length: 32 })
      .notNull()
      .default("approved"),
    verifiedPurchase: boolean("verified_purchase").notNull().default(false),
    legacyWpCommentId: bigint("legacy_wp_comment_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    courseIdIdx: index("reviews_course_id_idx").on(table.courseId),
    studentIdIdx: index("reviews_student_id_idx").on(table.studentId),
    courseStudentUnique: uniqueIndex("reviews_course_id_student_id_unique").on(
      table.courseId,
      table.studentId
    ),
    statusIdx: index("reviews_status_idx").on(table.status),
    verifiedPurchaseIdx: index("reviews_verified_purchase_idx").on(
      table.verifiedPurchase
    ),
    createdAtIdx: index("reviews_created_at_idx").on(table.createdAt),
  })
);
