"use client";
import { Sparkle } from "lucide-react";
import VelocityMarquee from "../VelocityMarquee";

const A = ["Building Beyond Survival", "Evolve Business Summit", "Inaugural Edition", "Be in the room"];
const B = ["Think better", "Build businesses", "Recognise opportunities", "Achieve growth"];

function Items({ items, outline = false }: { items: string[]; outline?: boolean }) {
  return (
    <>
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-6 pr-6 font-head text-3xl font-extrabold uppercase md:text-5xl">
          <span className={outline ? "outline-text" : ""}>{t}</span>
          <Sparkle className="h-6 w-6 fill-current md:h-8 md:w-8" />
        </span>
      ))}
    </>
  );
}

/** Two crossing, tilted ribbons that react to scroll speed. */
export default function Ribbons() {
  return (
    <div className="relative z-20 -my-10 h-44 overflow-hidden bg-transparent md:h-56">
      <div className="absolute inset-x-[-5%] top-8 -rotate-2 bg-sky py-3 text-navy-950 shadow-2xl md:py-4">
        <VelocityMarquee base={-4}>
          <Items items={A} />
        </VelocityMarquee>
      </div>
      <div className="absolute inset-x-[-5%] top-20 rotate-[1.6deg] bg-magenta py-3 text-white shadow-2xl md:top-24 md:py-4">
        <VelocityMarquee base={3.5}>
          <Items items={B} outline />
        </VelocityMarquee>
      </div>
    </div>
  );
}
