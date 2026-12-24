// Legacy WordPress migration source tables (read-only — never modified directly).
// These map 1:1 to the restored `wp_*` tables in the `letsuncover_restore` DB.
export * from "./users";
export * from "./posts";
export * from "./options";
export * from "./terms";
export * from "./comments";

// Application domain tables (clean backend source of truth).
export * from "./app";
