/**
 * Media asset domain tables.
 *
 * media_assets.
 */

import {
  bigint,
  int,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** Media assets (images, documents, videos) uploaded to the platform. */
export const mediaAssets = mysqlTable(
  "media_assets",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 300 }).notNull(),
    filename: varchar("filename", { length: 300 }).notNull(),
    url: varchar("url", { length: 500 }).notNull(),
    type: varchar("type", { length: 32 }).notNull(),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    storageProvider: varchar("storage_provider", { length: 16 })
      .notNull()
      .default("local"),
    sizeBytes: bigint("size_bytes", { mode: "number", unsigned: true }),
    width: int("width"),
    height: int("height"),
    altText: varchar("alt_text", { length: 300 }),
    uploadedBy: bigint("uploaded_by", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    legacyWpId: bigint("legacy_wp_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
  },
  (table) => ({
    typeIdx: index("media_assets_type_idx").on(table.type),
    storageProviderIdx: index("media_assets_storage_provider_idx").on(
      table.storageProvider
    ),
    uploadedByIdx: index("media_assets_uploaded_by_idx").on(table.uploadedBy),
    uploadedAtIdx: index("media_assets_uploaded_at_idx").on(table.uploadedAt),
  })
);
