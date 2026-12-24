/**
 * MariaDB connection pool (restored WordPress database).
 *
 * The project architecture (ARCHITECTURE.md) originally targeted PostgreSQL,
 * but the working database is the MariaDB 11.8 instance restored from the
 * WordPress dump at `letsuncover_restore`. Drizzle ORM supports MariaDB
 * through the MySQL protocol via the `mysql2` driver, so we use
 * `drizzle-orm/mysql2` here.
 *
 * DATABASE_URL is resolved lazily: the pool and Drizzle instance are created
 * on first access, not at module load time. This keeps non-DB module
 * evaluation (e.g. parts of `next build` that tree-shake DB usage) from
 * crashing when DATABASE_URL is not yet available.
 */

import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema/index.js";

let connectionPool: mysql.Pool | null = null;
let dbInstance: ReturnType<typeof drizzle> | null = null;

function resolveDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL environment variable is not defined. " +
        "Set it in .env or your deployment environment."
    );
  }
  return url;
}

function ensureConnection(): mysql.Pool {
  if (!connectionPool) {
    connectionPool = mysql.createPool(resolveDatabaseUrl());
  }
  return connectionPool;
}

function ensureDb(): ReturnType<typeof drizzle> {
  if (!dbInstance) {
    dbInstance = drizzle(ensureConnection(), { schema, mode: "default" });
  }
  return dbInstance;
}

/**
 * Lazily-initialized Drizzle instance. Property access (e.g. `db.select()`,
 * `db.insert()`) triggers pool creation on first use.
 */
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop: string) {
    return (ensureDb() as unknown as Record<string, unknown>)[prop];
  },
});

/**
 * Lazily-initialized mysql2 connection pool.
 */
export const connection = new Proxy({} as mysql.Pool, {
  get(_target, prop: string) {
    return ensureConnection()[prop as keyof mysql.Pool];
  },
});

export type DatabaseSchema = typeof schema;

/**
 * Close the connection pool. Useful in tests or teardown scripts.
 */
export async function closeDatabase(): Promise<void> {
  if (connectionPool) {
    await connectionPool.end();
    connectionPool = null;
    dbInstance = null;
  }
}
