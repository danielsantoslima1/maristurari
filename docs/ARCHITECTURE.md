# Architecture

## Stack and boundaries

The application is a TypeScript modular full-stack monolith using React 19.2.8 and React Router 8.3.0 in Framework Mode, with SSR on Node.js 24.20.x LTS. Plain CSS is the presentation baseline. Public, client, admin, auth, database, and configuration concerns are separate modules.

Route loaders are server authority boundaries. `/cliente` validates a Better Auth session. `/admin` additionally queries active membership in `admin_principal`; UI visibility is never authorization.

## Authentication and authorization

Better Auth 1.7.1 owns password hashing, credentials, TOTP, backup codes, cookies, and server sessions through `/api/auth/*`; no parallel session exists. Email/password signup uses `autoSignIn: false` and does not require verified email. The browser supplies cookies, never trusted roles. Administrator membership is not an accepted signup field and has no public mutation endpoint.

Administrative authorization requires a valid completed Better Auth session, active `admin_principal` membership, and enabled TOTP. Enrollment uses the official two-factor plugin with verification required and no trusted-device bypass. Enabling MFA ends existing sessions so the next login must complete its second factor; disabling MFA immediately makes the account ineligible for `/admin` without changing membership.

Post-auth redirects accept only approved internal `/cliente` and `/admin` paths, otherwise falling back to `/cliente`. Better Auth origin and CSRF protections remain enabled, with the configured application origin explicitly trusted.

## Persistence

PostgreSQL is accessed through `pg` 8.23.0 with a bounded pool and explicit parameterized SQL. Ordered SQL files are recorded in `schema_migration`, serialized with a PostgreSQL advisory lock, and applied transactionally. No ORM or commercial schema exists.

## Integrations and deployment

Email delivery is a pending server-only boundary: verification and recovery are confirmed product flows, but no sender implementation or user-facing action exists until the provider gate. Docker is the portable deployment boundary; production will use managed PostgreSQL. No deployment automation is included. Mercado Pago remains a future architecture indication, not an implemented integration.

## Environment and secrets

`DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` are required server-only values and fail once when the server runtime loads, before requests are accepted. `PORT` is optional server-only and defaults to 3000. Only `PUBLIC_APP_NAME` is classified client-safe. Production build does not require runtime secrets. Server modules never export secrets to route data or browser code. `.env` variants, key material, and secret directories are ignored.

## Dependency rationale

Production dependencies are limited to the approved stack: React/React DOM, React Router runtime/server packages, Better Auth for security-critical authentication, and `pg` for explicit PostgreSQL access. Native platform APIs cover validation and HTTP needs. TypeScript 6.0.3 is pinned because the current stable `typescript-eslint` peer range excludes TypeScript 7.
