# Governance

## Autonomy and human gates

Agents may implement approved scope and reversible local changes. Human approval is required for commercial rule decisions, administrator identities/grants, new production dependencies, architecture boundary changes, external services, deployment, destructive Git operations, and merge to `main`.

When a new instruction conflicts with an approved rule, identify the existing canonical rule and the new instruction, explain the conflict and its impact, and do not execute the conflicting part. Request a human decision to replace the rule, create an explicit exception, or keep the existing rule. No approved rule may be overwritten silently. Canonical owners prevail over convenience and local comments.

## Dependency and architecture gates

Before adding a production dependency, document the problem, native or existing alternatives, security/maintenance impact, and exact stable version. Architecture changes must update `ARCHITECTURE.md`, affected data semantics, quality invariants, and the checkpoint before implementation is considered complete.

## Git workflow

Work in a coherent feature branch, keep commits as logical checkpoints, and use Conventional Commits such as `feat(foundation): establish application baseline`. Never force push. Never merge into `main` or deploy without explicit authorization. Push only when the configured remote and credentials require no new decision.
