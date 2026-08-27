import { describe, expect, it, vi } from "vitest";
import { requireAdmin, requireSession, requireVerifiedEmail } from "../app/server/auth/guards.server";

const request = new Request("http://localhost/admin");
const session = {
  session: { createdAt: new Date() },
  user: {
    id: "user-1",
    name: "Test User",
    email: "test@example.invalid",
    emailVerified: false,
    twoFactorEnabled: false,
  },
};

async function responseStatus(action: () => Promise<unknown>) {
  try { await action(); } catch (error) {
    if (error instanceof Response) return error.status;
    throw error;
  }
  return 200;
}

describe("server authorization boundaries", () => {
  it("requires a session for the client boundary", async () => {
    await expect(responseStatus(() => requireSession(request, async () => null))).resolves.toBe(302);
  });

  it("fails admin authorization closed when membership is absent", async () => {
    const query = vi.fn().mockResolvedValue({ rowCount: 0 });
    await expect(responseStatus(() => requireAdmin(request, { readSession: async () => session, pool: { query } }))).resolves.toBe(403);
    expect(query).toHaveBeenCalledWith(expect.stringContaining("admin_principal"), ["user-1"]);
  });

  it("allows only a server-verified admin principal", async () => {
    const query = vi.fn().mockResolvedValue({ rowCount: 1 });
    const mfaSession = { ...session, user: { ...session.user, twoFactorEnabled: true } };
    await expect(requireAdmin(request, { readSession: async () => mfaSession, pool: { query } })).resolves.toEqual(mfaSession);
  });

  it("redirects an admin principal without MFA to security enrollment", async () => {
    const query = vi.fn().mockResolvedValue({ rowCount: 1 });
    await expect(responseStatus(() => requireAdmin(request, { readSession: async () => session, pool: { query } }))).resolves.toBe(302);
  });

  it("allows unverified customers but fails a verified-email guard closed", async () => {
    await expect(requireSession(request, async () => session)).resolves.toEqual(session);
    expect(() => requireVerifiedEmail(session)).toThrow();
  });
});
