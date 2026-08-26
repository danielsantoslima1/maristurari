# Architecture

## Stack and boundaries

The application is a TypeScript modular full-stack monolith using React 19.2.8 and React Router 8.3.0 in Framework Mode, with SSR on Node.js 24.20.x LTS. Plain CSS is the presentation baseline. Public, client, admin, auth, database, and configuration concerns are separate modules.

Route loaders are server authority boundaries. `/cliente` validates a Better Auth session. `/admin` additionally queries active membership in `admin_principal`; UI visibility is never authorization.

## Authentication and authorization

Better Auth 1.7.1 owns credentials and server sessions through `/api/auth/*`. The browser supplies session cookies, never trusted roles. Administrator membership is not an accepted signup field and has no public mutation endpoint. A separate membership table preserves a future path to richer authorization and MFA without committing to either now.

## Persistence

PostgreSQL is accessed through `pg` 8.23.0 with a bounded pool and explicit parameterized SQL. Ordered SQL files are recorded in `schema_migration`, serialized with a PostgreSQL advisory lock, and applied transactionally. No ORM or commercial schema exists.

## Integrations and deployment

There are no external product integrations in FOUNDATION. Docker is the portable deployment boundary; production will use managed PostgreSQL. No deployment automation is included. Mercado Pago remains a future architecture indication, not an implemented integration.

## Environment and secrets

`DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` are required server-only values and fail once when the server runtime loads, before requests are accepted. `PORT` is optional server-only and defaults to 3000. Only `PUBLIC_APP_NAME` is classified client-safe. Production build does not require runtime secrets. Server modules never export secrets to route data or browser code. `.env` variants, key material, and secret directories are ignored.

## Dependency rationale

Production dependencies are limited to the approved stack: React/React DOM, React Router runtime/server packages, Better Auth for security-critical authentication, and `pg` for explicit PostgreSQL access. Native platform APIs cover validation and HTTP needs. TypeScript 6.0.3 is pinned because the current stable `typescript-eslint` peer range excludes TypeScript 7.
