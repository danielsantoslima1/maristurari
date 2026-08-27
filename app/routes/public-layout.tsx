import { Link, Outlet } from "react-router";

export default function PublicLayout() {
  return (
    <main className="shell">
      <nav className="nav" aria-label="Áreas da aplicação">
        <Link to="/">Público</Link>
        <Link to="/entrar">Entrar</Link>
        <Link to="/cadastro">Criar conta</Link>
      </nav>
      <Outlet />
    </main>
  );
}
