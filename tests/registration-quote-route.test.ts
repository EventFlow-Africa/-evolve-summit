import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/register/quote/route";
import { buildQuoteResponse } from "../lib/registration-quote-response";
import type { RegistrationPricingConfig } from "../lib/registration-pricing";

function jsonRequest(body: string, contentType = "application/json") {
  return new Request("https://example.test/api/register/quote", {
    method: "POST",
    headers: { "content-type": contentType },
    body
  });
}

const approvedConfig: RegistrationPricingConfig = {
  registrationOpen: true,
  ticketPricesConfirmed: true,
  tickets: [{ id: "creator", price: 15000, available: true }]
};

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
  const response = await POST(jsonRequest(JSON.stringify({
    tierId: "creator", quantity: 1, padding: "x".repeat(1100)
  })));
  assert.equal(response.status, 413);
  assert.equal((await response.json()).error, "body_too_large");
});

test("production route keeps registration closed and never trusts a supplied amount", async () => {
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
  const response = await buildQuoteResponse({ tierId: "premium-vip", quantity: 1 }, approvedConfig);
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, "invalid_tier");
});

test("approved quote uses server pricing and discards untrusted client fields", async () => {
  const response = await buildQuoteResponse({
    tierId: "creator",
    quantity: 2,
    amount: 1,
    currency: "USD",
    paymentStatus: "successful",
    organiserRole: "owner"
  }, approvedConfig);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true,
    quote: {
      tierId: "creator",
      quantity: 2,
      currency: "NGN",
      unitAmountMinor: 1500000,
      totalAmountMinor: 3000000
    }
  });
  assert.equal(response.headers.get("cache-control"), "no-store, max-age=0");
});

test("quote endpoint fails closed when trusted server pricing is invalid", async () => {
  const invalidConfig: RegistrationPricingConfig = {
    ...approvedConfig,
    tickets: [{ id: "creator", price: Number.MAX_SAFE_INTEGER, available: true }]
  };
  const response = await buildQuoteResponse({ tierId: "creator", quantity: 1 }, invalidConfig);
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, "invalid_price");
});
