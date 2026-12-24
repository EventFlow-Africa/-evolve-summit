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
export const WAITLIST_FORM_URL = "https://forms.eventflowafrica.com/f/join-our-team-a9976";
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
    q: "What is EVOLVE Business Summit?",
    a: "EVOLVE Business Summit (EBS) is a business and personal development gathering organized by Blue Horizon Organization. It brings together experienced business professionals, entrepreneurs and industry experts for a day of practical learning, meaningful conversations, networking and business development."
  },
  {
    q: "Who should attend EBS?",
    a: "Aspiring entrepreneurs, business owners, young professionals, ambitious young people, emerging leaders, and anyone exploring a career or business path."
  },
  {
    q: "When and where will the summit take place?",
    a: "The summit is planned for March 2027, starting at 9:00 AM, in Nigeria. The exact date and venue will be announced here.",
  },
  {
    q: "What is included in each ticket category?",
    a: "Details will be confirmed by the organizers and announced here.",
  },
  {
    q: "Can I attend if I don't currently own a business?",
    a: "Yes. EBS is designed for people at different stages, including those who are just starting out or exploring new possibilities."
  },
  {
    q: "Will there be practical training sessions?",
    a: "Yes. The Evolve Masterclass features practical training sessions on Business Structures & Systems, Sales & Marketing, and Leveraging Artificial Intelligence."
  },
  {
    q: "Will the event feature networking opportunities?",
    a: "Yes. The summit includes business networking and opportunities to connect with speakers, entrepreneurs, professionals and other builders.",
  },
  {
    q: "How can I become a sponsor?",
    a: "Visit the Sponsorship page to see the partnership areas and send an enquiry. The organizers will follow up with you.",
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
