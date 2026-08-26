# Maristurari

Technical foundation for a modular full-stack web application. This package establishes routing, authentication, authorization, PostgreSQL access, migrations, quality checks, and deployment portability; it intentionally contains no commercial booking or payment flows.

## Setup

Requires Node.js 24.20.x LTS and PostgreSQL.

1. Run `npm ci`.
2. Copy `.env.example` to `.env` and replace every fictitious value locally.
3. Create the configured PostgreSQL database.
4. Run `npm run migrate`.
5. Run `npm run dev`.

The initial three administrators must first have normal Better Auth users, then be granted explicitly with reviewed SQL inserting their stable user IDs into `admin_principal`. There is no public administrator-creation endpoint.

## Commands

- `npm run dev`: development server
- `npm run typecheck`: route type generation and TypeScript checks
- `npm run lint`: static lint
- `npm test`: foundation tests
- `npm run build`: production build
- `npm start`: serve the production build
- `npm run migrate`: apply pending SQL migrations deterministically

## Canonical documentation

- [Project status](docs/PROJECT_STATUS.md)
- [Product](docs/PRODUCT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Data model](docs/DATA_MODEL.md)
- [Quality](docs/QUALITY.md)
- [Governance](docs/GOVERNANCE.md)
