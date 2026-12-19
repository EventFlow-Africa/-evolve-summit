"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Briefcase, Compass, Rocket, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { AUDIENCE } from "@/lib/data";
import SplitText from "../SplitText";
import { ChevronShape, EShape, RingShape, XShape } from "../Shapes";

const ICONS: ComponentType<{ className?: string; strokeWidth?: number }>[] = [Rocket, Briefcase, TrendingUp, Sparkles, Compass];
const THEMES = [
  "bg-navy-800 text-white",
  "bg-sky text-navy-950",
  "bg-gradient-to-br from-violet to-magenta text-white",
  "bg-white text-navy-900",
  "bg-amber text-navy-950",
];

function Card({ i, p }: { i: number; p: MotionValue<number> }) {
  const Icon = ICONS[i];
  const d = i % 2 ? 1 : -1;
  const iconX = useTransform(p, [0, 1], [0, 160 * d]);
  const rot = useTransform(p, [0, 1], [-5 * d, 5 * d]);
  const numX = useTransform(p, [0, 1], [60 * d, -60 * d]);
  const shape = [<XShape key="x" color="rgba(255,255,255,.14)" />, <ChevronShape key="c" color="rgba(11,16,80,.12)" />, <RingShape key="r" color="rgba(255,255,255,.18)" />, <EShape key="e" color="rgba(11,16,80,.08)" />, <XShape key="x2" color="rgba(11,16,80,.12)" />][i];
  return (
    <motion.article
      style={{ rotate: rot }}
      whileHover={{ y: -16, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      className={`relative flex h-[62vh] min-h-[420px] w-[78vw] max-w-[520px] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] p-8 shadow-2xl md:w-[34vw] md:p-10 ${THEMES[i]}`}
    >
      <motion.div style={{ x: numX }} className="absolute -top-6 -right-4 font-head text-[11rem] leading-none font-extrabold opacity-[0.12] select-none">
        {AUDIENCE[i].n}
      </motion.div>
      <motion.div style={{ x: iconX }} className="absolute -right-20 -bottom-20 h-72 w-72">
        {shape}
      </motion.div>
      <div className="relative flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-70">{AUDIENCE[i].n} / 05</span>
        <motion.span whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }} className="grid h-14 w-14 place-items-center rounded-full bg-current/10 ring-1 ring-current/30">
          <Icon className="h-7 w-7" strokeWidth={1.8} />
        </motion.span>
      </div>
      <div className="relative">
        <h3 className="mb-4 text-[clamp(2rem,3.4vw,3.2rem)] font-extrabold">{AUDIENCE[i].title}</h3>
        <p className="max-w-sm text-lg leading-snug font-medium opacity-85">{AUDIENCE[i].text}</p>
      </div>
    </motion.article>
  );
}

/** Pinned section: vertical scrolling drives the cards sideways. */
export default function Audience() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const barW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const bgText = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={section} id="audience" style={{ height: `calc(100vh + ${dist}px)` }} className="relative bg-navy-900 text-white">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_20%_30%,rgba(106,27,154,0.5),transparent_70%)]" />
        <motion.div style={{ x: bgText }} className="pointer-events-none absolute bottom-0 left-0 font-head text-[26vw] leading-[0.8] font-extrabold whitespace-nowrap text-white/[0.035] uppercase select-none">
          Is EBS for you? Is EBS for you?
        </motion.div>

        <motion.div ref={track} style={{ x }} className="relative flex items-center gap-8 px-5 pt-16 md:gap-12 md:px-10">
          <div className="w-[85vw] shrink-0 md:w-[46vw]">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
              <span className="h-px w-10 bg-sky" /> Who is EBS for?
            </p>
            <h2 className="text-[clamp(2.4rem,5.4vw,5.2rem)] font-extrabold">
              <SplitText text="Is EBS for you?" mode="flip" className="block" />
              <SplitText text="Absolutely," delay={0.25} className="block grad-text" />
              <SplitText text="if you're:" delay={0.45} className="block" />
            </h2>
            <motion.p animate={{ x: [0, 14, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="mt-8 text-sm font-bold tracking-[0.3em] text-white/60 uppercase">
              Keep scrolling →
            </motion.p>
          </div>

          {AUDIENCE.map((_, i) => (
            <Card key={i} i={i} p={scrollYProgress} />
          ))}

          <div className="w-[85vw] shrink-0 pr-5 md:w-[40vw] md:pr-20">
            <p className="font-head text-[clamp(2rem,4.2vw,4rem)] leading-[1] font-extrabold uppercase">
              Essentially, anyone ready to <span className="grad-text">grow</span> and <span className="grad-text">become more.</span>
            </p>
          </div>
        </motion.div>

        <div className="absolute inset-x-5 bottom-8 h-[3px] rounded bg-white/10 md:inset-x-10">
          <motion.div style={{ width: barW }} className="h-full rounded bg-gradient-to-r from-sky to-magenta" />
        </div>
      </div>
    </section>
  );
}
