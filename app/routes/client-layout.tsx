import { Outlet } from "react-router";
import { requireSession } from "../server/auth/guards.server";
import type { Route } from "./+types/client-layout";

export async function loader({ request }: Route.LoaderArgs) {
  return requireSession(request);
}

export default function ClientLayout() {
  return (
    <main className="shell boundary">
      <p>Boundary autenticado: cliente</p>
      <Outlet />
    </main>
  );
}
