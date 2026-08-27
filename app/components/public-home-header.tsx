import { useState } from "react";
import { Link } from "react-router";

type PublicHomeHeaderProps = Readonly<{
  authenticatedUserName: string | null;
}>;

const futureNavigationItems = ["Festas", "Artigos", "Pacotes", "Monte sua Festa", "Contato"];

export function getAuthenticatedUserName(session: { user: { name?: unknown } } | null): string | null {
  if (!session) return null;
  return typeof session.user.name === "string" ? session.user.name : "";
}

export function getUserInitials(name: unknown): string | null {
  if (typeof name !== "string") return null;
  const initialsByPart = name.trim().split(/\s+/)
    .map((part) => part.match(/\p{L}/u)?.[0])
    .filter((letter): letter is string => Boolean(letter));
  if (initialsByPart.length === 0) return null;
  const initials = initialsByPart.length === 1
    ? initialsByPart[0]
    : `${initialsByPart[0]}${initialsByPart.at(-1)}`;
  return initials.toLocaleUpperCase("pt-BR");
}

function UserAvatar({ name }: Readonly<{ name: string | null }>) {
  const initials = getUserInitials(name);
  const accessibleName = typeof name === "string" && name.trim() ? name.trim() : "autenticado";

  return (
    <span className="home-avatar" role="img" aria-label={`Usuário ${accessibleName}`}>
      {initials ?? (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      )}
    </span>
  );
}

export function PublicHomeHeader({ authenticatedUserName }: PublicHomeHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAuthenticated = authenticatedUserName !== null;

  return (
    <header className="home-header">
      <div className="home-brand">
        <h1>Mari Sturari</h1>
        <p>Eventos e Artigos para Festas</p>
      </div>

      <nav className="home-navigation" aria-label="Navegação principal">
        <div className="home-navigation-bar">
          <button
            className="home-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="home-main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">☰</span>
            Menu
          </button>

          <div className="home-auth-state">
            {isAuthenticated ? <UserAvatar name={authenticatedUserName} /> : <Link to="/entrar">Login</Link>}
          </div>
        </div>

        <div id="home-main-menu" className="home-menu" hidden={!menuOpen}>
          <Link className="home-menu-item" to="/" aria-current="page">Home</Link>
          {futureNavigationItems.map((item) => (
            <span
              key={item}
              className="home-menu-item is-unavailable"
              aria-label={`${item}, indisponível no momento`}
            >
              {item}
            </span>
          ))}
        </div>
      </nav>
    </header>
  );
}
