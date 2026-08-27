import { Link, Outlet } from "react-router";
import { requireAdmin } from "../server/auth/guards.server";
import type { Route } from "./+types/admin-layout";

export async function loader({ request }: Route.LoaderArgs) {
  return requireAdmin(request);
}

export default function AdminLayout() {
  return (
    <main className="shell boundary">
      <p>Boundary autorizado no servidor: admin</p>
      <Link to="/cliente/seguranca">Segurança da conta</Link>
      <Outlet />
    </main>
  );
}
