/**
 * Audit log domain tables.
 *
 * audit_logs.
 */

import {
  bigint,
  json,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";

/** Immutable audit trail for privileged mutations. */
export const auditLogs = mysqlTable(
  "audit_logs",
  {
    id: serial("id").primaryKey(),
    actorId: bigint("actor_id", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    actorName: varchar("actor_name", { length: 255 }),
    targetType: varchar("target_type", { length: 64 }),
    action: varchar("action", { length: 200 }).notNull(),
    target: varchar("target", { length: 200 }),
    targetId: bigint("target_id", { mode: "number", unsigned: true }),
    metadata: json("metadata").$type<Record<string, unknown>>().default({}),
    ipAddress: varchar("ip_address", { length: 64 }),
    userAgent: varchar("user_agent", { length: 500 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    actorIdIdx: index("audit_logs_actor_id_idx").on(table.actorId),
    actionIdx: index("audit_logs_action_idx").on(table.action),
    targetTypeIdx: index("audit_logs_target_type_idx").on(table.targetType),
    targetIdIdx: index("audit_logs_target_id_idx").on(table.targetId),
    createdAtIdx: index("audit_logs_created_at_idx").on(table.createdAt),
    actorCreatedIdx: index("audit_logs_actor_created_idx").on(
      table.actorId,
      table.createdAt
    ),
  })
);
