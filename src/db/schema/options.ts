import { mysqlTable, serial, text, varchar } from "drizzle-orm/mysql-core";

export const options = mysqlTable("wp_options", {
  optionId: serial("option_id"),
  optionName: varchar("option_name", { length: 191 }).notNull().default(""),
  optionValue: text("option_value").notNull(),
  autoload: varchar("autoload", { length: 20 }).notNull().default("yes"),
});
