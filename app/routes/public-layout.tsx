import { Link, Outlet } from "react-router";

export default function PublicLayout() {
  return (
    <main className="shell">
      <nav className="nav" aria-label="Áreas da aplicação">
        <Link to="/">Público</Link>
        <Link to="/cliente">Cliente</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <Outlet />
    </main>
  );
}
