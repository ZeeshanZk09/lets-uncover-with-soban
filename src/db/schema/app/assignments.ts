/**
 * Assignment domain tables.
 *
 * assignments, assignment_submissions.
 */

import {
  bigint,
  int,
  mediumtext,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";
import { courses } from "./courses";
import { lessons } from "./courses";
import { appUsers } from "./users";
import { mediaAssets } from "./media";

/** Assignments attached to a course or lesson. */
export const assignments = mysqlTable(
  "assignments",
  {
    id: serial("id").primaryKey(),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    lessonId: bigint("lesson_id", { mode: "number", unsigned: true }).references(
      () => lessons.id
    ),
    title: varchar("title", { length: 300 }).notNull(),
    instructions: mediumtext("instructions").notNull(),
    dueDate: timestamp("due_date"),
    points: int("points").notNull().default(100),
    submissionType: varchar("submission_type", { length: 16 })
      .notNull()
      .default("both"),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    courseIdIdx: index("assignments_course_id_idx").on(table.courseId),
    lessonIdIdx: index("assignments_lesson_id_idx").on(table.lessonId),
    dueDateIdx: index("assignments_due_date_idx").on(table.dueDate),
  })
);

/** Assignment submissions (text + optional file upload). */
export const assignmentSubmissions = mysqlTable(
  "assignment_submissions",
  {
    id: serial("id").primaryKey(),
    assignmentId: bigint("assignment_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => assignments.id, { onDelete: "cascade" }),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    submissionText: mediumtext("submission_text"),
    fileUrl: varchar("file_url", { length: 500 }),
    fileName: varchar("file_name", { length: 300 }),
    fileSizeBytes: bigint("file_size_bytes", { mode: "number", unsigned: true }),
    mediaAssetId: bigint("media_asset_id", {
      mode: "number",
      unsigned: true,
    }).references(() => mediaAssets.id),
    status: varchar("status", { length: 32 }).notNull().default("submitted"),
    grade: int("grade"),
    feedback: mediumtext("feedback"),
    submittedAt: timestamp("submitted_at").notNull().defaultNow(),
    gradedAt: timestamp("graded_at"),
    gradedBy: bigint("graded_by", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
  },
  (table) => ({
    assignmentIdIdx: index("assignment_submissions_assignment_id_idx").on(
      table.assignmentId
    ),
    studentIdIdx: index("assignment_submissions_student_id_idx").on(
      table.studentId
    ),
    assignmentStudentUnique: uniqueIndex("assignment_submissions_assignment_id_student_id_unique").on(
      table.assignmentId,
      table.studentId
    ),
    statusIdx: index("assignment_submissions_status_idx").on(table.status),
    mediaAssetIdIdx: index("assignment_submissions_media_asset_id_idx").on(
      table.mediaAssetId
    ),
    gradedByIdx: index("assignment_submissions_graded_by_idx").on(table.gradedBy),
  })
);
