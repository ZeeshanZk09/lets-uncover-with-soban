/**
 * Lead domain tables.
 *
 * lead_submissions.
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
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** Contact / schedule-call / free-website-offer submissions. */
export const leadSubmissions = mysqlTable(
  "lead_submissions",
  {
    id: serial("id").primaryKey(),
    type: varchar("type", { length: 32 })
      .notNull()
      .default("contact"),
    name: varchar("name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    subject: varchar("subject", { length: 300 }),
    message: text("message"),
    metadata: json("metadata").$type<Record<string, unknown>>().default({}),
    status: varchar("status", { length: 32 }).notNull().default("new"),
    assignedTo: bigint("assigned_to", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    typeIdx: index("lead_submissions_type_idx").on(table.type),
    statusIdx: index("lead_submissions_status_idx").on(table.status),
    emailIdx: index("lead_submissions_email_idx").on(table.email),
    assignedToIdx: index("lead_submissions_assigned_to_idx").on(table.assignedTo),
    createdAtIdx: index("lead_submissions_created_at_idx").on(table.createdAt),
  })
);
