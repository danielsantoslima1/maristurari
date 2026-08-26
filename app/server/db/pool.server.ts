import { Pool } from "pg";
import { getServerEnv } from "../env.server";

let pool: Pool | undefined;

export function getPool(): Pool {
  pool ??= new Pool({
    connectionString: getServerEnv().databaseUrl,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });
  return pool;
}
