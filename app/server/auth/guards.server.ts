import type { Pool } from "pg";
import { redirect } from "react-router";
import { getPool } from "../db/pool.server";

export type AuthSession = {
  session: { createdAt: Date };
  user: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    twoFactorEnabled?: boolean | null;
  };
} | null;
type SessionReader = (request: Request) => Promise<AuthSession>;

async function defaultSessionReader(request: Request) {
  const { getAuth } = await import("./auth.server");
  return getAuth().api.getSession({ headers: request.headers });
}

export async function requireSession(
  request: Request,
  readSession: SessionReader = defaultSessionReader,
) {
  const session = await readSession(request);
  if (!session) {
    const url = new URL(request.url);
    const returnTo = `${url.pathname}${url.search}`;
    throw redirect(`/entrar?returnTo=${encodeURIComponent(returnTo)}`);
  }
  return session;
}

export async function requireAdmin(
  request: Request,
  dependencies: { readSession?: SessionReader; pool?: Pick<Pool, "query"> } = {},
) {
  const session = await requireSession(request, dependencies.readSession ?? defaultSessionReader);
  const result = await (dependencies.pool ?? getPool()).query(
    "SELECT 1 FROM admin_principal WHERE user_id = $1 AND revoked_at IS NULL LIMIT 1",
    [session.user.id],
  );
  if (result.rowCount !== 1) throw new Response("Forbidden", { status: 403 });
  if (session.user.twoFactorEnabled !== true) {
    throw redirect("/cliente/seguranca?adminMfa=required");
  }
  return session;
}

export function requireVerifiedEmail(session: NonNullable<AuthSession>) {
  if (!session.user.emailVerified) throw new Response("Email verification required", { status: 403 });
  return session;
}
