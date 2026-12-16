import { buildQuoteResponse } from "../../../../lib/registration-quote-response";

const responseHeaders = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff"
};
const MAX_BODY_BYTES = 1024;

function errorResponse(status: number, error: string, message: string) {
  return Response.json(
    { ok: false, error, message },
    { status, headers: responseHeaders }
  );
}

async function readBoundedBody(request: Request): Promise<
  { ok: true; body: string } | { ok: false; tooLarge: boolean }
> {
  if (!request.body) return { ok: true, body: "" };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;

      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, tooLarge: true };
      }

      chunks.push(value);
    }
  } catch {
    return { ok: false, tooLarge: false };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, body: new TextDecoder().decode(bytes) };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return errorResponse(415, "content_type_required", "Send a JSON request body.");
  }

  const body = await readBoundedBody(request);
  if (!body.ok) {
    return body.tooLarge
      ? errorResponse(413, "body_too_large", "The request body is too large.")
      : errorResponse(400, "invalid_body", "The request body could not be read.");
  }

  let input: unknown;
  try {
    input = JSON.parse(body.body);
  } catch {
    return errorResponse(400, "invalid_json", "Send valid JSON.");
  }

  return buildQuoteResponse(input);
}
