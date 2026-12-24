/**
 * Identity & authentication domain tables.
 *
 * app_users, roles, user_roles, sessions, auth_tokens, user_preferences.
 * All PKs are BIGINT UNSIGNED (serial). Every FK referencing a serial PK is
 * declared `bigint(..., { mode: "number", unsigned: true })` so MariaDB can
 * create valid foreign key constraints.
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
  uniqueIndex,
} from "drizzle-orm/mysql-core";

/** Core application users (distinct from legacy wp_users). */
export const appUsers = mysqlTable(
  "app_users",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    fullName: varchar("full_name", { length: 255 }).notNull(),
    role: varchar("role", { length: 32 }).notNull().default("student"),
    status: varchar("status", { length: 32 }).notNull().default("active"),
    avatarUrl: varchar("avatar_url", { length: 500 }),
    phone: varchar("phone", { length: 50 }),
    city: varchar("city", { length: 100 }),
    country: varchar("country", { length: 2 }).notNull().default("PK"),
    bio: text("bio"),
    passwordAlgo: varchar("password_algo", { length: 32 })
      .notNull()
      .default("bcrypt"),
    legacyWpId: bigint("legacy_wp_id", {
      mode: "number",
      unsigned: true,
    }).unique(),
    emailVerifiedAt: timestamp("email_verified_at"),
    lastLoginAt: timestamp("last_login_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    statusIdx: index("app_users_status_idx").on(table.status),
  })
);

/** User roles for RBAC (student, instructor, admin, super-admin). */
export const roles = mysqlTable(
  "roles",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 32 }).notNull().unique(),
    label: varchar("label", { length: 64 }).notNull(),
    description: text("description"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
  })
);
export const userRoles = mysqlTable(
  "user_roles",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    roleId: bigint("role_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => roles.id, { onDelete: "cascade" }),
    assignedAt: timestamp("assigned_at").notNull().defaultNow(),
  },
  (table) => ({
    userRoleUnique: uniqueIndex("user_roles_user_id_role_id_unique").on(
      table.userId,
      table.roleId
    ),
    userIdIdx: index("user_roles_user_id_idx").on(table.userId),
    roleIdIdx: index("user_roles_role_id_idx").on(table.roleId),
  })
);

/**
 * Opaque, SHA-256 hashed session tokens stored server-side.
 * Sent in HttpOnly/SameSite=Lax/Secure cookies; instantly revocable on
 * logout / password change / suspension.
 */
export const sessions = mysqlTable(
  "sessions",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    tokenHash: varchar("token_hash", { length: 128 }).notNull().unique(),
    expiresAt: timestamp("expires_at").notNull(),
    revokedAt: timestamp("revoked_at"),
    ipAddress: varchar("ip_address", { length: 64 }),
    userAgent: varchar("user_agent", { length: 500 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdIdx: index("sessions_user_id_idx").on(table.userId),
    expiresAtIdx: index("sessions_expires_at_idx").on(table.expiresAt),
  })
);

/** Password-reset and email-verification tokens. */
export const authTokens = mysqlTable(
  "auth_tokens",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 32 })
      .notNull()
      .default("password_reset"),
    tokenHash: varchar("token_hash", { length: 128 }).notNull().unique(),
    expiresAt: timestamp("expires_at").notNull(),
    usedAt: timestamp("used_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdIdx: index("auth_tokens_user_id_idx").on(table.userId),
    typeIdx: index("auth_tokens_type_idx").on(table.type),
  })
);

/** Per-user notification / email preferences (1:1 with app_users). */
export const userPreferences = mysqlTable(
  "user_preferences",
  {
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .primaryKey()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    emailNotifications: boolean("email_notifications").notNull().default(true),
    assignmentAlerts: boolean("assignment_alerts").notNull().default(true),
    qaUpdates: boolean("qa_updates").notNull().default(true),
    submissionAlerts: boolean("submission_alerts").notNull().default(true),
    enrollmentDigest: boolean("enrollment_digest").notNull().default(true),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
  })
);
