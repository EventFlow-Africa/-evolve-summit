export const NAV = [
  { label: "Home", href: "/" },
  { label: "About EBS", href: "/#about" },
  { label: "Who it's for", href: "/#audience" },
  { label: "Experience", href: "/#experience" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Get your ticket", href: "/register" },
  { label: "Sponsorship", href: "/sponsorship" },
  { label: "Volunteer", href: "/volunteer" },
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

export const PASSES = [
  {
    name: "Explorer Pass",
    blurb: "Your entry point into the EVOLVE experience.",
    price: 7000,
    was: null as number | null,
    note: "What this pass includes will be announced by the organizers.",
    cta: "Get Explorer Pass",
    tone: "light" as const,
  },
  {
    name: "Creator Pass",
    blurb: "For individuals ready to invest in their learning, connections and growth.",
    price: 15000,
    was: 20000,
    note: "Early bird price. Regular price ₦20,000.",
    cta: "Get Creator Pass",
    tone: "plum" as const,
  },
  {
    name: "Executive Pass",
    blurb: "A premium participation category for individuals seeking an elevated summit experience.",
    price: 55000,
    was: 60000,
    note: "Early bird price. Regular price ₦60,000.",
    cta: "Get Executive Pass",
    tone: "navy" as const,
  },
];

export const PARTNER_AREAS = [
  "Financial sponsorship",
  "Media and publicity partnerships",
  "Technology and equipment support",
  "Venue and logistics support",
  "Other strategic collaborations",
];

export const VOLUNTEER_SKILLS = [
  "Event planning and execution",
  "Event marketing and digital promotion",
  "Community engagement",
  "Communication and teamwork",
  "Event coordination and operations",
  "Creative and promotional activities",
  "Certifications",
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
    a: "We welcome partnerships from organizations interested in entrepreneurship, business development, education, innovation and leadership. Visit the sponsorship page or tap “Discuss a partnership”.",
  },
  {
    q: "How can I become a volunteer?",
    a: "Head to the volunteer page to find out how to join the team behind the experience and gain hands-on event experience.",
  },
  {
    q: "How can I contact the organizers?",
    a: "Contact details will be shared here soon. Follow EVOLVE Business Summit and keep your eyes on this page for updates.",
  },
];
