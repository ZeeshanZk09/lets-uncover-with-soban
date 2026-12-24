/**
 * Notification domain tables.
 *
 * notifications.
 */

import {
  bigint,
  boolean,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** In-app notifications for users. */
export const notifications = mysqlTable(
  "notifications",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 300 }).notNull(),
    message: text("message").notNull(),
    type: varchar("type", { length: 32 }).notNull().default("info"),
    read: boolean("read").notNull().default(false),
    link: varchar("link", { length: 500 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdIdx: index("notifications_user_id_idx").on(table.userId),
    readIdx: index("notifications_read_idx").on(table.read),
    userReadIdx: index("notifications_user_read_idx").on(table.userId, table.read),
    createdAtIdx: index("notifications_created_at_idx").on(table.createdAt),
  })
);
