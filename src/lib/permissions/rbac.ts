/**
 * Role-Based Access Control (RBAC).
 *
 * ARCHITECTURE.md §7.3 Authorization:
 * - Role categories: Super Admin, Admin, Instructor, Student
 * - Granular permissions (users.read, courses.create, etc.)
 * - Authorization checked at server-side operation level
 * - UI permission checks are presentation only, never a security boundary
 */

export type Role = "student" | "instructor" | "admin" | "super-admin";

export type Permission =
  // User management
  | "users.read"
  | "users.create"
  | "users.update"
  | "users.delete"
  // Role & permission management
  | "roles.read"
  | "roles.manage"
  // Course management
  | "courses.read"
  | "courses.create"
  | "courses.update"
  | "courses.publish"
  | "courses.delete"
  // Enrollment management
  | "enrollments.read"
  | "enrollments.manage"
  // Assessment management
  | "assessments.read"
  | "assessments.manage"
  // Payment/commerce
  | "payments.read"
  | "orders.manage"
  // CMS / content
  | "cms.read"
  | "cms.manage"
  // Settings & admin
  | "settings.read"
  | "settings.manage"
  // Audit
  | "audit-logs.read";

/**
 * Role → permissions mapping.
 * Super Admin inherits all permissions.
 */
const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  student: ["courses.read", "enrollments.read"],
  instructor: [
    "courses.read",
    "courses.create",
    "courses.update",
    "enrollments.read",
    "assessments.read",
    "assessments.manage",
  ],
  admin: [
    "users.read",
    "users.update",
    "roles.read",
    "courses.read",
    "courses.create",
    "courses.update",
    "courses.publish",
    "enrollments.read",
    "enrollments.manage",
    "assessments.read",
    "assessments.manage",
    "payments.read",
    "orders.manage",
    "cms.read",
    "cms.manage",
    "settings.read",
    "audit-logs.read",
  ],
  "super-admin": [
    "users.read",
    "users.create",
    "users.update",
    "users.delete",
    "roles.read",
    "roles.manage",
    "courses.read",
    "courses.create",
    "courses.update",
    "courses.publish",
    "courses.delete",
    "enrollments.read",
    "enrollments.manage",
    "assessments.read",
    "assessments.manage",
    "payments.read",
    "orders.manage",
    "cms.read",
    "cms.manage",
    "settings.read",
    "settings.manage",
    "audit-logs.read",
  ],
};

/**
 * Check whether a role has a given permission.
 */
export function hasPermission(role: Role, permission: Permission): boolean {
  if (role === "super-admin") {
    return true;
  }
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

/**
 * Check whether a role has ALL of the given permissions.
 */
export function hasAllPermissions(role: Role, permissions: Permission[]): boolean {
  return permissions.every((p) => hasPermission(role, p));
}

/**
 * Check whether a role has ANY of the given permissions.
 */
export function hasAnyPermission(role: Role, permissions: Permission[]): boolean {
  return permissions.some((p) => hasPermission(role, p));
}

/**
 * Default role for newly registered users.
 */
export const DEFAULT_ROLE: Role = "student";

/**
 * Roles that can manage other users (for authorization UI gating).
 */
export const MANAGER_ROLES: Role[] = ["admin", "super-admin"];
