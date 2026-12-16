import { eventConfig, type TicketTierId } from "./event-config";

export interface RegistrationPricingConfig {
  registrationOpen: boolean;
  ticketPricesConfirmed: boolean;
  tickets: ReadonlyArray<{
    id: string;
    price: number;
    available: boolean;
  }>;
}

export type RegistrationQuoteResult =
  | { ok: true; tierId: TicketTierId; quantity: number; currency: "NGN"; unitAmountMinor: number; totalAmountMinor: number }
  | { ok: false; reason: "invalid_tier" | "invalid_quantity" | "registration_closed" | "prices_unconfirmed" | "ticket_unavailable" | "invalid_price" };

/**
 * Calculate a quote only from trusted event configuration.
 * Never accept a client-supplied amount or use this helper as payment verification.
 */
export function getRegistrationQuote(
  tierId: unknown,
  quantity: unknown,
  config: RegistrationPricingConfig = eventConfig
): RegistrationQuoteResult {
  if (typeof tierId !== "string" || !config.tickets.some((ticket) => ticket.id === tierId)) {
    return { ok: false, reason: "invalid_tier" };
  }

  if (!Number.isSafeInteger(quantity) || (quantity as number) < 1 || (quantity as number) > 5) {
    return { ok: false, reason: "invalid_quantity" };
  }

  if (!config.registrationOpen) return { ok: false, reason: "registration_closed" };
  if (!config.ticketPricesConfirmed) return { ok: false, reason: "prices_unconfirmed" };

  const ticket = config.tickets.find((candidate) => candidate.id === tierId);
  if (!ticket || !ticket.available) return { ok: false, reason: "ticket_unavailable" };

  if (!Number.isSafeInteger(ticket.price) || ticket.price < 1) {
    return { ok: false, reason: "invalid_price" };
  }

  const unitAmountMinor = ticket.price * 100;
  const totalAmountMinor = unitAmountMinor * (quantity as number);
  if (!Number.isSafeInteger(unitAmountMinor) || !Number.isSafeInteger(totalAmountMinor)) {
    return { ok: false, reason: "invalid_price" };
  }

  return {
    ok: true,
    tierId: tierId as TicketTierId,
    quantity: quantity as number,
    currency: "NGN",
    unitAmountMinor,
    totalAmountMinor
  };
}
