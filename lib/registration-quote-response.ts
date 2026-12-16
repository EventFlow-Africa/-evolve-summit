import { eventConfig } from "./event-config";
import {
  getRegistrationQuote,
  type RegistrationPricingConfig
} from "./registration-pricing";

const responseHeaders = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff"
};

function errorResponse(status: number, error: string, message: string) {
  return Response.json(
    { ok: false, error, message },
    { status, headers: responseHeaders }
  );
}

/**
 * Builds a public quote response from trusted server-side ticket configuration.
 * Browser-supplied amounts, roles, currencies and payment states are ignored.
 */
export function buildQuoteResponse(
  input: unknown,
  config: RegistrationPricingConfig = eventConfig
): Response {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return errorResponse(400, "invalid_request", "Provide a ticket tier and quantity.");
  }

  const payload = input as Record<string, unknown>;
  const quote = getRegistrationQuote(payload.tierId, payload.quantity, config);

  if (!quote.ok) {
    const status = quote.reason === "invalid_price" ? 503
      : quote.reason === "registration_closed" || quote.reason === "prices_unconfirmed" || quote.reason === "ticket_unavailable" ? 409
      : 400;

    return errorResponse(
      status,
      quote.reason,
      status === 409
        ? "Registration is not available for this ticket yet."
        : status === 503
          ? "Ticket pricing is temporarily unavailable."
          : "Check the selected ticket tier and quantity."
    );
  }

  return Response.json({
    ok: true,
    quote: {
      tierId: quote.tierId,
      quantity: quote.quantity,
      currency: quote.currency,
      unitAmountMinor: quote.unitAmountMinor,
      totalAmountMinor: quote.totalAmountMinor
    }
  }, { status: 200, headers: responseHeaders });
}
