/**
 * Enrollment & learning progress domain tables.
 *
 * enrollments, learning_progress.
 */

import {
  bigint,
  boolean,
  int,
  mysqlTable,
  serial,
  timestamp,
  varchar,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";
import { courses, lessons } from "./courses";
import { certificates as certificatesTable } from "./certificates";

/** Student-course enrollment relationships. */
export const enrollments = mysqlTable(
  "enrollments",
  {
    id: serial("id").primaryKey(),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    status: varchar("status", { length: 32 }).notNull().default("active"),
    enrollmentSource: varchar("enrollment_source", { length: 32 })
      .notNull()
      .default("order"),
    enrolledAt: timestamp("enrolled_at").notNull().defaultNow(),
    completedAt: timestamp("completed_at"),
    progress: int("progress").notNull().default(0),
    lastAccessedAt: timestamp("last_accessed_at"),
    certificateId: bigint("certificate_id", { mode: "number", unsigned: true }).references(
      () => certificatesTable.id,
      { onDelete: "set null" }
    ),
    legacyWpId: bigint("legacy_wp_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
  },
  (table) => ({
    studentIdIdx: index("enrollments_student_id_idx").on(table.studentId),
    courseIdIdx: index("enrollments_course_id_idx").on(table.courseId),
    studentCourseUnique: uniqueIndex("enrollments_student_id_course_id_unique").on(
      table.studentId,
      table.courseId
    ),
    statusIdx: index("enrollments_status_idx").on(table.status),
    enrollmentSourceIdx: index("enrollments_enrollment_source_idx").on(
      table.enrollmentSource
    ),
    certificateIdIdx: index("enrollments_certificate_id_idx").on(
      table.certificateId
    ),
  })
);

/** Per-lesson learning progress (completion + video position). */
export const learningProgress = mysqlTable(
  "learning_progress",
  {
    id: serial("id").primaryKey(),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    lessonId: bigint("lesson_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    isCompleted: boolean("is_completed").notNull().default(false),
    completedAt: timestamp("completed_at"),
    lastPositionSeconds: int("last_position_seconds").notNull().default(0),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    studentIdIdx: index("learning_progress_student_id_idx").on(table.studentId),
    lessonIdIdx: index("learning_progress_lesson_id_idx").on(table.lessonId),
    studentLessonUnique: uniqueIndex("learning_progress_student_id_lesson_id_unique").on(
      table.studentId,
      table.lessonId
    ),
    isCompletedIdx: index("learning_progress_is_completed_idx").on(
      table.isCompleted
    ),
  })
);
