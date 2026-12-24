/**
 * Assessment domain tables.
 *
 * quizzes, quiz_questions, quiz_attempts.
 */

import {
  bigint,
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
import { courses } from "./courses";
import { lessons } from "./courses";
import { appUsers } from "./users";

/** Quizzes / assessments attached to a course or lesson. */
export const quizzes = mysqlTable(
  "quizzes",
  {
    id: serial("id").primaryKey(),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    lessonId: bigint("lesson_id", { mode: "number", unsigned: true }).references(
      () => lessons.id
    ),
    title: varchar("title", { length: 300 }).notNull(),
    description: mediumtext("description"),
    passingScore: int("passing_score").notNull().default(60),
    timeLimitMinutes: int("time_limit_minutes"),
    attemptsAllowed: int("attempts_allowed").notNull().default(3),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    courseIdIdx: index("quizzes_course_id_idx").on(table.courseId),
    lessonIdIdx: index("quizzes_lesson_id_idx").on(table.lessonId),
  })
);

/** Quiz questions (options stored client-side only during attempt — correct
 * answer index is never sent to the browser). */
export const quizQuestions = mysqlTable(
  "quiz_questions",
  {
    id: serial("id").primaryKey(),
    quizId: bigint("quiz_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => quizzes.id, { onDelete: "cascade" }),
    question: mediumtext("question").notNull(),
    type: varchar("type", { length: 32 }).notNull().default("multiple-choice"),
    options: json("options").$type<string[]>().notNull(),
    correctAnswerIndex: int("correct_answer_index").notNull(),
    points: int("points").notNull().default(1),
    order: int("order").notNull().default(0),
  },
  (table) => ({
    quizIdIdx: index("quiz_questions_quiz_id_idx").on(table.quizId),
    quizOrderIdx: index("quiz_questions_quiz_order_idx").on(
      table.quizId,
      table.order
    ),
  })
);

/** Quiz attempts (server-graded; answers stored as JSON). */
export const quizAttempts = mysqlTable(
  "quiz_attempts",
  {
    id: serial("id").primaryKey(),
    quizId: bigint("quiz_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => quizzes.id, { onDelete: "cascade" }),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    answers: json("answers").$type<Record<string, number>>().default({}),
    attemptNumber: int("attempt_number").notNull().default(1),
    score: int("score").notNull().default(0),
    total: int("total").notNull().default(0),
    passed: boolean("passed").notNull().default(false),
    timeSpentSeconds: int("time_spent_seconds").notNull().default(0),
    startedAt: timestamp("started_at").notNull().defaultNow(),
    completedAt: timestamp("completed_at"),
  },
  (table) => ({
    quizIdIdx: index("quiz_attempts_quiz_id_idx").on(table.quizId),
    studentIdIdx: index("quiz_attempts_student_id_idx").on(table.studentId),
    studentQuizUnique: index("quiz_attempts_student_id_quiz_id_idx").on(
      table.studentId,
      table.quizId
    ),
    passedIdx: index("quiz_attempts_passed_idx").on(table.passed),
    startedAtIdx: index("quiz_attempts_started_at_idx").on(table.startedAt),
  })
);
