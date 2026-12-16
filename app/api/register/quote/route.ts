import { eventConfig } from "../../../../lib/event-config";
import {
  getRegistrationQuote,
  type RegistrationPricingConfig
} from "../../../../lib/registration-pricing";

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
 * Shared response builder keeps the pricing boundary testable with an approved
 * fixture without changing the production route's trusted configuration.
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

  // Return only the server-calculated quote. Unknown browser fields are discarded.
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

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return errorResponse(415, "content_type_required", "Send a JSON request body.");
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return errorResponse(400, "invalid_body", "The request body could not be read.");
  }

  if (new TextEncoder().encode(rawBody).byteLength > 1024) {
    return errorResponse(413, "body_too_large", "The request body is too large.");
  }

  let input: unknown;
  try {
    input = JSON.parse(rawBody);
  } catch {
    return errorResponse(400, "invalid_json", "Send valid JSON.");
  }

  return buildQuoteResponse(input);
}
