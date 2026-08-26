import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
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

export type SafeErrorPresentation = Readonly<{ title: string; message: string }>;

export function getSafeErrorPresentation(error: unknown): SafeErrorPresentation {
  if (isRouteErrorResponse(error)) {
    if (error.status === 401) return { title: "Autenticação necessária", message: "Entre na sua conta para continuar." };
    if (error.status === 403) return { title: "Acesso não autorizado", message: "Sua conta não tem acesso a esta área." };
    if (error.status === 404) return { title: "Página não encontrada", message: "Verifique o endereço e tente novamente." };
  }
  return {
    title: "Não foi possível concluir a solicitação",
    message: "Tente novamente mais tarde.",
  };
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const presentation = getSafeErrorPresentation(error);
  return (
    <main className="shell">
      <h1>{presentation.title}</h1>
      <p>{presentation.message}</p>
    </main>
  );
}
