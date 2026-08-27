# Quality

## Definition of Done

A change is done when the approved scope is implemented, canonical owners agree, dependencies are justified, no secrets are tracked, and a fresh `npm ci`, typecheck, lint, tests, and production build pass. Database changes require reviewed, forward-only SQL migrations.

## Hard Invariants

- Admin authorization is enforced on the server and fails closed.
- Browser input and hidden UI never grant authority.
- Ordinary signup cannot create an administrator.
- Secrets never enter the client bundle or repository.
- Error responses never expose arbitrary internal messages, stack traces, SQL, provider details, or file paths.
- External post-auth redirects are rejected; only approved internal client/admin paths are accepted.
- Admin access requires an active server-side membership and enabled MFA on a fully established Better Auth session.
- MFA login does not establish an authenticated session before the second factor, and backup codes are single-use.
- Unverified email does not block ordinary client access; explicit verified-email guards fail closed.
- Logout revokes the server session, and private loaders resolve authority before rendering data.
- Migration order and application are deterministic.
- FOUNDATION contains no invented commercial schema or payment behavior.

## Risk-based testing and Golden Paths

Test security and irreversible boundaries most deeply. Foundation golden paths are: anonymous public route; unauthenticated client rejection; non-admin rejection; active administrator admission; invalid environment rejection; deterministic production compilation. Database integration tests become mandatory when a disposable PostgreSQL service is introduced.

## Regression policy

Every escaped bug must become a named invariant or a targeted regression test (Bug-to-Invariant). Changes to auth, route loaders, environment parsing, migrations, root layout, or shared CSS are shared regression surfaces and require all checks.

## Presentation Integrity

Even placeholder UI must remain semantically structured, readable across common viewport widths, keyboard navigable, and free of misleading controls. Final visual fidelity is outside this phase.

## Accessibility and performance

Use semantic HTML, visible focus behavior, labeled navigation, sufficient contrast, and correct document language from the start. Performance work must follow measured evidence; current safeguards are minimal dependencies, framework code splitting, SSR, and no speculative optimization.
