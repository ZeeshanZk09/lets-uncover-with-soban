/**
 * Platform configuration domain tables.
 *
 * site_settings.
 */

import {
  bigint,
  boolean,
  json,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** Site-wide configuration key/value store (admin-configurable). */
export const siteSettings = mysqlTable(
  "site_settings",
  {
    id: serial("id").primaryKey(),
    key: varchar("key", { length: 200 }).notNull().unique(),
    group: varchar("group", { length: 32 })
      .notNull()
      .default("commerce"),
    value: json("value").$type<Record<string, unknown>>().default({}),
    isPublic: boolean("is_public").notNull().default(false),
    description: text("description"),
    updatedBy: bigint("updated_by", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    groupIdx: index("site_settings_group_idx").on(table.group),
    isPublicIdx: index("site_settings_is_public_idx").on(table.isPublic),
    updatedAtIdx: index("site_settings_updated_at_idx").on(table.updatedAt),
  })
);
