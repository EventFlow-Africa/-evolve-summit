"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PARTNER_AREAS } from "@/lib/data";
import SplitText from "../SplitText";
import Button from "../Button";
import ScrollWords from "../ScrollWords";
import ParticleField from "../ParticleField";

export default function Sponsorship() {
  const banner = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: banner, offset: ["start end", "end start"] });
  const bx = useTransform(scrollYProgress, [0, 1], ["12%", "-30%"]);

  return (
    <section id="sponsorship" className="relative bg-white">
      <div className="mx-auto grid max-w-[1300px] gap-14 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-2">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
            <span className="h-px w-10 bg-magenta" /> Sponsorship
          </p>
          <h2 className="text-[clamp(2.2rem,4.2vw,4.2rem)] font-extrabold text-ink">
            <SplitText text="Partner with us." mode="flip" className="block" />
            <SplitText text="Create meaningful" delay={0.2} className="block" />
            <SplitText text="impact." delay={0.4} className="block" charClassName="grad-text" />
          </h2>
          <p className="mt-8 max-w-lg text-lg text-ink/70">
            We welcome partnerships and sponsorship from organizations interested in entrepreneurship, business development, education, innovation and leadership.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/sponsorship" variant="navy" disabled sparkle={false}>
              View sponsorship deck
            </Button>
            <Button href="/sponsorship" variant="ghost-dark" icon={false}>
              Discuss a partnership
            </Button>
          </div>
          <p className="mt-3 text-xs text-ink/50">The deck will be available here soon.</p>
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold tracking-[0.3em] text-ink/50 uppercase">Possible partnership areas</p>
          <ul>
            {PARTNER_AREAS.map((a, i) => (
              <motion.li
                key={a}
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ type: "spring", damping: 20, stiffness: 100, delay: i * 0.08 }}
                className="group relative flex items-center gap-5 overflow-hidden border-t border-ink/10 py-5"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-mist transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative text-xs font-bold tracking-widest text-magenta tabular-nums">0{i + 1}</span>
                <span className="relative text-lg font-bold text-ink transition-transform duration-300 group-hover:translate-x-3 md:text-xl">{a}</span>
              </motion.li>
            ))}
            <li className="border-t border-ink/10 pt-6">
              <Link href="/sponsorship" className="text-sm font-bold text-magenta underline underline-offset-4 hover:text-violet">
                See the full sponsorship page
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div ref={banner} className="relative overflow-hidden bg-gradient-to-br from-navy-800 via-[#3b0f6e] to-plum px-5 py-24 text-white md:px-10 md:py-32">
        <ParticleField colors={["#38b6ff", "#d41fc4"]} count={45} />
        <motion.div style={{ x: bx }} className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 font-head text-[20vw] leading-none font-extrabold whitespace-nowrap text-white/[0.05] uppercase select-none">
          Partnership · Growth · Impact · Partnership
        </motion.div>
        <ScrollWords
          className="relative mx-auto max-w-5xl font-head text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1] font-extrabold uppercase"
          from="rgba(255,255,255,0.2)"
          to="#ffffff"
          text="YOUR PARTNERSHIP IS MORE THAN VISIBILITY. IT IS AN OPPORTUNITY TO CONTRIBUTE TO GROWTH."
        />
      </div>
    </section>
  );
}
