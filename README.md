# EVOLVE Business Summit — landing page

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Things to swap in
| What | Where |
|---|---|
| **Codda** headline font | drop `Codda.woff2` (or `.otf` / `.ttf`) into `public/fonts/`. Outfit is the fallback until then. |
| Real logo | `components/Logo.tsx` (currently a placeholder wordmark) |
| Real photos | `public/images/hero.jpg` (stand-in cropped from the prototype recording) |
| Exact brand colours | `@theme` block in `app/globals.css` (sampled from the recording) |
| All copy, prices, FAQ | `lib/data.ts` and the files in `components/sections/` |

## Routes

## Animation toolkit (`components/`)
`SplitText` (char reveals) · `ScrollWords` (scroll-filled text) · `VelocityMarquee` (reacts to scroll speed) · `Magnetic` · `Tilt` (3D + glare) · `ParticleField` (interactive network canvas) · `CountUp` · `Cursor` · `Preloader` · `ScrollProgress`.
Pinned horizontal scroll lives in `sections/Audience.tsx`; opposite-direction scroll rows in `sections/Speakers.tsx`.

## Routes
`/` landing · `/register` waitlist (EventFlow form link is in `lib/data.ts`) · `/sponsorship` (set the deck path in `lib/data.ts`).