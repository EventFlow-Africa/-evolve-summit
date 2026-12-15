/**
 * Domain contracts for the future organiser backend.
 *
 * These types describe the data boundary only. They do not persist data,
 * authenticate users, or authorize requests.
 */

export type OrganiserRole = "owner" | "admin" | "finance" | "check_in";
export type RegistrationStatus =
  | "draft"
  | "pending_payment"
  | "confirmed"
  | "cancelled"
  | "refunded";
export type PaymentStatus =
  | "created"
  | "pending"
  | "successful"
  | "failed"
  | "reversed"
  | "refunded";
export type PaymentProvider = "paystack" | "flutterwave";

export interface EventRecord {
  id: string;
  name: string;
  theme: string;
  startsAt: string | null;
  endsAt: string | null;
  venueName: string | null;
  venueAddress: string | null;
  registrationOpen: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TicketProduct {
  id: string;
  eventId: string;
  tierId: string;
  name: string;
  priceMinor: number;
  currency: "NGN";
  capacity: number | null;
  salesStartAt: string | null;
  salesEndAt: string | null;
  active: boolean;
}

export interface RegistrationRecord {
  id: string;
  eventId: string;
  ticketProductId: string;
  orderReference: string;
  status: RegistrationStatus;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string | null;
  quantity: number;
  amountDueMinor: number;
  currency: "NGN";
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  registrationId: string;
  provider: PaymentProvider;
  providerReference: string;
  status: PaymentStatus;
  amountMinor: number;
  currency: "NGN";
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrganiserMembership {
  id: string;
  userId: string;
  eventId: string;
  role: OrganiserRole;
  active: boolean;
  createdAt: string;
}

export interface AuditRecord {
  id: string;
  eventId: string;
  actorUserId: string;
  action: string;
  targetType: string;
  targetId: string;
  occurredAt: string;
  // Store a minimal change summary; never log passwords, tokens or full card data.
  changeSummary: Record<string, string | number | boolean | null>;
}

/**
 * A registration can only be confirmed after a server-side verified payment.
 * A browser redirect or client-supplied "success" flag is never sufficient.
 */
export function canConfirmRegistration(payment: PaymentRecord): boolean {
  return payment.status === "successful" && payment.verifiedAt !== null;
}

/** Roles that may view financial records. */
export function canViewPayments(role: OrganiserRole): boolean {
  return role === "owner" || role === "admin" || role === "finance";
}

/** Only owners/admins may change event configuration or ticket products. */
export function canManageEvent(role: OrganiserRole): boolean {
  return role === "owner" || role === "admin";
}


const registrationTransitions: Record<RegistrationStatus, readonly RegistrationStatus[]> = {
  draft: ["pending_payment", "cancelled"],
  pending_payment: ["confirmed", "cancelled"],
  confirmed: ["refunded"],
  cancelled: [],
  refunded: []
};

const paymentTransitions: Record<PaymentStatus, readonly PaymentStatus[]> = {
  created: ["pending", "failed"],
  pending: ["successful", "failed", "reversed"],
  successful: ["reversed", "refunded"],
  failed: ["pending"],
  reversed: ["refunded"],
  refunded: []
};

/** Reject fractional, negative, unsafe or non-integer minor-unit amounts. */
export function isValidMoneyAmount(amountMinor: number): boolean {
  return Number.isSafeInteger(amountMinor) && amountMinor >= 0;
}

/** Explicit registration lifecycle; invalid jumps must be rejected by the server. */
export function canTransitionRegistration(
  current: RegistrationStatus,
  next: RegistrationStatus
): boolean {
  return registrationTransitions[current].includes(next);
}

/** Explicit payment lifecycle; provider events must still be verified server-side. */
export function canTransitionPayment(
  current: PaymentStatus,
  next: PaymentStatus
): boolean {
  return paymentTransitions[current].includes(next);
}

/** Validate the server-calculated order amount before creating a checkout session. */
export function isValidOrderAmount(
  unitPriceMinor: number,
  quantity: number,
  totalMinor: number
): boolean {
  return (
    isValidMoneyAmount(unitPriceMinor) &&
    Number.isSafeInteger(quantity) &&
    quantity > 0 &&
    Number.isSafeInteger(totalMinor) &&
    totalMinor === unitPriceMinor * quantity &&
    Number.isSafeInteger(totalMinor)
  );
}
