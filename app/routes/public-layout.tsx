import { Link, Outlet, useLocation } from "react-router";

export default function PublicLayout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <main className={isHome ? "public-home" : "shell"}>
      {!isHome && (
        <nav className="nav" aria-label="Áreas da aplicação">
          <Link to="/">Público</Link>
          <Link to="/entrar">Entrar</Link>
          <Link to="/cadastro">Criar conta</Link>
        </nav>
      )}
      <Outlet />
    </main>
  );
}
