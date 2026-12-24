/**
 * Commerce domain tables.
 *
 * coupons, orders, order_items, payments, carts, cart_items, coupon_redemptions.
 *
 * `coupons` is defined first because `orders`, `carts`, and `coupon_redemptions`
 * reference it via forward FKs within this file.
 */

import {
  bigint,
  boolean,
  int,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";
import { appUsers } from "./users";
import { courses } from "./courses";
import { mediaAssets } from "./media";

/** Discount coupons. */
export const coupons = mysqlTable(
  "coupons",
  {
    id: serial("id").primaryKey(),
    code: varchar("code", { length: 50 }).notNull().unique(),
    type: varchar("type", { length: 16 }).notNull().default("percentage"),
    value: int("value").notNull().default(0),
    minPurchase: int("min_purchase"),
    maxDiscount: int("max_discount"),
    usageLimit: int("usage_limit"),
    usedCount: int("used_count").notNull().default(0),
    expiresAt: timestamp("expires_at"),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    activeIdx: index("coupons_active_idx").on(table.active),
    expiresAtIdx: index("coupons_expires_at_idx").on(table.expiresAt),
  })
);

/** Orders placed by students. */
export const orders = mysqlTable(
  "orders",
  {
    id: serial("id").primaryKey(),
    orderNumber: varchar("order_number", { length: 100 }).notNull().unique(),
    studentId: bigint("student_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    subtotal: int("subtotal").notNull().default(0),
    discount: int("discount").notNull().default(0),
    total: int("total").notNull().default(0),
    currency: varchar("currency", { length: 8 }).notNull().default("PKR"),
    paymentMethod: varchar("payment_method", { length: 32 }),
    status: varchar("status", { length: 32 }).notNull().default("pending"),
    paymentStatus: varchar("payment_status", { length: 32 })
      .notNull()
      .default("pending"),
    manualPaymentReference: varchar("manual_payment_reference", { length: 200 }),
    billingName: varchar("billing_name", { length: 255 }),
    billingEmail: varchar("billing_email", { length: 255 }),
    billingPhone: varchar("billing_phone", { length: 50 }),
    billingCity: varchar("billing_city", { length: 100 }),
    couponId: bigint("coupon_id", { mode: "number", unsigned: true }).references(
      () => coupons.id
    ),
    couponCode: varchar("coupon_code", { length: 50 }),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
  },
  (table) => ({
    studentIdIdx: index("orders_student_id_idx").on(table.studentId),
    statusIdx: index("orders_status_idx").on(table.status),
    paymentStatusIdx: index("orders_payment_status_idx").on(table.paymentStatus),
    createdAtIdx: index("orders_created_at_idx").on(table.createdAt),
    couponIdIdx: index("orders_coupon_id_idx").on(table.couponId),
  })
);

/** Line items within an order. */
export const orderItems = mysqlTable(
  "order_items",
  {
    id: serial("id").primaryKey(),
    orderId: bigint("order_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id),
    price: int("price").notNull().default(0),
    quantity: int("quantity").notNull().default(1),
  },
  (table) => ({
    orderIdIdx: index("order_items_order_id_idx").on(table.orderId),
    courseIdIdx: index("order_items_course_id_idx").on(table.courseId),
  })
);

/** Payment records (manual verification queue). */
export const payments = mysqlTable(
  "payments",
  {
    id: serial("id").primaryKey(),
    orderId: bigint("order_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    method: varchar("method", { length: 32 }).notNull(),
    amount: int("amount").notNull().default(0),
    status: varchar("status", { length: 32 })
      .notNull()
      .default("pending"),
    reference: varchar("reference", { length: 200 }),
    senderName: varchar("sender_name", { length: 255 }),
    receiptUrl: varchar("receipt_url", { length: 500 }),
    receiptAssetId: bigint("receipt_asset_id", {
      mode: "number",
      unsigned: true,
    }).references(() => mediaAssets.id),
    reviewedBy: bigint("reviewed_by", {
      mode: "number",
      unsigned: true,
    }).references(() => appUsers.id),
    submittedAt: timestamp("submitted_at").notNull().defaultNow(),
    reviewedAt: timestamp("reviewed_at"),
    reviewerNotes: text("reviewer_notes"),
  },
  (table) => ({
    orderIdIdx: index("payments_order_id_idx").on(table.orderId),
    methodIdx: index("payments_method_idx").on(table.method),
    statusIdx: index("payments_status_idx").on(table.status),
    reviewedByIdx: index("payments_reviewed_by_idx").on(table.reviewedBy),
    submittedAtIdx: index("payments_submitted_at_idx").on(table.submittedAt),
  })
);

/** Shopping carts (guest token + merge on login). */
export const carts = mysqlTable(
  "carts",
  {
    id: serial("id").primaryKey(),
    userId: bigint("user_id", { mode: "number", unsigned: true }).unique().references(
      () => appUsers.id,
      { onDelete: "cascade" }
    ),
    cartToken: varchar("cart_token", { length: 128 }).unique(),
    couponId: bigint("coupon_id", { mode: "number", unsigned: true }).references(
      () => coupons.id
    ),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .onUpdateNow(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    updatedAtIdx: index("carts_updated_at_idx").on(table.updatedAt),
  })
);

/** Cart line items. */
export const cartItems = mysqlTable(
  "cart_items",
  {
    id: serial("id").primaryKey(),
    cartId: bigint("cart_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => carts.id, { onDelete: "cascade" }),
    courseId: bigint("course_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => courses.id),
    addedAt: timestamp("added_at").notNull().defaultNow(),
  },
  (table) => ({
    cartIdIdx: index("cart_items_cart_id_idx").on(table.cartId),
    courseIdIdx: index("cart_items_course_id_idx").on(table.courseId),
    cartCourseUnique: uniqueIndex("cart_items_cart_id_course_id_unique").on(
      table.cartId,
      table.courseId
    ),
  })
);

/** Coupon redemption audit trail. */
export const couponRedemptions = mysqlTable(
  "coupon_redemptions",
  {
    id: serial("id").primaryKey(),
    couponId: bigint("coupon_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => coupons.id),
    orderId: bigint("order_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => orders.id),
    userId: bigint("user_id", { mode: "number", unsigned: true })
      .notNull()
      .references(() => appUsers.id),
    discountAmount: int("discount_amount").notNull().default(0),
    redeemedAt: timestamp("redeemed_at").notNull().defaultNow(),
  },
  (table) => ({
    couponIdIdx: index("coupon_redemptions_coupon_id_idx").on(table.couponId),
    orderIdIdx: index("coupon_redemptions_order_id_idx").on(table.orderId),
    userIdIdx: index("coupon_redemptions_user_id_idx").on(table.userId),
    couponOrderUnique: uniqueIndex("coupon_redemptions_coupon_id_order_id_unique").on(
      table.couponId,
      table.orderId
    ),
  })
);
