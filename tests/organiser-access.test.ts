import test from "node:test";
import assert from "node:assert/strict";
import type { OrganiserMembership, OrganiserRole } from "../lib/organiser-domain";
import {
  hasAllOrganiserPermissions,
  hasAnyOrganiserPermission,
  hasOrganiserPermission
} from "../lib/organiser-access";

const eventId = "event_evolve_2027";

function membership(role: OrganiserRole, overrides: Partial<OrganiserMembership> = {}): OrganiserMembership {
  return {
    id: `membership_${role}`,
    userId: "user_123",
    eventId,
    role,
    active: true,
    createdAt: "2026-12-15T00:00:00.000Z",
    ...overrides
  };
}

test("owner has full event administration permissions", () => {
  const owner = membership("owner");
  for (const permission of [
    "manage_event",
    "manage_tickets",
    "manage_registrations",
    "view_attendees",
    "view_check_in_list",
    "perform_check_in",
    "view_payments",
    "reconcile_payments",
    "manage_members"
  ] as const) {
    assert.equal(hasOrganiserPermission(owner, eventId, permission), true, permission);
  }
});

test("admin can operate the event but cannot manage organiser memberships", () => {
  const admin = membership("admin");
  assert.equal(hasOrganiserPermission(admin, eventId, "manage_tickets"), true);
  assert.equal(hasOrganiserPermission(admin, eventId, "manage_registrations"), true);
  assert.equal(hasOrganiserPermission(admin, eventId, "manage_members"), false);
});

test("finance is limited to payment visibility and reconciliation", () => {
  const finance = membership("finance");
  assert.equal(hasOrganiserPermission(finance, eventId, "view_payments"), true);
  assert.equal(hasOrganiserPermission(finance, eventId, "reconcile_payments"), true);
  assert.equal(hasOrganiserPermission(finance, eventId, "view_attendees"), false);
  assert.equal(hasOrganiserPermission(finance, eventId, "manage_tickets"), false);
  assert.equal(hasOrganiserPermission(finance, eventId, "perform_check_in"), false);
});

test("check-in staff cannot access payment or full attendee permissions", () => {
  const checkIn = membership("check_in");
  assert.equal(hasOrganiserPermission(checkIn, eventId, "view_check_in_list"), true);
  assert.equal(hasOrganiserPermission(checkIn, eventId, "perform_check_in"), true);
  assert.equal(hasOrganiserPermission(checkIn, eventId, "view_attendees"), false);
  assert.equal(hasOrganiserPermission(checkIn, eventId, "view_payments"), false);
});

test("inactive, missing and cross-event memberships fail closed", () => {
  assert.equal(hasOrganiserPermission(undefined, eventId, "view_payments"), false);
  assert.equal(hasOrganiserPermission(null, eventId, "view_payments"), false);
  assert.equal(hasOrganiserPermission(membership("owner", { active: false }), eventId, "manage_event"), false);
  assert.equal(hasOrganiserPermission(membership("owner"), "another_event", "manage_event"), false);
  assert.equal(hasOrganiserPermission(membership("owner"), "   ", "manage_event"), false);
});

test("unknown runtime roles fail closed", () => {
  const invalid = membership("owner", { role: "super_admin" as OrganiserRole });
  assert.equal(hasOrganiserPermission(invalid, eventId, "manage_members"), false);
});

test("all/any permission helpers preserve least-privilege decisions", () => {
  const finance = membership("finance");
  assert.equal(hasAllOrganiserPermissions(finance, eventId, ["view_payments", "reconcile_payments"]), true);
  assert.equal(hasAllOrganiserPermissions(finance, eventId, ["view_payments", "view_attendees"]), false);
  assert.equal(hasAnyOrganiserPermission(finance, eventId, ["manage_tickets", "view_payments"]), true);
  assert.equal(hasAnyOrganiserPermission(finance, eventId, ["manage_tickets", "view_attendees"]), false);
});
