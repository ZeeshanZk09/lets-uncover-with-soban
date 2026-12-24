/**
 * Certificate domain tables.
 *
 * certificates.
 */

import {
  bigint,
  int,
  json,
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

/** Certificates issued to students on course completion. */
export const certificates = mysqlTable(
  "certificates",
  {
    id: serial("id").primaryKey(),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    certificateNumber: varchar("certificate_number", { length: 100 })
      .notNull()
      .unique(),
    verificationHash: varchar("verification_hash", { length: 128 }).unique(),
    templateId: varchar("template_id", { length: 100 }),
    metadata: json("metadata").$type<Record<string, unknown>>().default({}),
    legacyWpCommentId: bigint("legacy_wp_comment_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    issuedAt: timestamp("issued_at").notNull().defaultNow(),
    downloadUrl: varchar("download_url", { length: 500 }),
  },
  (table) => ({
    studentIdIdx: index("certificates_student_id_idx").on(table.studentId),
    courseIdIdx: index("certificates_course_id_idx").on(table.courseId),
    studentCourseUnique: uniqueIndex("certificates_student_id_course_id_unique").on(
      table.studentId,
      table.courseId
    ),
    issuedAtIdx: index("certificates_issued_at_idx").on(table.issuedAt),
  })
);
