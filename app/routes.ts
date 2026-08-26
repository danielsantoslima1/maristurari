import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  layout("routes/public-layout.tsx", [index("routes/home.tsx")]),
  route("cliente", "routes/client-layout.tsx", [index("routes/client-home.tsx")]),
  route("admin", "routes/admin-layout.tsx", [index("routes/admin-home.tsx")]),
  route("api/auth/*", "routes/auth-api.ts"),
] satisfies RouteConfig;
