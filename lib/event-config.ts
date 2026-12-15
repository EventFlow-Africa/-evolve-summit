export const eventConfig = {
  name: "EVOLVE Business Summit",
  shortName: "EVOLVE",
  theme: "BUILDING BEYOND SURVIVAL",
  organiser: "Blue Horizon Organization",
  edition: "Inaugural edition",
  dateLabel: "March 2027",
  locationLabel: "Nigeria",
  dateConfirmed: false,
  venue: null as string | null,
  registrationOpen: false,
  paymentsEnabled: false,
  ticketPricesConfirmed: false,
  tickets: [
    {
      id: "explorer",
      name: "Explorer",
      price: 7000,
      displayPrice: "₦7,000",
      description: "Your entry into the room",
      benefits: ["Full-day summit access", "Keynotes and panel sessions", "Community networking"],
      available: false
    },
    {
      id: "creator",
      name: "Creator",
      price: 15000,
      displayPrice: "₦15,000",
      regularPrice: 20000,
      regularDisplayPrice: "₦20,000",
      description: "For people building what comes next",
      benefits: ["Everything in Explorer", "Practical masterclasses", "Priority networking access"],
      available: false,
      featured: true
    },
    {
      id: "executive",
      name: "Executive",
      price: 55000,
      displayPrice: "₦55,000",
      regularPrice: 60000,
      regularDisplayPrice: "₦60,000",
      description: "A closer seat to opportunity",
      benefits: ["Everything in Creator", "Premium seating", "Executive networking experience"],
      available: false
    }
  ]
} as const;

export type TicketTier = (typeof eventConfig.tickets)[number];
export type TicketTierId = TicketTier["id"];

export const registrationConfig = {
  attendeeDetailsEnabled: false,
  checkoutEnabled: false,
  orderConfirmationEnabled: false,
  paymentProvider: null as "paystack" | "flutterwave" | null
} as const;
