/**
 * Provider-neutral validation for the future public registration endpoint.
 *
 * This module performs shape and format validation only. A route must still
 * enforce rate limits, event/ticket availability, consent, server-side pricing,
 * persistence constraints and abuse protections before creating an order.
 */
export interface AttendeeInput {
  fullName: string;
  email: string;
  phone: string | null;
  quantity: number;
}

export type AttendeeValidationResult =
  | { ok: true; value: AttendeeInput }
  | { ok: false; errors: Partial<Record<"fullName" | "email" | "phone" | "quantity", string>> };

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 32;
const MAX_TICKET_QUANTITY = 5;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function cleanString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}

/**
 * Validate untrusted JSON without trusting client-supplied prices, event IDs,
 * payment statuses or privileged fields. Unknown keys are intentionally ignored.
 */
export function validateAttendeeInput(input: unknown): AttendeeValidationResult {
  if (!isPlainRecord(input)) {
    return { ok: false, errors: { fullName: "Submit attendee details as an object." } };
  }

  const errors: AttendeeValidationResult extends { ok: false; errors: infer E } ? E : never = {};
  const fullName = cleanString(input.fullName);
  const email = cleanString(input.email)?.toLowerCase() ?? null;
  const rawPhone = input.phone;
  const phone = rawPhone === undefined || rawPhone === null || rawPhone === ""
    ? null
    : cleanString(rawPhone);
  const quantity = input.quantity;

  if (!fullName) errors.fullName = "Enter the attendee's full name.";
  else if (fullName.length > MAX_NAME_LENGTH) errors.fullName = "Name must be 120 characters or fewer.";

  if (!email) errors.email = "Enter an email address.";
  else if (email.length > MAX_EMAIL_LENGTH || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (rawPhone !== undefined && rawPhone !== null && rawPhone !== "" && !phone) {
    errors.phone = "Enter a valid phone number or leave it blank.";
  } else if (phone && (phone.length > MAX_PHONE_LENGTH || !/^\+?[0-9() .-]{7,32}$/.test(phone))) {
    errors.phone = "Enter a valid phone number or leave it blank.";
  }

  if (!Number.isSafeInteger(quantity) || (quantity as number) < 1 || (quantity as number) > MAX_TICKET_QUANTITY) {
    errors.quantity = `Ticket quantity must be between 1 and ${MAX_TICKET_QUANTITY}.`;
  }

  if (Object.keys(errors).length > 0 || !fullName || !email || !Number.isSafeInteger(quantity)) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      fullName,
      email,
      phone,
      quantity: quantity as number
    }
  };
}
