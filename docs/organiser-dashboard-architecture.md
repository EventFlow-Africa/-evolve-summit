# Organiser dashboard architecture

## Current state

The `/organiser` route is a visual setup preview only. It is not an authenticated admin application. The domain contracts in `lib/organiser-domain.ts` are type definitions and pure policy helpers; they do not connect to a database or enforce access control.

Do not expose attendee data, accept attendee submissions, process payments, or treat the preview as a private dashboard.

## Required security model

Before enabling private functionality:

1. Add a maintained authentication provider using secure, HTTP-only session cookies. Do not build a client-side password check or store credentials/tokens in local storage.
2. Enforce authorization in server-side route handlers and server actions on every request. Hiding a button in the UI is not authorization.
3. Scope every query and mutation to an event the signed-in user is explicitly a member of.
4. Apply least-privilege roles:
   - **owner**: full event administration and membership management.
   - **admin**: event profile, ticket configuration and registration operations.
   - **finance**: payment records, reconciliation and refunds.
   - **check_in**: minimum attendee identity and check-in state only; no payment details.
5. Record sensitive administrative changes in an append-only audit trail.

### Permission matrix

The provider-neutral policy in `lib/organiser-access.ts` implements this baseline:

| Permission | owner | admin | finance | check_in |
| --- | :---: | :---: | :---: | :---: |
| Manage event profile | Yes | Yes | — | — |
| Manage ticket products | Yes | Yes | — | — |
| Manage registrations | Yes | Yes | — | — |
| View full attendee records | Yes | Yes | — | — |
| View minimum check-in list | Yes | Yes | — | Yes |
| Perform check-in | Yes | Yes | — | Yes |
| View payment records | Yes | Yes | Yes | — |
| Reconcile payments | Yes | Yes | Yes | — |
| Manage organiser memberships | Yes | — | — | — |

The check-in role must receive only the minimum attendee fields required at the check-in desk, even though it can access the check-in list. Finance users must not receive attendee identity fields unless a separately approved workflow requires them.

`hasOrganiserPermission` checks active membership, exact event scope and the role's permission set. Its membership argument must come from a trusted server-side database lookup after authentication; never accept a role or membership object supplied by the browser. The helper is a policy primitive, not a route guard by itself. Every handler must authenticate, load the membership for the requested event, call the policy, and fail closed before reading or mutating protected data.
6. Validate all input on the server, rate-limit authentication and sensitive mutations, and protect state-changing requests against CSRF where applicable.
7. Keep secrets in the hosting provider's encrypted environment settings. Never commit provider keys, database credentials, session secrets or webhook signing secrets.

## Proposed data model

| Entity | Purpose | Important constraints |
| --- | --- | --- |
| Event | Event profile and registration state | Date/venue can remain null until confirmed |
| TicketProduct | Ticket price, capacity and sales window | Store money as integer minor units; never trust browser-submitted price |
| Registration | Attendee/order record | Unique order reference; explicit status lifecycle |
| Payment | Provider transaction and verification | Unique provider reference; verify amount, currency and reference server-side |
| OrganiserMembership | User-to-event role assignment | Every request must check active membership and role |
| AuditRecord | Administrative change history | Never store secrets or full payment credentials |

## Registration and payment lifecycle

The current `POST /api/register/quote` endpoint is a deliberately limited pre-launch boundary: it accepts only a ticket tier and quantity, enforces a small JSON body limit, ignores client-supplied amounts, returns no-store responses and cannot create an order or accept attendee details. It remains closed while registration/pricing flags are false. It is not a payment endpoint.

When registration is approved, the full lifecycle must still follow these steps:

1. Server loads the active ticket product and calculates the amount from trusted configuration.
2. Server creates a unique order reference and a pending registration/payment record.
3. Server initializes checkout with the chosen provider using server-held credentials.
4. Browser redirects to checkout; the return URL is informational only.
5. A signed provider webhook is verified server-side. Also support provider-side transaction verification to reconcile missed webhooks.
6. Verify order reference, amount, currency, provider account and transaction status before marking payment successful.
7. Use idempotency/unique constraints so duplicate webhooks cannot create duplicate confirmations. `lib/registration-idempotency.ts` defines a pure replay/conflict decision and exact-match check for a provider-verified payment snapshot. The persistence layer must still enforce a unique `(event_id, idempotency_key)` constraint and perform lookup/insert atomically.
8. Confirm registration only after verified payment. Record reversals/refunds as explicit state transitions.
9. Send confirmation only after the server has committed the verified state.

## Data protection

- Collect only fields required for the event.
- Publish a clear privacy notice and retention/deletion policy before opening registration.
- Restrict attendee exports and log their use.
- Never expose payment secrets, full card data or private attendee records to the browser unnecessarily.
- Define backup, breach response and data deletion procedures before launch.

## Build sequence

- [x] Create a visual organiser workspace preview.
- [x] Define typed domain contracts and role-policy helpers.
- [x] Add a pre-launch guarded quote endpoint that uses server-owned ticket prices and creates no attendee or order records.
- [x] Define tested idempotency replay/conflict rules and exact payment snapshot matching as provider-neutral domain helpers.
- [x] Add event-scoped least-privilege permission policy helpers.
- [x] Document the security boundary and payment lifecycle.
- [ ] Select and configure an authentication provider.
- [ ] Select and configure a database/persistence layer.
- [ ] Implement server-side session and role enforcement.
- [ ] Implement event and ticket CRUD with audit records.
- [ ] Implement registration, verified payments and webhook idempotency.
- [ ] Implement finance reconciliation and least-privilege check-in.
- [ ] Run security, privacy, mobile and end-to-end payment tests before launch.

## Decisions still required

The organiser must approve the authentication provider, database, authorised admin users, payment provider, attendee fields, retention policy, and final ticket/event details. Until then, registration and payments remain disabled.
