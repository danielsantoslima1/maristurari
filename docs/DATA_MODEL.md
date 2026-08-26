# Data Model

## Identity foundation

Better Auth owns four foundation entities using stable text IDs:

- `user`: human account identity; email is unique.
- `session`: expiring server-controlled session belonging to one user; token is unique.
- `account`: authentication credential/provider record belonging to one user; issuer/account identity is unique.
- `verification`: short-lived verification material identified by purpose.

Deleting a user cascades to owned sessions, accounts, and administrator membership. Credential and session fields are never client authority.

## Administration

`admin_principal` is an explicit one-to-one membership keyed by a stable Better Auth user ID. Active membership requires `revoked_at IS NULL`; revocation cannot predate granting. There is deliberately no public creation path. Three equal memberships are expected only after human-confirmed user IDs exist.

`schema_migration` records each ordered migration filename once. It is infrastructure state, not a commercial entity.

No Product, Reservation, Payment, Fine, Deposit, Social, or Travel entity is defined. Their semantics, ownership, relations, and constraints remain pending product decisions.
