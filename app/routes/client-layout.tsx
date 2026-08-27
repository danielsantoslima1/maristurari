import { Form, Link, Outlet, useLoaderData } from "react-router";
import { requireSession } from "../server/auth/guards.server";
import type { Route } from "./+types/client-layout";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireSession(request);
  return {
    name: session.user.name,
    emailVerified: session.user.emailVerified,
    twoFactorEnabled: session.user.twoFactorEnabled === true,
  };
}

export default function ClientLayout() {
  const session = useLoaderData<typeof loader>();
  return (
    <main className="shell private-shell">
      <header className="private-header">
        <div>
          <p className="eyebrow">Área do cliente</p>
          <p>Olá, {session.name}.</p>
        </div>
        <Form method="post" action="/sair">
          <button type="submit" className="button-secondary">Sair</button>
        </Form>
      </header>
      {!session.emailVerified && <p className="status notice">E-mail ainda não verificado.</p>}
      <nav className="nav" aria-label="Conta do cliente">
        <Link to="/cliente">Início</Link>
        <Link to="/cliente/conta">Conta</Link>
        <Link to="/cliente/seguranca">Segurança</Link>
      </nav>
      <Outlet />
    </main>
  );
}
