import { bigint, int, mysqlTable, serial, text, varchar } from "drizzle-orm/mysql-core";

export const terms = mysqlTable("wp_terms", {
  termId: serial("term_id"),
  name: varchar("name", { length: 200 }).notNull().default(""),
  slug: varchar("slug", { length: 200 }).notNull().default(""),
  termGroup: bigint("term_group", { mode: "number" }).notNull().default(0),
});

export const termTaxonomy = mysqlTable("wp_term_taxonomy", {
  termTaxonomyId: serial("term_taxonomy_id"),
  termId: bigint("term_id", { mode: "number" }).notNull().default(0),
  taxonomy: varchar("taxonomy", { length: 32 }).notNull().default(""),
  description: text("description").notNull(),
  parent: bigint("parent", { mode: "number" }).notNull().default(0),
  count: bigint("count", { mode: "number" }).notNull().default(0),
});

export const termRelationships = mysqlTable("wp_term_relationships", {
  objectId: bigint("object_id", { mode: "number" }).notNull().default(0),
  termTaxonomyId: bigint("term_taxonomy_id", { mode: "number" }).notNull().default(0),
  termOrder: int("term_order").notNull().default(0),
});

export const termMeta = mysqlTable("wp_termmeta", {
  metaId: serial("meta_id"),
  termId: bigint("term_id", { mode: "number" }).notNull().default(0),
  metaKey: varchar("meta_key", { length: 255 }),
  metaValue: text("meta_value"),
});
