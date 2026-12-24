export type DbClient = "memory" | "postgres" | "mysql";

export interface DbStatus {
  client: DbClient;
  configured: boolean;
  hasConnectionString: boolean;
}

/**
 * Resolves the active database mode from environment variables.
 * When DB_CLIENT is unset or "memory", or when DATABASE_URL is missing,
 * the backend safely runs against the in-memory store until a real
 * PostgreSQL or MySQL instance is connected.
 */
export function getDbStatus(): DbStatus {
  const rawClient = (process.env.DB_CLIENT || "memory").toLowerCase();
  const hasUrl = Boolean(process.env.DATABASE_URL?.trim());

  if (rawClient === "postgres" && hasUrl) {
    return { client: "postgres", configured: true, hasConnectionString: true };
  }
  if (rawClient === "mysql" && hasUrl) {
    return { client: "mysql", configured: true, hasConnectionString: true };
  }
  return { client: "memory", configured: false, hasConnectionString: hasUrl };
}

/**
 * Placeholder query runner ready to bind to `pg` (Pool) or `mysql2/promise`.
 * Keep all SQL parameterized to prevent SQL injection.
 */
export async function queryDatabase<T = unknown>(
  _sql: string,
  _params: readonly unknown[] = []
): Promise<T[]> {
  const status = getDbStatus();
  if (status.client === "memory") {
    throw new Error(
      "Database query called in memory mode. Configure DB_CLIENT and DATABASE_URL."
    );
  }
  throw new Error(
    `Install and wire the '${status.client}' driver in lib/db.ts (${
      status.client === "postgres" ? "npm i pg" : "npm i mysql2"
    }).`
  );
}
