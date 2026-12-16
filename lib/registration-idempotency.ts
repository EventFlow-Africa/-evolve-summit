import type { PaymentProvider } from "./organiser-domain";

export interface StoredIdempotencyResult {
  requestHash: string;
  responseBody: unknown;
}

export type IdempotencyDecision =
  | { kind: "new" }
  | { kind: "replay"; responseBody: unknown }
  | { kind: "conflict" };

export interface PaymentExpectation {
  provider: PaymentProvider;
  providerReference: string;
  orderReference: string;
  amountMinor: number;
  currency: "NGN";
}

export interface VerifiedPaymentSnapshot extends PaymentExpectation {
  verified: true;
  status: "successful";
}

/** Validate opaque client idempotency keys before using them in a database lookup. */
export function isValidIdempotencyKey(value: unknown): value is string {
  return typeof value === "string" &&
    value.length >= 16 &&
    value.length <= 128 &&
    /^[A-Za-z0-9._:-]+$/.test(value);
}

/** Require a server-generated SHA-256 hex digest for request-payload comparison. */
export function isValidRequestHash(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}

/**
 * Decide whether a repeated request is safe to replay.
 * Persistence must enforce a UNIQUE(event_id, idempotency_key) constraint and
 * perform lookup/insert atomically; this pure helper is not a lock or datastore.
 */
export function evaluateIdempotency(
  existing: StoredIdempotencyResult | null,
  requestHash: string
): IdempotencyDecision {
  if (!isValidRequestHash(requestHash)) return { kind: "conflict" };
  if (!existing) return { kind: "new" };
  if (!isValidRequestHash(existing.requestHash)) return { kind: "conflict" };

  return existing.requestHash === requestHash
    ? { kind: "replay", responseBody: existing.responseBody }
    : { kind: "conflict" };
}

/** Exact-match check after a trusted provider adapter has verified a transaction. */
export function matchesVerifiedPayment(
  expected: PaymentExpectation,
  actual: VerifiedPaymentSnapshot
): boolean {
  return actual.verified === true &&
    actual.status === "successful" &&
    actual.provider === expected.provider &&
    actual.providerReference === expected.providerReference &&
    actual.orderReference === expected.orderReference &&
    actual.amountMinor === expected.amountMinor &&
    actual.currency === expected.currency &&
    Number.isSafeInteger(actual.amountMinor) &&
    actual.amountMinor > 0;
}
