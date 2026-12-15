import { eventConfig, registrationConfig } from "./event-config";

export interface LaunchReadiness {
  eventDetails: "ready" | "incomplete";
  ticketSetup: "ready" | "incomplete";
  authentication: "not_configured";
  registration: "disabled";
  payments: "disabled";
  blockers: string[];
}

/**
 * Public-safe launch status only. Never include secrets, attendee data,
 * private organiser identities or provider credentials in this response.
 */
export function getLaunchReadiness(): LaunchReadiness {
  const blockers: string[] = [];

  if (!eventConfig.dateConfirmed || !eventConfig.venue) {
    blockers.push("Confirm the event date and venue.");
  }

  if (!eventConfig.ticketPricesConfirmed) {
    blockers.push("Approve ticket prices, benefits and sale windows.");
  }

  if (!eventConfig.registrationOpen || !registrationConfig.attendeeDetailsEnabled) {
    blockers.push("Complete and approve the registration flow.");
  }

  if (!registrationConfig.paymentProvider || !registrationConfig.checkoutEnabled) {
    blockers.push("Select and configure a payment provider and verified checkout.");
  }

  blockers.push("Configure server-side organiser authentication and role permissions.");
  blockers.push("Approve attendee privacy, retention and data deletion policies.");

  return {
    eventDetails: eventConfig.dateConfirmed && Boolean(eventConfig.venue) ? "ready" : "incomplete",
    ticketSetup: eventConfig.ticketPricesConfirmed ? "ready" : "incomplete",
    authentication: "not_configured",
    registration: "disabled",
    payments: "disabled",
    blockers
  };
}
