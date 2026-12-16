# EVOLVE Business Summit 2027

A premium, responsive landing page for the inaugural EVOLVE Business Summit, organised by Blue Horizon Organization.

## Stack
- Next.js 15
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion and Lucide React

## Local development
```bash
npm install
npm run dev
```

## Verification
```bash
npm run lint
npm test
npm run build
```

GitHub Actions runs the type check, domain/access policy tests and production build on pushes to `main` and pull requests. Tests cover organiser permissions, event scoping, registration/payment transitions, verified-payment confirmation, order amount validation, public launch-readiness safeguards, attendee input validation and trusted registration quote calculations.

## Current site sections
- Summit introduction and theme: Building Beyond Survival
- Event experience and masterclasses
- Speaker announcement placeholder
- Ticket tiers and pricing, sourced from central event configuration
- Three-stage registration preview (ticket selection, attendee details and payment status)
- Guarded `POST /api/register/quote` endpoint for server-priced ticket quotes; rejects malformed/oversized requests and remains closed until launch approval
- Organiser workspace setup preview at `/organiser` (no private data or active controls)
- Organiser launch checklist and activation safeguards
- Partnerships and volunteering
- FAQs and registration launch notice

## Event information
The summit is planned for March 2027 in Nigeria. Exact date, venue, confirmed speakers, official contact details, social accounts and registration checkout are pending confirmation by the organisers. Do not publish invented event details.

Ticket prices currently displayed are the supplied draft tiers. Payment is not enabled. The registration journey is a preview only. Attendee fields are disabled, no personal data is submitted or stored, and payment is not connected. Event facts, ticket tiers and feature flags are centralised in `lib/event-config.ts`. Keep registration and payments disabled until the organiser approves the launch requirements in `docs/organiser-launch-checklist.md`.

## Deployment
Import this repository into Vercel and use the default Next.js build settings. No deployment has been made from this repository yet.


## Organiser workspace preview

Visit `/organiser` to review the proposed organiser workspace structure: event readiness, event settings, draft ticket setup, attendee-management status and payment operations. This is a non-sensitive setup preview, not an authenticated admin dashboard. Do not add attendee records, credentials or private operational data until server-side authentication, authorization and persistence are implemented and tested.


## Organiser backend foundation

- `lib/organiser-domain.ts` defines typed event, ticket, registration, payment, membership and audit contracts, plus small role-policy helpers.
- `docs/organiser-dashboard-architecture.md` documents the required authentication, authorization, payment verification, audit and privacy controls.
- `lib/organiser-access.ts` defines event-scoped, least-privilege permission checks for trusted server-loaded memberships.
- These contracts are not a backend. No database, authentication provider, attendee collection or payment processing has been connected.


## Public launch-readiness endpoint

`GET /api/organiser/readiness` returns a deliberately limited, public-safe pre-launch status summary and a list of outstanding setup blockers. It contains no attendee records, organiser accounts, credentials or payment data. It is informational only and does not grant access to organiser controls.

The organiser domain module also defines explicit registration/payment state transitions and integer-minor-unit order amount validation. `lib/registration-validation.ts` provides provider-neutral validation for untrusted attendee payloads, with normalisation, field limits and bounded ticket quantity; it deliberately ignores client-supplied prices and privilege fields. `lib/registration-pricing.ts` calculates quotes from trusted event configuration only, converts NGN to kobo, and refuses quotes while registration/prices are unapproved or a tier is unavailable. `POST /api/register/quote` accepts only a small JSON tier/quantity request, ignores client-supplied amounts, applies no-store headers and returns a closed response until launch approval. It does not create orders or collect attendee data. Tests verify these boundaries. Readiness tests verify that the public status remains pre-launch, reports unresolved dependencies and excludes private operational data. These are domain helpers and tests, not a substitute for server-side provider verification, database constraints, rate limiting or authorization.


The quote endpoint's request/response schema, error codes, security headers and remaining production requirements are documented in `docs/registration-api-contract.md`. `lib/registration-idempotency.ts` adds pure decision helpers for safe request replay and exact matching of a provider-verified payment snapshot; it does not provide persistence, locks, webhook verification or checkout.
