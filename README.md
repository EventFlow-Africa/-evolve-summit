# EVOLVE Business Summit website

The official website for **EVOLVE Business Summit (EBS)** — *Building Beyond Survival*.
Inaugural edition · March 2027 · Nigeria · Organized by Blue Horizon Organization.

---

## What the website does

The site has three pages.

**1. Home page**
A single scrolling page that introduces the summit:
- Welcome section, "What is EBS all about?" and "More than just another business event"
- Who EBS is for (swipe-through cards)
- What to expect: the six practical topics
- Speakers (announcement coming soon)
- Networking and opportunities
- Ticket passes (Explorer, Creator, Executive) with their benefits
- Sponsorship teaser with the sponsorship deck download
- Questions and answers (FAQ)
- Closing call to action and footer

**2. Join the waitlist page**
Ticket sales are not open yet, so visitors choose the pass they are interested in and fill in the waitlist form. Prices are not shown anywhere on the website.

**3. Sponsorship page**
Explains how organizations can partner with the summit. The only action is **Download sponsorship deck**.

---

## Things you can update yourself

You do not need to change the design to update any of these.

| I want to change… | Where to do it |
|---|---|
| The waitlist form | `lib/data.ts` → `WAITLIST_FORM_URL`. Paste the new form link between the quotes. |
| The sponsorship deck | Put the PDF in the `public` folder (for example `public/ebs-sponsorship-deck.pdf`), then in `lib/data.ts` set `SPONSORSHIP_DECK_URL = "/ebs-sponsorship-deck.pdf"`. Until this is set, the button shows "available soon". |
| The logo | Replace the file `public/logo.png` (keep the same name). |
| The home page main photo | Replace `public/images/hero.jpg`. |
| The sponsorship page photo | Add `public/images/sponsorship.jpg`. |
| Pass names and benefits | `lib/data.ts` → `PASSES` |
| Frequently asked questions | `lib/data.ts` → `FAQ` |
| Partnership areas (sponsorship) | `lib/data.ts` → `PARTNER_AREAS` |
| The headline font (Codda) | Add `Codda.woff2` (or `.otf` / `.ttf`) to `public/fonts/`. |
| Brand colors | `app/globals.css`, in the block marked `@theme`. |

Most page wording lives in the files inside `components/sections/`.

---

## Still to confirm before launch

- **Pass benefits** are placeholders based on the event description. Please replace them with the real inclusions for each pass.
- **Speakers** are shown as "To be announced". The cards are ready for names, photos and titles.
- **Contact details** (email, WhatsApp, social media) are not published yet.
- **Event date and venue**: "March 2027 · Nigeria" appears on the waitlist page. Add the exact date and venue when confirmed.
- **Waitlist form**: check that the form linked in `lib/data.ts` is the waitlist form you want.
- **Sponsorship deck** and **sponsorship photo** need to be added (see the table above).

---

## What is not on the website

- Ticket sales and online payment (tickets are not on sale yet)
- Ticket prices (hidden on purpose)
- Volunteer sign-up (volunteers are no longer onboarded through the website)
- A sponsorship enquiry form (sponsors only download the deck)

---

## Viewing the website on your computer

You need Node.js installed.

1. Open the project folder in a terminal.
2. Run `npm install` (only the first time).
3. Run `npm run dev`.
4. Open http://localhost:3000 in your browser.

To publish the website, run `npm run build`, or connect the project to a hosting service such as Vercel.

---

## Built with

Next.js, React, TypeScript, Tailwind CSS, Framer Motion (animations) and lucide-react (icons).