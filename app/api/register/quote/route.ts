import { buildQuoteResponse } from "../../../../lib/registration-quote-response";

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

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\\/json(?:\\s*;|$)/i.test(contentType)) {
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
