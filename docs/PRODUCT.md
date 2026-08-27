# Product

## Vision and access

Maristurari is a decoration and party-item rental business. Its web application separates an indexable public catalog, self-registered customer accounts, and protected administration.

- **CONFIRMED:** the public area is indexable; `/cliente` requires a server-validated customer session.
- **CONFIRMED:** three initial administrator accounts will have equal permissions; public signup never creates an administrator, and `/admin` requires server-side membership.

## Authentication and account security

- **CONFIRMED:** customers primarily authenticate with email and password and may use the authenticated area before email confirmation. Future sensitive operations may require confirmed email.
- **CONFIRMED:** visitors can browse the public catalog, packages, and future “Monte sua Festa” flow without login; an account becomes required only at future reservation completion.
- **CONFIRMED:** email verification and password recovery use links delivered by email. The provider, sending domain, costs, credentials, retention, logs, and production configuration remain a **PENDING** external technical decision, so delivery is not operational yet.
- **CONFIRMED:** Google and Apple login may be supported by the architecture later but are not implemented now.
- **CONFIRMED:** administrative privilege comes exclusively from `admin_principal`; the three initial administrators have equal privileges and no public admin signup exists.
- **CONFIRMED:** every administrator must use MFA on every new login. The initial factor is TOTP through an authenticator app, without SMS, with single-use backup codes for recovery. Customers may enable the same MFA voluntarily.

## Catalog and rental proposal

- **PROVISIONAL:** products expose availability by date and may use aggregated stock or individually tracked units.
- **PROVISIONAL:** each product defines its rental period in calendar days; the current proposal adds a configurable operational margin by product or category.
- **PROVISIONAL:** if a previous customer's delay prevents the next reservation, offer a customer-approved equivalent substitution or refund the affected item, with full cancellation available when that item is essential.
- **PROVISIONAL:** a package is a base composition; it may be combined with a theme, and the company defines the products in each package/theme combination. Customers may add extras.
- **PROVISIONAL:** “Monte sua Festa” supports composition from individual items.

## Service, logistics, and communication

- **PROVISIONAL:** supported modalities are customer pickup, delivery/collection, and setup/teardown.
- **PROVISIONAL:** Ribeirão Preto has no travel fee; initial service reaches approximately 200 km. Outside the city, logistics currently combines a fixed component and distance based on the real number of trips.
- **PROVISIONAL:** social publishing starts from shared base content with network-specific adjustments.

## Open commercial validation

- **PROVISIONAL:** proportional cancellation, deposit, fines, amounts, payment rules, and other commercial parameters await owner validation.
- **PROVISIONAL:** Mercado Pago remains only the indicated future integration; payment will be the last major functionality after commercial validation.

This is the concise current rule set, not a validation form or decision history.
