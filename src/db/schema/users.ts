import { bigint, int, mysqlTable, serial, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("wp_users", {
  id: serial("id"),
  userLogin: varchar("user_login", { length: 60 }).notNull().default(""),
  userPass: varchar("user_pass", { length: 255 }).notNull().default(""),
  userNicename: varchar("user_nicename", { length: 50 }).notNull().default(""),
  userEmail: varchar("user_email", { length: 100 }).notNull().default(""),
  userUrl: varchar("user_url", { length: 100 }).notNull().default(""),
  userRegistered: timestamp("user_registered").notNull(),
  userActivationKey: varchar("user_activation_key", { length: 255 }).notNull().default(""),
  userStatus: int("user_status").notNull().default(0),
  displayName: varchar("display_name", { length: 250 }).notNull().default(""),
});

export const userMeta = mysqlTable("wp_usermeta", {
  umetaId: serial("umeta_id"),
  userId: bigint("user_id", { mode: "number" }).notNull().default(0),
  metaKey: varchar("meta_key", { length: 255 }),
  metaValue: text("meta_value"),
});
