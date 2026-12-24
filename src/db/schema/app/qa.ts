/**
 * Q&A and student notes domain tables.
 *
 * lesson_questions, lesson_answers, student_notes.
 *
 * Covers the inline hardcoded Q&A previously inside classroom-client.tsx.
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
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";
import { courses } from "./courses";
import { lessons } from "./courses";

/** Student questions on a course/lesson. */
export const lessonQuestions = mysqlTable(
  "lesson_questions",
  {
    id: serial("id").primaryKey(),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    lessonId: bigint("lesson_id", { mode: "number", unsigned: true }).references(
      () => lessons.id
    ),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 300 }).notNull(),
    body: text("body").notNull(),
    isResolved: boolean("is_resolved").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    courseIdIdx: index("lesson_questions_course_id_idx").on(table.courseId),
    lessonIdIdx: index("lesson_questions_lesson_id_idx").on(table.lessonId),
    studentIdIdx: index("lesson_questions_student_id_idx").on(table.studentId),
    isResolvedIdx: index("lesson_questions_is_resolved_idx").on(
      table.isResolved
    ),
    createdAtIdx: index("lesson_questions_created_at_idx").on(table.createdAt),
  })
);

/** Answers to lesson questions (instructor or student). */
export const lessonAnswers = mysqlTable(
  "lesson_answers",
  {
    id: serial("id").primaryKey(),
    questionId: bigint("question_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => lessonQuestions.id, { onDelete: "cascade" }),
    authorId: bigint("author_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    body: text("body").notNull(),
    isInstructorAnswer: boolean("is_instructor_answer").notNull().default(false),
    isAccepted: boolean("is_accepted").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    questionIdIdx: index("lesson_answers_question_id_idx").on(table.questionId),
    authorIdIdx: index("lesson_answers_author_id_idx").on(table.authorId),
    isInstructorAnswerIdx: index("lesson_answers_is_instructor_answer_idx").on(
      table.isInstructorAnswer
    ),
    isAcceptedIdx: index("lesson_answers_is_accepted_idx").on(table.isAccepted),
    createdAtIdx: index("lesson_answers_created_at_idx").on(table.createdAt),
  })
);

/** Student notes tied to a course/lesson with optional video timestamp. */
export const studentNotes = mysqlTable(
  "student_notes",
  {
    id: serial("id").primaryKey(),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    lessonId: bigint("lesson_id", { mode: "number", unsigned: true }).references(
      () => lessons.id
    ),
    content: text("content").notNull(),
    timestampSeconds: int("timestamp_seconds"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    studentIdIdx: index("student_notes_student_id_idx").on(table.studentId),
    courseIdIdx: index("student_notes_course_id_idx").on(table.courseId),
    lessonIdIdx: index("student_notes_lesson_id_idx").on(table.lessonId),
    studentCourseIdx: index("student_notes_student_id_course_id_idx").on(
      table.studentId,
      table.courseId
    ),
    createdAtIdx: index("student_notes_created_at_idx").on(table.createdAt),
  })
);
