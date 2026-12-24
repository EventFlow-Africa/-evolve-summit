export const NAV = [
  { label: "Home", href: "/" },
  { label: "About EBS", href: "/#about" },
  { label: "Who it's for", href: "/#audience" },
  { label: "Experience", href: "/#experience" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Join waitlist", href: "/register" },
  { label: "Sponsorship", href: "/sponsorship" },
];

export const AUDIENCE = [
  { n: "01", title: "Aspiring entrepreneur", text: "An aspiring entrepreneur looking to start a business." },
  { n: "02", title: "Business owner", text: "A business owner looking to grow or scale." },
  { n: "03", title: "Professional", text: "A professional seeking to develop and advance." },
  { n: "04", title: "Young person", text: "A young person looking to build a valuable future." },
  { n: "05", title: "Opportunity seeker", text: "Someone looking to discover opportunities and develop new skills." },
];

export const TOPICS = [
  "Mental Models & Critical Thinking.",
  "Business Vision & Strategic Planning.",
  "Building Sustainable Systems & Structures.",
  "Leveraging Artificial Intelligence.",
  "Business Funding & Raising Capital.",
  "Opportunity Recognition.",
];

export const NETWORKING = [
  "Connect with entrepreneurs and professionals.",
  "Build meaningful business relationships.",
  "Discover new opportunities and potential collaborations.",
  "Access information about business development and funding opportunities.",
];

/*
  PASS BENEFITS — please confirm / replace with the real inclusions.
  Prices are intentionally NOT stored here while ticket sales are closed.
*/
const COMMON_BENEFITS = [
  "Entry to EVOLVE Business Summit",
  "Practical sessions with experienced professionals",
  "Networking with entrepreneurs and professionals",
];

export const PASSES = [
  {
    id: "explorer",
    name: "Explorer Pass",
    blurb: "Your entry point into the EVOLVE experience.",
    benefits: COMMON_BENEFITS,
    cta: "Join waitlist for Explorer",
  },
  {
    id: "creator",
    name: "Creator Pass",
    blurb: "For individuals ready to invest in their learning, connections and growth.",
    benefits: [...COMMON_BENEFITS, "Built for those investing in learning, connections and growth"],
    cta: "Join waitlist for Creator",
  },
  {
    id: "executive",
    name: "Executive Pass",
    blurb: "A premium participation category for individuals seeking an elevated summit experience.",
    benefits: [...COMMON_BENEFITS, "A premium, elevated summit experience"],
    cta: "Join waitlist for Executive",
  },
];
export type PassId = (typeof PASSES)[number]["id"];

/*
  SPONSORSHIP DECK
  1. Put your PDF in the /public folder, e.g. public/ebs-sponsorship-deck.pdf
  2. Set the path below: "/ebs-sponsorship-deck.pdf"  (or a full https:// link)
  While this is empty, the download button shows as "available soon".
*/
export const SPONSORSHIP_DECK_URL = "/EBS-Sponsorship-Deck.pdf";

/*
  WAITLIST FORM (EventFlow) — paste your form link here. No .env file needed.
  PASS_PARAM: the selected pass is added to the link as ?pass=Executive+Pass.
  Set it to "" if you don't want anything added to the link.
*/
export const WAITLIST_FORM_URL = "https://forms.eventflowafrica.com/f/join-our-team-a9976c";
export const WAITLIST_FORM_PASS_PARAM = "pass";

export const PARTNER_AREAS = [
  "Financial sponsorship",
  "Media and publicity partnerships",
  "Technology and equipment support",
  "Venue and logistics support",
  "Other strategic collaborations",
];

export const FAQ = [
  {
    q: "Can I attend if I don't currently own a business?",
    a: "Absolutely. EBS is for aspiring entrepreneurs, professionals, young people and anyone ready to grow and become more — you don't need a business to benefit from the conversations.",
  },
  {
    q: "Will there be practical training sessions?",
    a: "Yes. Expect more than inspiration — expect practical knowledge on mental models, strategic planning, building sustainable systems, leveraging AI, funding and opportunity recognition.",
  },
  {
    q: "Will the event feature networking opportunities?",
    a: "Yes. Beyond the sessions, EBS creates opportunities to connect with entrepreneurs and professionals, build meaningful business relationships and discover potential collaborations.",
  },
  {
    q: "How can I become a sponsor?",
    a: "We welcome partnerships from organizations interested in entrepreneurship, business development, education, innovation and leadership. Visit the sponsorship page and download the sponsorship deck.",
  },
  {
    q: "When can I buy a ticket?",
    a: "Ticket sales are not open yet. Join the waitlist and you'll be among the first to hear when they open. Joining doesn't require payment or reserve a ticket.",
  },
  {
    q: "How can I contact the organizers?",
    a: "Contact details will be shared here soon. Follow EVOLVE Business Summit and keep your eyes on this page for updates.",
  },
];

/*
  WHATSAPP — "Discuss with the team" button on the sponsorship page.
  NUMBER: international format, digits only (Nigeria: 234 + number without the first 0).
  MESSAGE: the text that appears ready-typed when the chat opens.
*/
export const WHATSAPP_NUMBER = "2349133890908";
export const WHATSAPP_MESSAGE = "Hi, I would like to enquire about sponsorship opportunities for EVOLVE Business Summit (EBS) 2027.";

/*
  REGISTER PAGE LAYOUT
  false = the page shows ONLY the waitlist form (use this until tickets are on sale).
  true  = shows "1. Choose your pass" + "2. Review and continue" (the pass cards come back).
  The pass cards are not deleted, just switched off — change false to true when tickets open.
*/
export const SHOW_PASS_SELECTION = false;