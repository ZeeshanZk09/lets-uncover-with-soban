/**
 * Application domain schema barrel.
 *
 * Re-exports all `app_*` tables defined in modular files under `src/db/schema/app/`.
 * Legacy `wp_*` tables remain in their own read-only files
 * (`users.ts`, `posts.ts`, `options.ts`, `terms.ts`, `comments.ts`) and are
 * re-exported via `src/db/schema/index.ts`.
 */

export * from "./app/audit";
export * from "./app/blog";
export * from "./app/certificates";
export * from "./app/cms";
export * from "./app/courses";
export * from "./app/enrollments";
export * from "./app/instructors";
export * from "./app/leads";
export * from "./app/media";
export * from "./app/notifications";
export * from "./app/orders";
export * from "./app/push";
export * from "./app/qa";
export * from "./app/reviews";
export * from "./app/settings";
export * from "./app/users";
