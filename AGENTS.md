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
