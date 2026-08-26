import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { getPool } from "../app/server/db/pool.server";

try { process.loadEnvFile?.(".env"); } catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}

const migrationsDirectory = resolve("migrations");
const files = (await readdir(migrationsDirectory)).filter((file) => /^\d+.*\.sql$/.test(file)).sort();
const pool = getPool();
const client = await pool.connect();

try {
  await client.query("SELECT pg_advisory_lock($1)", [7_624_031]);
  await client.query(`CREATE TABLE IF NOT EXISTS schema_migration (
    name text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`);
  const applied = await client.query<{ name: string }>("SELECT name FROM schema_migration");
  const known = new Set(applied.rows.map(({ name }) => name));
  for (const file of files) {
    if (known.has(file)) continue;
    const sql = await readFile(resolve(migrationsDirectory, file), "utf8");
    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query("INSERT INTO schema_migration (name) VALUES ($1)", [file]);
      await client.query("COMMIT");
      console.log(`Applied ${file}`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  }
} finally {
  await client.query("SELECT pg_advisory_unlock($1)", [7_624_031]).catch(() => undefined);
  client.release();
  await pool.end();
}
