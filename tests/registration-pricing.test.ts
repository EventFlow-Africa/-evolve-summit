import test from "node:test";
import assert from "node:assert/strict";
import { getRegistrationQuote, type RegistrationPricingConfig } from "../lib/registration-pricing";

const readyConfig: RegistrationPricingConfig = {
  registrationOpen: true,
  ticketPricesConfirmed: true,
  tickets: [
    { id: "explorer", price: 7000, available: true },
    { id: "creator", price: 15000, available: true },
    { id: "executive", price: 55000, available: false }
  ]
};

test("registration quote calculates NGN minor units from trusted ticket configuration", () => {
  assert.deepEqual(getRegistrationQuote("creator", 2, readyConfig), {
    ok: true,
    tierId: "creator",
    quantity: 2,
    currency: "NGN",
    unitAmountMinor: 1500000,
    totalAmountMinor: 3000000
  });
});

test("registration quote rejects unknown tiers and invalid quantities", () => {
  assert.deepEqual(getRegistrationQuote("vip", 1, readyConfig), { ok: false, reason: "invalid_tier" });
  for (const quantity of [0, -1, 1.5, 6, "2", null, Number.MAX_SAFE_INTEGER]) {
    assert.deepEqual(getRegistrationQuote("creator", quantity, readyConfig), {
      ok: false,
      reason: "invalid_quantity"
    });
  }
});

test("registration quote remains blocked until registration and prices are approved", () => {
  assert.deepEqual(getRegistrationQuote("explorer", 1), {
    ok: false,
    reason: "registration_closed"
  });
  assert.deepEqual(getRegistrationQuote("explorer", 1, {
    ...readyConfig,
    ticketPricesConfirmed: false
  }), { ok: false, reason: "prices_unconfirmed" });
});

test("registration quote rejects unavailable tickets and unsafe configured prices", () => {
  assert.deepEqual(getRegistrationQuote("executive", 1, readyConfig), {
    ok: false,
    reason: "ticket_unavailable"
  });
  assert.deepEqual(getRegistrationQuote("explorer", 1, {
    ...readyConfig,
    tickets: [{ id: "explorer", price: Number.MAX_SAFE_INTEGER, available: true }]
  }), { ok: false, reason: "invalid_price" });
});
