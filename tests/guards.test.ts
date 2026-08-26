import { describe, expect, it, vi } from "vitest";
import { requireAdmin, requireSession } from "../app/server/auth/guards.server";

const request = new Request("http://localhost/admin");
const session = { session: {} as never, user: { id: "user-1" } as never };

async function responseStatus(action: () => Promise<unknown>) {
  try { await action(); } catch (error) {
    if (error instanceof Response) return error.status;
    throw error;
  }
  return 200;
}

describe("server authorization boundaries", () => {
  it("requires a session for the client boundary", async () => {
    await expect(responseStatus(() => requireSession(request, async () => null))).resolves.toBe(401);
  });

  it("fails admin authorization closed when membership is absent", async () => {
    const query = vi.fn().mockResolvedValue({ rowCount: 0 });
    await expect(responseStatus(() => requireAdmin(request, { readSession: async () => session, pool: { query } }))).resolves.toBe(403);
    expect(query).toHaveBeenCalledWith(expect.stringContaining("admin_principal"), ["user-1"]);
  });

  it("allows only a server-verified admin principal", async () => {
    const query = vi.fn().mockResolvedValue({ rowCount: 1 });
    await expect(requireAdmin(request, { readSession: async () => session, pool: { query } })).resolves.toEqual({ userId: "user-1" });
  });
});
