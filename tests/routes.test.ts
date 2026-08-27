import { describe, expect, it } from "vitest";
import routes from "../app/routes";

describe("route boundaries", () => {
  it("declares public, client, admin, and server auth boundaries", () => {
    const serialized = JSON.stringify(routes);
    expect(serialized).toContain("routes/home.tsx");
    expect(serialized).toContain("cliente");
    expect(serialized).toContain("cliente/conta".split("/")[1]);
    expect(serialized).toContain("seguranca");
    expect(serialized).toContain("admin");
    expect(serialized).toContain("entrar");
    expect(serialized).toContain("cadastro");
    expect(serialized).toContain("api/auth/*");
  });
});
