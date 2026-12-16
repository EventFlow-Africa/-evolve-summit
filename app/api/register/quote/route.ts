import { getRegistrationQuote } from "../../../../lib/registration-pricing";

const responseHeaders = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff"
};

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return Response.json(
      { ok: false, error: "content_type_required", message: "Send a JSON request body." },
      { status: 415, headers: responseHeaders }
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return Response.json(
      { ok: false, error: "invalid_body", message: "The request body could not be read." },
      { status: 400, headers: responseHeaders }
    );
  }

  if (new TextEncoder().encode(rawBody).byteLength > 1024) {
    return Response.json(
      { ok: false, error: "body_too_large", message: "The request body is too large." },
      { status: 413, headers: responseHeaders }
    );
  }

  let input: unknown;
  try {
    input = JSON.parse(rawBody);
  } catch {
    return Response.json(
      { ok: false, error: "invalid_json", message: "Send valid JSON." },
      { status: 400, headers: responseHeaders }
    );
  }

  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return Response.json(
      { ok: false, error: "invalid_request", message: "Provide a ticket tier and quantity." },
      { status: 400, headers: responseHeaders }
    );
  }

  const payload = input as Record<string, unknown>;
  const quote = getRegistrationQuote(payload.tierId, payload.quantity);

  if (!quote.ok) {
    const status = quote.reason === "invalid_price" ? 503
      : quote.reason === "registration_closed" || quote.reason === "prices_unconfirmed" || quote.reason === "ticket_unavailable" ? 409
      : 400;

    return Response.json(
      {
        ok: false,
        error: quote.reason,
        message: status === 409
          ? "Registration is not available for this ticket yet."
          : status === 503
            ? "Ticket pricing is temporarily unavailable."
            : "Check the selected ticket tier and quantity."
      },
      { status, headers: responseHeaders }
    );
  }

  return Response.json({ ok: true, quote }, { status: 200, headers: responseHeaders });
}
