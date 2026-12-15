import test from "node:test";
import assert from "node:assert/strict";
import type { PaymentRecord, PaymentStatus, RegistrationStatus } from "../lib/organiser-domain";
import {
  canConfirmRegistration,
  canTransitionPayment,
  canTransitionRegistration,
  isValidMoneyAmount,
  isValidOrderAmount
} from "../lib/organiser-domain";

function payment(overrides: Partial<PaymentRecord> = {}): PaymentRecord {
  return {
    id: "payment_1",
    registrationId: "registration_1",
    provider: "paystack",
    providerReference: "provider_ref_1",
    status: "successful",
    amountMinor: 1500000,
    currency: "NGN",
    verifiedAt: "2026-12-15T12:00:00.000Z",
    createdAt: "2026-12-15T11:00:00.000Z",
    updatedAt: "2026-12-15T12:00:00.000Z",
    ...overrides
  };
}

test("registration confirmation requires a successful, verified payment", () => {
  assert.equal(canConfirmRegistration(payment()), true);
  assert.equal(canConfirmRegistration(payment({ status: "pending" })), false);
  assert.equal(canConfirmRegistration(payment({ status: "failed" })), false);
  assert.equal(canConfirmRegistration(payment({ status: "reversed" })), false);
  assert.equal(canConfirmRegistration(payment({ verifiedAt: null })), false);
});

test("registration lifecycle allows only explicitly defined forward transitions", () => {
  const allowed: Array<[RegistrationStatus, RegistrationStatus]> = [
    ["draft", "pending_payment"],
    ["draft", "cancelled"],
    ["pending_payment", "confirmed"],
    ["pending_payment", "cancelled"],
    ["confirmed", "refunded"]
  ];
  const rejected: Array<[RegistrationStatus, RegistrationStatus]> = [
    ["draft", "confirmed"],
    ["draft", "refunded"],
    ["pending_payment", "refunded"],
    ["confirmed", "cancelled"],
    ["cancelled", "pending_payment"],
    ["refunded", "confirmed"]
  ];

  for (const [current, next] of allowed) {
    assert.equal(canTransitionRegistration(current, next), true, `${current} -> ${next}`);
  }
  for (const [current, next] of rejected) {
    assert.equal(canTransitionRegistration(current, next), false, `${current} -> ${next}`);
  }
});

test("payment lifecycle rejects unlisted and terminal-state transitions", () => {
  const allowed: Array<[PaymentStatus, PaymentStatus]> = [
    ["created", "pending"],
    ["created", "failed"],
    ["pending", "successful"],
    ["pending", "failed"],
    ["pending", "reversed"],
    ["successful", "reversed"],
    ["successful", "refunded"],
    ["failed", "pending"],
    ["reversed", "refunded"]
  ];
  const rejected: Array<[PaymentStatus, PaymentStatus]> = [
    ["created", "successful"],
    ["created", "refunded"],
    ["pending", "refunded"],
    ["failed", "successful"],
    ["refunded", "pending"],
    ["refunded", "successful"]
  ];

  for (const [current, next] of allowed) {
    assert.equal(canTransitionPayment(current, next), true, `${current} -> ${next}`);
  }
  for (const [current, next] of rejected) {
    assert.equal(canTransitionPayment(current, next), false, `${current} -> ${next}`);
  }
});

test("money validation accepts only non-negative safe integer minor units", () => {
  for (const amount of [0, 1, 1500000, Number.MAX_SAFE_INTEGER]) {
    assert.equal(isValidMoneyAmount(amount), true, String(amount));
  }
  for (const amount of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(isValidMoneyAmount(amount), false, String(amount));
  }
});

test("order amount must match server-calculated unit price multiplied by quantity", () => {
  assert.equal(isValidOrderAmount(1500000, 2, 3000000), true);
  assert.equal(isValidOrderAmount(0, 1, 0), true);
  assert.equal(isValidOrderAmount(1500000, 2, 2999999), false);
  assert.equal(isValidOrderAmount(1500000, 0, 0), false);
  assert.equal(isValidOrderAmount(1500000, -1, -1500000), false);
  assert.equal(isValidOrderAmount(1500000, 1.5, 2250000), false);
  assert.equal(isValidOrderAmount(-1, 1, -1), false);
  assert.equal(isValidOrderAmount(1500000, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER), false);
  assert.equal(isValidOrderAmount(Number.MAX_SAFE_INTEGER, 2, Number.MAX_SAFE_INTEGER), false);
});
