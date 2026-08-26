import { describe, expect, it } from "vitest";
import { getSafeErrorPresentation } from "../app/root";

describe("error secrecy", () => {
  it("never exposes an arbitrary internal error message", () => {
    const secret = "password=hidden SQL SELECT * FROM user C:\\private\\file.ts";
    const presentation = getSafeErrorPresentation(new Error(secret));
    expect(JSON.stringify(presentation)).not.toContain(secret);
    expect(presentation).toEqual({
      title: "Não foi possível concluir a solicitação",
      message: "Tente novamente mais tarde.",
    });
  });

  it.each([
    [401, "Autenticação necessária"],
    [403, "Acesso não autorizado"],
    [404, "Página não encontrada"],
  ])("maps known status %i to safe copy", (status, title) => {
    const presentation = getSafeErrorPresentation({
      status,
      statusText: "provider detail must stay hidden",
      data: "internal detail",
      internal: false,
    });
    expect(presentation.title).toBe(title);
    expect(JSON.stringify(presentation)).not.toContain("internal detail");
    expect(JSON.stringify(presentation)).not.toContain("provider detail");
  });
});
