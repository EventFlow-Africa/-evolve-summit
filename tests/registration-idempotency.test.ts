import test from "node:test";
import assert from "node:assert/strict";
import {
  evaluateIdempotency,
  isValidIdempotencyKey,
  isValidRequestHash,
  matchesVerifiedPayment,
  type PaymentExpectation,
  type VerifiedPaymentSnapshot
} from "../lib/registration-idempotency";

const hashA = "a".repeat(64);
const hashB = "b".repeat(64);

const expected: PaymentExpectation = {
  provider: "paystack",
  providerReference: "pay_ref_123",
  orderReference: "EVOLVE-ORDER-123",
  amountMinor: 1500000,
  currency: "NGN"
};

const verified: VerifiedPaymentSnapshot = {
  ...expected,
  verified: true,
  status: "successful"
};

test("idempotency keys must be opaque, bounded and safe for storage", () => {
  assert.equal(isValidIdempotencyKey("client-key-123456"), true);
  assert.equal(isValidIdempotencyKey("short"), false);
  assert.equal(isValidIdempotencyKey("x".repeat(129)), false);
  assert.equal(isValidIdempotencyKey("key with spaces 123"), false);
  assert.equal(isValidIdempotencyKey(null), false);
});

test("request hashes must be lowercase SHA-256 hex digests", () => {
  assert.equal(isValidRequestHash(hashA), true);
  assert.equal(isValidRequestHash("A".repeat(64)), false);
  assert.equal(isValidRequestHash("f".repeat(63)), false);
  assert.equal(isValidRequestHash(123), false);
});

test("first idempotent request may proceed when its key is unused", () => {
  assert.deepEqual(evaluateIdempotency(null, hashA), { kind: "new" });
});

test("same idempotency key and payload replays the original response", () => {
  const original = { orderReference: "EVOLVE-ORDER-123", status: "pending" };
  assert.deepEqual(
    evaluateIdempotency({ requestHash: hashA, responseBody: original }, hashA),
    { kind: "replay", responseBody: original }
  );
});

test("same idempotency key with a different payload is a conflict", () => {
  assert.deepEqual(
    evaluateIdempotency({ requestHash: hashA, responseBody: {} }, hashB),
    { kind: "conflict" }
  );
});

test("invalid hashes fail closed", () => {
  assert.deepEqual(evaluateIdempotency(null, "not-a-hash"), { kind: "conflict" });
  assert.deepEqual(
    evaluateIdempotency({ requestHash: "bad", responseBody: {} }, hashA),
    { kind: "conflict" }
  );
});

test("verified payment must exactly match provider, order, reference, amount and currency", () => {
  assert.equal(matchesVerifiedPayment(expected, verified), true);
  assert.equal(matchesVerifiedPayment(expected, { ...verified, amountMinor: 1499999 }), false);
  assert.equal(matchesVerifiedPayment(expected, { ...verified, currency: "USD" as unknown as "NGN" }), false);
  assert.equal(matchesVerifiedPayment(expected, { ...verified, orderReference: "OTHER" }), false);
  assert.equal(matchesVerifiedPayment(expected, { ...verified, providerReference: "OTHER" }), false);
  assert.equal(matchesVerifiedPayment(expected, { ...verified, provider: "flutterwave" }), false);
  assert.equal(matchesVerifiedPayment(expected, { ...verified, status: "successful", verified: true, amountMinor: Number.MAX_SAFE_INTEGER }), false);
});
