# Organiser launch checklist

The public site and registration preview must remain in preview mode until the organiser has approved the items below.

## Event details
- [ ] Confirm the exact event date and venue.
- [ ] Confirm doors-open time, programme start/end and session timings.
- [ ] Approve the final event description and audience positioning.
- [ ] Confirm the official contact email, WhatsApp number and social accounts.
- [ ] Approve speaker names, biographies, photographs and session titles.

## Ticketing
- [ ] Approve each ticket tier, price, inclusions and capacity.
- [ ] Confirm early-bird start/end dates and regular pricing.
- [ ] Confirm ticket transfer, cancellation and refund terms.
- [ ] Confirm whether ticket availability should be capped or sold in phases.

## Registration and payment
- [ ] Approve required attendee fields and privacy notice.
- [ ] Select the payment provider and create credentials in the hosting environment.
- [ ] Configure server-side payment initialization and verified payment webhooks.
- [ ] Verify payment amount and ticket selection on the server; never trust browser-submitted totals.
- [ ] Create unique order references and idempotent payment verification.
- [ ] Define failed, abandoned, pending and successful payment states.
- [ ] Approve confirmation email content and ticket delivery format.
- [ ] Test successful, failed, duplicate and delayed webhook scenarios before launch.

## Operational readiness
- [ ] Confirm who can access the organiser dashboard and how access is protected.
- [ ] Confirm data retention, export and deletion procedures.
- [ ] Test the complete journey on mobile and desktop.
- [ ] Obtain organiser approval before enabling public registration or deployment.

## Current implementation safeguards
- Event facts and draft ticket tiers are centralised in `lib/event-config.ts`.
- `registrationOpen`, `paymentsEnabled` and the registration feature flags are currently false.
- Attendee fields are disabled and no attendee data is submitted or stored.
- No payment provider credentials or live checkout endpoints are present.
- The displayed prices are provisional and must be approved before launch.
