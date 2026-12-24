/**
 * Instructor domain tables.
 *
 * instructor_profiles, instructor_applications, instructor_payouts,
 * instructor_earnings.
 *
 * `instructor_payouts` is defined before `instructor_earnings` because earnings
 * reference a payout via a forward FK within this file.
 */

import {
  bigint,
  boolean,
  decimal,
  int,
  json,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";
import { courses } from "./courses";
import { orders } from "./orders";
import { orderItems as orderItemsTable } from "./orders";

/** Public instructor profiles. */
export const instructorProfiles = mysqlTable(
  "instructor_profiles",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .unique()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    headline: varchar("headline", { length: 300 }),
    title: varchar("title", { length: 200 }),
    bio: text("bio"),
    expertise: json("expertise").$type<string[]>().default([]),
    social: json("social")
      .$type<{ website?: string; linkedin?: string; twitter?: string; youtube?: string }>()
      .default({}),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
    reviewCount: int("review_count").notNull().default(0),
    studentCount: int("student_count").notNull().default(0),
    courseCount: int("course_count").notNull().default(0),
    commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }),
    payoutMethod: varchar("payout_method", { length: 32 }),
    payoutDetails: json("payout_details")
      .$type<Record<string, unknown>>()
      .default({}),
    isFeatured: boolean("is_featured").notNull().default(false),
    joinedAt: timestamp("joined_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    isFeaturedIdx: index("instructor_profiles_is_featured_idx").on(
      table.isFeatured
    ),
  })
);

/** Instructor applications (public apply -> admin approve/reject). */
export const instructorApplications = mysqlTable(
  "instructor_applications",
  {
    id: serial("id").primaryKey(),
    applicantName: varchar("applicant_name", { length: 255 }).notNull(),
    applicantEmail: varchar("applicant_email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    proposedCourse: varchar("proposed_course", { length: 300 }),
    expertise: text("expertise").notNull(),
    experience: text("experience").notNull(),
    portfolioUrl: varchar("portfolio_url", { length: 500 }),
    status: varchar("status", { length: 32 }).notNull().default("pending"),
    submittedAt: timestamp("submitted_at").notNull().defaultNow(),
    reviewedAt: timestamp("reviewed_at"),
    reviewerNotes: text("reviewer_notes"),
    reviewedBy: bigint("reviewed_by", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    convertedUserId: bigint("converted_user_id", {
      mode: "number",
      unsigned: true,
    }).references(() => appUsers.id),
  },
  (table) => ({
    statusIdx: index("instructor_applications_status_idx").on(table.status),
    applicantEmailIdx: index("instructor_applications_applicant_email_idx").on(
      table.applicantEmail
    ),
    submittedAtIdx: index("instructor_applications_submitted_at_idx").on(
      table.submittedAt
    ),
    reviewedByIdx: index("instructor_applications_reviewed_by_idx").on(
      table.reviewedBy
    ),
    convertedUserIdIdx: index("instructor_applications_converted_user_id_idx").on(
      table.convertedUserId
    ),
  })
);

/** Instructor payout requests (admin approves/marks-paid/rejects). */
export const instructorPayouts = mysqlTable(
  "instructor_payouts",
  {
    id: serial("id").primaryKey(),
    instructorId: bigint("instructor_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    amount: int("amount").notNull().default(0),
    currency: varchar("currency", { length: 8 }).notNull().default("PKR"),
    method: varchar("method", { length: 32 }).notNull(),
    accountDetails: json("account_details")
      .$type<Record<string, unknown>>()
      .default({}),
    status: varchar("status", { length: 32 })
      .notNull()
      .default("pending"),
    reference: varchar("reference", { length: 200 }),
    reviewerNotes: text("reviewer_notes"),
    requestedAt: timestamp("requested_at").notNull().defaultNow(),
    processedAt: timestamp("processed_at"),
    processedBy: bigint("processed_by", {
      mode: "number",
      unsigned: true,
    }).references(() => appUsers.id),
  },
  (table) => ({
    instructorIdIdx: index("instructor_payouts_instructor_id_idx").on(
      table.instructorId
    ),
    statusIdx: index("instructor_payouts_status_idx").on(table.status),
    requestedAtIdx: index("instructor_payouts_requested_at_idx").on(
      table.requestedAt
    ),
    processedByIdx: index("instructor_payouts_processed_by_idx").on(
      table.processedBy
    ),
  })
);

/** Per-order instructor earnings ledger. */
export const instructorEarnings = mysqlTable(
  "instructor_earnings",
  {
    id: serial("id").primaryKey(),
    instructorId: bigint("instructor_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id),
    orderId: bigint("order_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => orders.id),
    orderItemId: bigint("order_item_id", { mode: "number", unsigned: true })
      .notNull()
      .unique()
      .references(() => orderItemsTable.id),
    grossAmount: int("gross_amount").notNull().default(0),
    platformFee: int("platform_fee").notNull().default(0),
    netAmount: int("net_amount").notNull().default(0),
    commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }),
    currency: varchar("currency", { length: 8 }).notNull().default("PKR"),
    status: varchar("status", { length: 32 })
      .notNull()
      .default("pending"),
    availableAt: timestamp("available_at"),
    payoutId: bigint("payout_id", { mode: "number", unsigned: true }).references(
      () => instructorPayouts.id
    ),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    instructorIdIdx: index("instructor_earnings_instructor_id_idx").on(
      table.instructorId
    ),
    courseIdIdx: index("instructor_earnings_course_id_idx").on(table.courseId),
    orderIdIdx: index("instructor_earnings_order_id_idx").on(table.orderId),
    statusIdx: index("instructor_earnings_status_idx").on(table.status),
    createdAtIdx: index("instructor_earnings_created_at_idx").on(table.createdAt),
  })
);
