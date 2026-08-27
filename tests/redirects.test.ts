import { describe, expect, it } from "vitest";
import { safeReturnTo } from "../app/server/auth/redirects";

describe("post-auth redirects", () => {
  it.each([
    "/cliente",
    "/cliente/conta",
    "/cliente/seguranca?origem=admin",
    "/admin",
  ])("accepts the internal destination %s", (destination) => {
    expect(safeReturnTo(destination)).toBe(destination);
  });

  it.each([
    "https://site-malicioso.example",
    "//site-malicioso.example",
    "javascript:alert(1)",
    "/cliente\\@site-malicioso.example",
    "/",
    null,
  ])("falls back safely for %s", (destination) => {
    expect(safeReturnTo(destination)).toBe("/cliente");
  });
});
