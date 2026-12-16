import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/register/quote/route";

function jsonRequest(body: string, contentType = "application/json") {
  return new Request("https://example.test/api/register/quote", {
    method: "POST",
    headers: { "content-type": contentType },
    body
  });
}

test("quote endpoint refuses non-JSON requests", async () => {
  const response = await POST(jsonRequest("tier=creator", "application/x-www-form-urlencoded"));
  assert.equal(response.status, 415);
  assert.equal(response.headers.get("cache-control"), "no-store, max-age=0");
});

test("quote endpoint rejects malformed and non-object JSON", async () => {
  const malformed = await POST(jsonRequest("{"));
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).error, "invalid_json");

  const array = await POST(jsonRequest("[]"));
  assert.equal(array.status, 400);
  assert.equal((await array.json()).error, "invalid_request");
});

test("quote endpoint enforces a small request-body limit", async () => {
  const response = await POST(jsonRequest(JSON.stringify({ tierId: "creator", quantity: 1, padding: "x".repeat(1100) })));
  assert.equal(response.status, 413);
  assert.equal((await response.json()).error, "body_too_large");
});

test("quote endpoint keeps registration closed and never trusts a supplied amount", async () => {
  const response = await POST(jsonRequest(JSON.stringify({
    tierId: "creator",
    quantity: 1,
    amount: 1,
    currency: "USD",
    paymentStatus: "successful"
  })));
  assert.equal(response.status, 409);
  assert.equal((await response.json()).error, "registration_closed");
  assert.equal(response.headers.get("cache-control"), "no-store, max-age=0");
});

test("quote endpoint rejects unknown ticket tiers", async () => {
  const response = await POST(jsonRequest(JSON.stringify({ tierId: "premium-vip", quantity: 1 })));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, "invalid_tier");
});
