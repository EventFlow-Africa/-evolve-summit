import test from "node:test";
import assert from "node:assert/strict";
import { validateAttendeeInput } from "../lib/registration-validation";

test("attendee validation normalises valid details and ignores untrusted extra fields", () => {
  const result = validateAttendeeInput({
    fullName: "  Ada Lovelace  ",
    email: " ADA@EXAMPLE.COM ",
    phone: "+234 801 234 5678",
    quantity: 2,
    amount: 1,
    role: "owner",
    paymentStatus: "successful"
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.deepEqual(result.value, {
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      phone: "+234 801 234 5678",
      quantity: 2
    });
    assert.equal("amount" in result.value, false);
    assert.equal("role" in result.value, false);
  }
});

test("attendee validation accepts an omitted optional phone number", () => {
  const result = validateAttendeeInput({
    fullName: "Grace Hopper",
    email: "grace@example.org",
    quantity: 1
  });

  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.value.phone, null);
});

test("attendee validation rejects malformed payloads and missing required fields", () => {
  assert.equal(validateAttendeeInput(null).ok, false);
  assert.equal(validateAttendeeInput([]).ok, false);
  assert.equal(validateAttendeeInput("attendee").ok, false);

  const result = validateAttendeeInput({ fullName: " ", email: "", quantity: 1 });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.fullName);
    assert.ok(result.errors.email);
  }
});

test("attendee validation rejects malformed email, phone and oversized name", () => {
  const result = validateAttendeeInput({
    fullName: "A".repeat(121),
    email: "not-an-email",
    phone: "call me maybe",
    quantity: 1
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.fullName);
    assert.ok(result.errors.email);
    assert.ok(result.errors.phone);
  }
});

test("attendee validation constrains ticket quantity to positive safe integers up to five", () => {
  for (const quantity of [0, -1, 1.5, 6, Number.MAX_SAFE_INTEGER, "2", null]) {
    assert.equal(validateAttendeeInput({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      quantity
    }).ok, false, String(quantity));
  }

  for (const quantity of [1, 2, 5]) {
    assert.equal(validateAttendeeInput({
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      quantity
    }).ok, true, String(quantity));
  }
});
