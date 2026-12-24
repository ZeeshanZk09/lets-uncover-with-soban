/**
 * CMS domain tables.
 *
 * cms_pages, cms_page_sections, cms_page_revisions, cms_homepage_sections,
 * cms_navigation_menus, cms_navigation_items, cms_faqs.
 */

import {
  bigint,
  boolean,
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

/** CMS pages (about, privacy-policy, etc.). */
export const cmsPages = mysqlTable(
  "cms_pages",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 300 }).notNull(),
    slug: varchar("slug", { length: 300 }).notNull().unique(),
    status: varchar("status", { length: 32 }).notNull().default("draft"),
    authorId: bigint("author_id", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    seoTitle: varchar("seo_title", { length: 300 }),
    seoDescription: text("seo_description"),
    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    authorIdIdx: index("cms_pages_author_id_idx").on(table.authorId),
    statusIdx: index("cms_pages_status_idx").on(table.status),
    createdAtIdx: index("cms_pages_created_at_idx").on(table.createdAt),
  })
);

/** Sections within a CMS page. */
export const cmsPageSections = mysqlTable(
  "cms_page_sections",
  {
    id: serial("id").primaryKey(),
    pageId: bigint("page_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => cmsPages.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 32 }).notNull(),
    title: varchar("title", { length: 300 }),
    order: int("order").notNull().default(0),
    enabled: boolean("enabled").notNull().default(true),
    content: json("content").$type<Record<string, unknown>>().default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    pageIdIdx: index("cms_page_sections_page_id_idx").on(table.pageId),
    pageOrderIdx: index("cms_page_sections_page_order_idx").on(
      table.pageId,
      table.order
    ),
    typeIdx: index("cms_page_sections_type_idx").on(table.type),
  })
);

/** Revision history for CMS pages (restore support). */
export const cmsPageRevisions = mysqlTable(
  "cms_page_revisions",
  {
    id: serial("id").primaryKey(),
    pageId: bigint("page_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => cmsPages.id, { onDelete: "cascade" }),
    version: int("version").notNull(),
    authorId: bigint("author_id", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    changeSummary: varchar("change_summary", { length: 300 }),
    status: varchar("status", { length: 32 }).notNull().default("draft"),
    snapshot: json("snapshot").$type<Record<string, unknown>>().default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    pageIdIdx: index("cms_page_revisions_page_id_idx").on(table.pageId),
    pageVersionIdx: index("cms_page_revisions_page_version_idx").on(
      table.pageId,
      table.version
    ),
    createdAtIdx: index("cms_page_revisions_created_at_idx").on(table.createdAt),
  })
);

/** Enabled homepage sections (order + config persisted, live on `/`). */
export const cmsHomepageSections = mysqlTable(
  "cms_homepage_sections",
  {
    id: serial("id").primaryKey(),
    key: varchar("key", { length: 100 }).notNull().unique(),
    name: varchar("name", { length: 200 }).notNull(),
    description: text("description"),
    enabled: boolean("enabled").notNull().default(true),
    order: int("order").notNull().default(0),
    config: json("config").$type<Record<string, unknown>>().default({}),
    updatedBy: bigint("updated_by", { mode: "number", unsigned: true }).references(
      () => appUsers.id
    ),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    enabledIdx: index("cms_homepage_sections_enabled_idx").on(table.enabled),
    orderIdx: index("cms_homepage_sections_order_idx").on(table.order),
  })
);

/** Header & footer navigation menus. */
export const cmsNavigationMenus = mysqlTable(
  "cms_navigation_menus",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    location: varchar("location", { length: 16 })
      .notNull()
      .default("header"),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
  })
);

/** Navigation menu items (with optional grouping & nesting). */
export const cmsNavigationItems = mysqlTable(
  "cms_navigation_items",
  {
    id: serial("id").primaryKey(),
    menuId: bigint("menu_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => cmsNavigationMenus.id, { onDelete: "cascade" }),
    parentId: bigint("parent_id", { mode: "number", unsigned: true }).references(
      () => cmsNavigationItems.id
    ),
    groupLabel: varchar("group_label", { length: 200 }),
    label: varchar("label", { length: 200 }).notNull(),
    href: varchar("href", { length: 500 }).notNull(),
    order: int("order").notNull().default(0),
    isExternal: boolean("is_external").notNull().default(false),
    visible: boolean("visible").notNull().default(true),
  },
  (table) => ({
    menuIdIdx: index("cms_navigation_items_menu_id_idx").on(table.menuId),
    parentIdIdx: index("cms_navigation_items_parent_id_idx").on(table.parentId),
    menuOrderIdx: index("cms_navigation_items_menu_order_idx").on(
      table.menuId,
      table.order
    ),
    visibleIdx: index("cms_navigation_items_visible_idx").on(table.visible),
  })
);

/** FAQs (live on `/` FAQ preview and `/faq`). */
export const cmsFaqs = mysqlTable(
  "cms_faqs",
  {
    id: serial("id").primaryKey(),
    question: text("question").notNull(),
    answer: text("answer").notNull(),
    category: varchar("category", { length: 100 }),
    order: int("order").notNull().default(0),
    status: varchar("status", { length: 32 }).notNull().default("published"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    statusIdx: index("cms_faqs_status_idx").on(table.status),
    categoryIdx: index("cms_faqs_category_idx").on(table.category),
    orderIdx: index("cms_faqs_order_idx").on(table.order),
    createdAtIdx: index("cms_faqs_created_at_idx").on(table.createdAt),
  })
);
