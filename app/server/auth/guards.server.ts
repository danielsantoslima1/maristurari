import type { Pool } from "pg";
import { getPool } from "../db/pool.server";

type Session = { user: { id: string } } | null;
type SessionReader = (request: Request) => Promise<Session>;

async function defaultSessionReader(request: Request) {
  const { getAuth } = await import("./auth.server");
  return getAuth().api.getSession({ headers: request.headers });
}

export async function requireSession(
  request: Request,
  readSession: SessionReader = defaultSessionReader,
) {
  const session = await readSession(request);
  if (!session) throw new Response("Authentication required", { status: 401 });
  return { userId: session.user.id };
}

export async function requireAdmin(
  request: Request,
  dependencies: { readSession?: SessionReader; pool?: Pick<Pool, "query"> } = {},
) {
  const identity = await requireSession(request, dependencies.readSession ?? defaultSessionReader);
  const result = await (dependencies.pool ?? getPool()).query(
    "SELECT 1 FROM admin_principal WHERE user_id = $1 AND revoked_at IS NULL LIMIT 1",
    [identity.userId],
  );
  if (result.rowCount !== 1) throw new Response("Forbidden", { status: 403 });
  return identity;
}
