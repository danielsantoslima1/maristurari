import { describe, expect, it } from "vitest";
import { requestWithAuthCookies } from "../app/server/auth/auth-cookies.server";

describe("server-side Better Auth cookie forwarding", () => {
  it("uses a rotated session and removes expired cookies", () => {
    const request = new Request("https://example.test/cliente/seguranca", {
      headers: { cookie: "better-auth.session_token=old; retained=value" },
    });
    const response = new Response(null, {
      headers: [
        ["set-cookie", "better-auth.session_token=new; Path=/; HttpOnly"],
        ["set-cookie", "obsolete=; Max-Age=0; Path=/"],
      ],
    });

    const followed = requestWithAuthCookies(request, response);

    expect(followed.headers.get("cookie")).toBe("better-auth.session_token=new; retained=value");
  });
});
