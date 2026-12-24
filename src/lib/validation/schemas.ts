/**
 * Shared Zod validation schemas.
 *
 * ARCHITECTURE.md §3.4 Validation:
 * - Zod schema at every API boundary (body, query, params, headers)
 * - Validation occurs at application boundaries
 * - Client-side validation never replaces server-side validation
 */

import { z } from "zod";

/**
 * Common field schemas.
 */
export const emailSchema = z.email("Invalid email address").min(1).max(255);

export const passwordSchema = z
  .string({ error: "Password is required" })
  .min(8, "Password must be at least 8 characters long");

export const nameSchema = z
  .string({ error: "Name is required" })
  .min(1, "Name is required")
  .max(255);

export const slugSchema = z
  .string({ error: "Slug is required" })
  .min(1)
  .max(200)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: "Slug must contain only lowercase letters, numbers, and hyphens",
  });

export const urlSchema = z.string().url("Invalid URL").optional().or(z.literal(""));

export const idSchema = z.string({ error: "ID is required" }).uuid("Invalid ID format").optional();

export const numericIdSchema = z.number({ error: "ID is required" }).int().positive();

/**
 * Pagination query schema.
 */
export const paginationSchema = z
  .object({
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 1))
      .refine((val) => val >= 1, "Page must be at least 1"),
    pageSize: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 10))
      .refine((val) => val >= 1 && val <= 100, "Page size must be between 1 and 100"),
  })
  .partial();

export type PaginationInput = z.infer<typeof paginationSchema>;

/**
 * Role schema.
 */
export const roleSchema = z.enum(["student", "instructor", "admin", "super-admin"]);

/**
 * Course status schema.
 */
export const courseStatusSchema = z.enum([
  "draft",
  "pending-review",
  "approved",
  "published",
  "archived",
]);

/**
 * Order status schema.
 */
export const orderStatusSchema = z.enum(["pending", "paid", "failed", "cancelled", "refunded"]);

/**
 * Payment status schema.
 */
export const paymentStatusSchema = z.enum([
  "pending",
  "success",
  "failed",
  "refunded",
  "completed",
]);

/**
 * Enrollment status schema.
 */
export const enrollmentStatusSchema = z.enum(["active", "completed", "expired", "cancelled"]);

/**
 * Lesson type schema.
 */
export const lessonTypeSchema = z.enum(["video", "text", "resource", "quiz", "assignment"]);
