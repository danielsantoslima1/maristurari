import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import "./styles/global.css";

export const meta: Route.MetaFunction = () => [
  { title: "Maristurari" },
  { name: "description", content: "Fundação da aplicação Maristurari" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const message = error instanceof Error ? error.message : "Erro inesperado";
  return (
    <main className="shell">
      <h1>Não foi possível concluir a solicitação</h1>
      <p>{message}</p>
    </main>
  );
}
