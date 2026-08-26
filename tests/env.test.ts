import { describe, expect, it } from "vitest";
import { parseClientEnv, parseServerEnv } from "../app/server/env.server";

const valid = {
  DATABASE_URL: "postgresql://user:password@localhost:5432/app",
  BETTER_AUTH_SECRET: "a-secure-development-secret-32chars",
  BETTER_AUTH_URL: "http://localhost:5173",
};

describe("environment boundaries", () => {
  it("fails predictably when required server configuration is absent", () => {
    expect(() => parseServerEnv({})).toThrow("BETTER_AUTH_SECRET");
  });

  it("rejects short authentication secrets", () => {
    expect(() => parseServerEnv({ ...valid, BETTER_AUTH_SECRET: "short" })).toThrow("at least 32");
  });

  it("exposes only explicitly client-safe configuration", () => {
    expect(parseClientEnv({ ...valid, PUBLIC_APP_NAME: "Test app" })).toEqual({ appName: "Test app" });
  });
});
