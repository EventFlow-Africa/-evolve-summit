import type { OrganiserMembership, OrganiserRole } from "./organiser-domain";

/**
 * Permissions are evaluated against a membership loaded by trusted server code.
 * Never construct this membership from request body, query params or client state.
 */
export type OrganiserPermission =
  | "manage_event"
  | "manage_tickets"
  | "manage_registrations"
  | "view_attendees"
  | "view_check_in_list"
  | "perform_check_in"
  | "view_payments"
  | "reconcile_payments"
  | "manage_members";

const rolePermissions: Record<OrganiserRole, readonly OrganiserPermission[]> = {
  owner: [
    "manage_event",
    "manage_tickets",
    "manage_registrations",
    "view_attendees",
    "view_check_in_list",
    "perform_check_in",
    "view_payments",
    "reconcile_payments",
    "manage_members"
  ],
  admin: [
    "manage_event",
    "manage_tickets",
    "manage_registrations",
    "view_attendees",
    "view_check_in_list",
    "perform_check_in",
    "view_payments",
    "reconcile_payments"
  ],
  finance: ["view_payments", "reconcile_payments"],
  check_in: ["view_check_in_list", "perform_check_in"]
};

/**
 * Check one permission for an active membership in the requested event.
 *
 * The caller MUST authenticate the user and load the membership from the
 * database on the server before calling this helper. This function is not
 * authentication, session validation, or a complete route-level guard.
 */
export function hasOrganiserPermission(
  membership: OrganiserMembership | null | undefined,
  eventId: string,
  permission: OrganiserPermission
): boolean {
  if (!membership || !membership.active || !eventId.trim()) return false;
  if (membership.eventId !== eventId) return false;

  const permissions = rolePermissions[membership.role];
  return permissions?.includes(permission) ?? false;
}

/** Useful for server handlers that need to fail closed on multiple permissions. */
export function hasAllOrganiserPermissions(
  membership: OrganiserMembership | null | undefined,
  eventId: string,
  permissions: readonly OrganiserPermission[]
): boolean {
  return permissions.every((permission) =>
    hasOrganiserPermission(membership, eventId, permission)
  );
}

/** Useful for server handlers where any one of several permissions is sufficient. */
export function hasAnyOrganiserPermission(
  membership: OrganiserMembership | null | undefined,
  eventId: string,
  permissions: readonly OrganiserPermission[]
): boolean {
  return permissions.some((permission) =>
    hasOrganiserPermission(membership, eventId, permission)
  );
}
