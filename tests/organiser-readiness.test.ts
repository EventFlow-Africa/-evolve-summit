import test from "node:test";
import assert from "node:assert/strict";
import { eventConfig, registrationConfig } from "../lib/event-config";
import { getLaunchReadiness } from "../lib/organiser-readiness";

test("pre-launch readiness fails closed while event details remain unconfirmed", () => {
  const readiness = getLaunchReadiness();

  assert.equal(readiness.eventDetails, "incomplete");
  assert.equal(readiness.ticketSetup, "incomplete");
  assert.equal(readiness.authentication, "not_configured");
  assert.equal(readiness.registration, "disabled");
  assert.equal(readiness.payments, "disabled");
  assert.ok(readiness.blockers.length >= 5);
});

test("readiness reports every unresolved launch dependency", () => {
  const { blockers } = getLaunchReadiness();

  assert.ok(blockers.some((item) => item.includes("event date and venue")));
  assert.ok(blockers.some((item) => item.includes("ticket prices")));
  assert.ok(blockers.some((item) => item.includes("registration flow")));
  assert.ok(blockers.some((item) => item.includes("payment provider")));
  assert.ok(blockers.some((item) => item.includes("authentication")));
  assert.ok(blockers.some((item) => item.includes("privacy")));
});

test("public readiness response model contains no private operational data", () => {
  const readiness = getLaunchReadiness();
  const serialized = JSON.stringify(readiness);

  for (const forbidden of ["attendeeEmail", "attendeeName", "password", "secret", "apiKey", "providerReference"]) {
    assert.equal(serialized.includes(forbidden), false, forbidden);
  }
});

test("live registration and checkout remain explicitly disabled", () => {
  assert.equal(eventConfig.registrationOpen, false);
  assert.equal(eventConfig.paymentsEnabled, false);
  assert.equal(eventConfig.ticketPricesConfirmed, false);
  assert.equal(registrationConfig.attendeeDetailsEnabled, false);
  assert.equal(registrationConfig.checkoutEnabled, false);
  assert.equal(registrationConfig.orderConfirmationEnabled, false);
  assert.equal(registrationConfig.paymentProvider, null);
});
