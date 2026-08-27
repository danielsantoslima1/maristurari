# Agent Guide

This repository is governed by the canonical documents linked from `README.md`.

- Product rules: `docs/PRODUCT.md`
- Architecture and dependencies: `docs/ARCHITECTURE.md`
- Data semantics: `docs/DATA_MODEL.md`
- Quality gates: `docs/QUALITY.md`
- Workflow and human gates: `docs/GOVERNANCE.md`
- Current checkpoint only: `docs/PROJECT_STATUS.md`

Essential commands: `npm ci`, `npm run dev`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `npm run migrate`.

Do not merge to `main`, deploy, add a production dependency, or cross a documented human gate without explicit authorization. Keep secrets server-only and preserve public/client/admin server boundaries.

Write code primarily for human readers and maintainers: use clear names, explicit flows, and small functions with understandable responsibilities. Avoid clever or overly generic abstractions made only to reduce lines or aid AI interpretation. Use nearby comments or JSDoc only for non-obvious purpose, business rules, invariants, security boundaries, assumptions, and maintenance-sensitive decisions; keep them current and never narrate self-evident lines or turn files into tutorials.
