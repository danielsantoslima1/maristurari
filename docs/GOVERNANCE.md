# Governance

## Autonomy and human gates

Agents may implement approved scope and reversible local changes. Human approval is required for commercial rule decisions, administrator identities/grants, new production dependencies, architecture boundary changes, external services, deployment, destructive Git operations, and merge to `main`.

When rules conflict, explicit current human instructions override canonical documents; canonical owners override convenience and local comments. Stop at only the material unresolved decision, record it in `PROJECT_STATUS.md`, and continue independent safe work.

## Dependency and architecture gates

Before adding a production dependency, document the problem, native or existing alternatives, security/maintenance impact, and exact stable version. Architecture changes must update `ARCHITECTURE.md`, affected data semantics, quality invariants, and the checkpoint before implementation is considered complete.

## Git workflow

Work in a coherent feature branch, keep commits as logical checkpoints, and use Conventional Commits such as `feat(foundation): establish application baseline`. Never force push. Never merge into `main` or deploy without explicit authorization. Push only when the configured remote and credentials require no new decision.
