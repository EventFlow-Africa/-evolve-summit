# Registration quote API contract

## Endpoint

`POST /api/register/quote`

This endpoint calculates a ticket quote from the server-owned event configuration. It does not create an order, reserve inventory, collect attendee details, or initiate a payment.

## Request

Content type: `application/json`

```json
{
  "tierId": "creator",
  "quantity": 1
}
```

- `tierId` must match a configured ticket tier.
- `quantity` must be a positive integer within the pricing service's configured limit (currently 1–5).
- The request body is streamed and capped at 1,024 bytes.
- Browser-supplied amount, currency, payment status, discount, organiser role, and ticket availability fields are ignored.

## Successful response

A successful response is possible only after registration is open, ticket prices are approved, the requested ticket is available, and its server-side price is valid.

```json
{
  "ok": true,
  "quote": {
    "tierId": "creator",
    "quantity": 1,
    "currency": "NGN",
    "unitAmountMinor": 1500000,
    "totalAmountMinor": 1500000
  }
}
```

Amounts are integer minor units (kobo). The API never accepts a client-calculated total as authoritative.

## Error responses

| HTTP status | Error | Meaning |
| --- | --- | --- |
| 400 | `invalid_json` / `invalid_request` / `invalid_tier` / `invalid_quantity` | Request is malformed or the tier/quantity is invalid. |
| 409 | `registration_closed` / `prices_unconfirmed` / `ticket_unavailable` | Registration or the requested ticket is not currently available. |
| 413 | `body_too_large` | Request body exceeds 1,024 bytes. |
| 415 | `content_type_required` | Request must use JSON. |
| 503 | `invalid_price` | Trusted server pricing configuration is invalid. |

All responses include `Cache-Control: no-store, max-age=0` and `X-Content-Type-Options: nosniff`.

## Launch requirements still outstanding

Before this endpoint is used as part of live checkout, the organiser must approve ticket prices and registration availability. A production order flow additionally needs persistent order records, idempotency, distributed rate limiting, inventory rules, payment-provider initialization and server-side verification, webhook signature verification, and confirmation delivery. None of those operations are implemented by this quote endpoint.
