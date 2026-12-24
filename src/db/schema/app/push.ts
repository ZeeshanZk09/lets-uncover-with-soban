/**
 * Push subscription domain tables.
 *
 * push_subscriptions.
 */

import {
  bigint,
  mysqlTable,
  serial,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** Web Push subscriptions tied to a user (nullable for anonymous guests). */
export const pushSubscriptions = mysqlTable(
  "push_subscriptions",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true }).references(
      () => appUsers.id,
      { onDelete: "cascade" }),
    endpoint: varchar("endpoint", { length: 500 }).notNull().unique(),
    p256dh: varchar("p256dh", { length: 500 }).notNull(),
    auth: varchar("auth", { length: 200 }).notNull(),
    userAgent: varchar("user_agent", { length: 500 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    userIdIdx: index("push_subscriptions_user_id_idx").on(table.userId),
    createdAtIdx: index("push_subscriptions_created_at_idx").on(table.createdAt),
  })
);
