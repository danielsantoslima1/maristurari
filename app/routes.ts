import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  layout("routes/public-layout.tsx", [
    index("routes/home.tsx"),
    route("entrar", "routes/login.tsx"),
    route("entrar/segundo-fator", "routes/two-factor-challenge.tsx"),
    route("cadastro", "routes/signup.tsx"),
  ]),
  route("cliente", "routes/client-layout.tsx", [
    index("routes/client-home.tsx"),
    route("conta", "routes/client-account.tsx"),
    route("seguranca", "routes/client-security.tsx"),
  ]),
  route("admin", "routes/admin-layout.tsx", [index("routes/admin-home.tsx")]),
  route("sair", "routes/logout.ts"),
  route("api/auth/*", "routes/auth-api.ts"),
] satisfies RouteConfig;
