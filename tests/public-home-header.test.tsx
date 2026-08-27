import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import {
  getAuthenticatedUserName,
  getUserInitials,
  PublicHomeHeader,
} from "../app/components/public-home-header";

function renderHeader(authenticatedUserName: string | null) {
  return renderToStaticMarkup(
    <MemoryRouter>
      <PublicHomeHeader authenticatedUserName={authenticatedUserName} />
    </MemoryRouter>,
  );
}

describe("public Home header", () => {
  it("shows Login to a visitor", () => {
    const html = renderHeader(null);
    expect(html).toContain('href="/entrar"');
    expect(html).toContain(">Login<");
  });

  it("shows an authenticated avatar instead of Login", () => {
    const html = renderHeader("Daniel Santos");
    expect(html).toContain('aria-label="Usuário Daniel Santos"');
    expect(html).toContain(">DS<");
    expect(html).not.toContain(">Login<");
  });

  it("uses the first and last names for initials", () => {
    expect(getUserInitials("Daniel Santos")).toBe("DS");
    expect(getUserInitials("Maria Fernanda Souza")).toBe("MS");
  });

  it("uses one initial for a single name", () => {
    expect(getUserInitials("Mari")).toBe("M");
  });

  it("uses the safe person fallback for an unusable name", () => {
    expect(getUserInitials("   ")).toBeNull();
    expect(getUserInitials("1234 --")).toBeNull();
    const html = renderHeader("");
    expect(html).toContain('aria-label="Usuário autenticado"');
    expect(html).toContain("<svg");
    expect(html).not.toContain("undefined");
    expect(html).not.toContain(">null<");
  });

  it("does not expose an internal identifier", () => {
    const session = { user: { id: "internal-user-id-123", name: "Maria Souza" } };
    const presentationData = { authenticatedUserName: getAuthenticatedUserName(session) };
    expect(presentationData).toEqual({ authenticatedUserName: "Maria Souza" });
    expect(JSON.stringify(presentationData)).not.toContain("internal-user-id-123");
  });

  it("identifies Home as the current destination", () => {
    expect(renderHeader(null)).toContain('aria-current="page"');
  });

  it("exposes an accessible initial state for the mobile menu", () => {
    const html = renderHeader(null);
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="home-main-menu"');
    expect(html).toContain('id="home-main-menu"');
    expect(html).toContain(" hidden=\"\"");
  });
});
