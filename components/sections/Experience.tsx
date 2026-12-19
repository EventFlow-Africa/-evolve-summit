"use client";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TOPICS } from "@/lib/data";
import SplitText from "../SplitText";
import Button from "../Button";

function Row({ i, t, onActive }: { i: number; t: string; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });
  useEffect(() => {
    if (active) onActive(i);
  }, [active, i, onActive]);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 120, skewX: -8 }}
      whileInView={{ opacity: 1, x: 0, skewX: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", damping: 20, stiffness: 90 }}
      className="group relative border-t border-white/15 py-8 md:py-11"
    >
      <motion.div animate={{ scaleX: active ? 1 : 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-sky via-violet to-magenta" />
      <div className="flex items-start gap-5 md:gap-10">
        <motion.span animate={{ color: active ? "#38b6ff" : "rgba(255,255,255,0.22)", scale: active ? 1.12 : 1 }} className="w-[4.5rem] shrink-0 origin-left font-head text-4xl font-extrabold tabular-nums md:w-28 md:text-7xl">
          0{i + 1}
        </motion.span>
        <div className="flex-1">
          <h3 className={`text-[clamp(1.5rem,3.1vw,2.7rem)] leading-[1.02] font-extrabold transition-all duration-500 group-hover:translate-x-3 ${active ? "text-white" : "text-white/45"}`}>{t}</h3>
          <p className="mt-3 text-xs font-bold tracking-[0.25em] text-white/40 uppercase">
            Speaker <span className="mx-1 text-magenta">/</span> To be announced
          </p>
        </div>
        <ArrowUpRight className="mt-2 h-7 w-7 shrink-0 -translate-x-3 text-sky opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.6", "end 0.6"] });
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [active, setActive] = useState(0);
  return (
    <section ref={sectionRef} id="experience" className="relative bg-navy-950 px-5 py-28 text-white md:px-10 md:py-40 grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_90%_20%,rgba(212,31,196,0.22),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
              <span className="h-px w-10 bg-sky" /> The experience
            </p>
            <h2 className="text-[clamp(2.2rem,4.6vw,4.4rem)] font-extrabold">
              <SplitText text="Expect more than inspiration." className="block" mode="flip" />
              <SplitText text="Expect practical knowledge." delay={0.35} className="block" charClassName="grad-text" />
            </h2>
            <p className="mt-8 text-lg font-medium text-white/70">Explore ideas and strategies around:</p>

            <div className="mt-10 hidden items-center gap-5 lg:flex">
              <div className="relative h-52 w-[3px] overflow-hidden rounded bg-white/10">
                <motion.div style={{ scaleY: prog }} className="absolute inset-0 origin-top bg-gradient-to-b from-sky to-magenta" />
              </div>
              <div className="relative h-24 w-40 overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.div key={active} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -80, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="font-head text-[6rem] leading-none font-extrabold text-white/90">
                    0{active + 1}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {TOPICS.map((t, i) => (
            <Row key={t} i={i} t={t} onActive={setActive} />
          ))}
          <div className="border-t border-white/15 pt-10">
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-lg text-xl leading-snug font-medium text-white/85">
              Learn from experienced professionals and gain insights you can actually put to work.
            </motion.p>
            <div className="mt-8">
              <Button href="/register">Join waitlist</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
