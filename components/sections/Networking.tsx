"use client";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Handshake, Network, Radar, Landmark } from "lucide-react";
import { useRef, type ComponentType } from "react";
import { NETWORKING } from "@/lib/data";
import SplitText from "../SplitText";

const ICONS: ComponentType<{ className?: string; strokeWidth?: number }>[] = [Network, Handshake, Radar, Landmark];
const TINTS = ["from-sky to-sky-deep", "from-violet to-magenta", "from-amber to-[#ff7a18]", "from-lime to-[#0fb36a]"];

export default function Networking() {
  const ref = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 22 });
  const dotTop = useTransform(line, [0, 1], ["0%", "100%"]);
  const { scrollYProgress: sec } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const word = useTransform(sec, [0, 1], ["30%", "-45%"]);

  return (
    <section ref={ref} id="networking" className="relative overflow-hidden bg-mist px-5 py-28 md:px-10 md:py-40 grid-bg-light">
      <motion.div style={{ x: word }} className="pointer-events-none absolute top-1/3 left-0 font-head text-[24vw] leading-none font-extrabold whitespace-nowrap text-transparent uppercase select-none [-webkit-text-stroke:2px_rgba(11,16,80,0.07)]">
        Connect · Build · Discover · Connect · Build
      </motion.div>
      <div className="relative mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
              <span className="h-px w-10 bg-magenta" /> The networking experience
            </p>
            <h2 className="text-[clamp(2.2rem,4.8vw,4.6rem)] font-extrabold text-ink">
              <SplitText text="Your next" className="block" mode="flip" />
              <SplitText text="big opportunity" delay={0.2} className="block" charClassName="grad-text" />
              <SplitText text="could start here." delay={0.4} className="block" />
            </h2>
            <p className="mt-8 text-lg font-medium text-ink/70">Beyond the sessions, EBS creates opportunities to:</p>
          </div>
        </div>

        <div ref={list} className="relative lg:col-span-7">
          <div className="absolute top-4 bottom-4 left-[27px] w-[3px] rounded bg-ink/10 md:left-[35px]">
            <motion.div style={{ scaleY: line }} className="h-full origin-top rounded bg-gradient-to-b from-sky via-violet to-magenta" />
            <motion.span style={{ top: dotTop }} className="absolute -left-[7px] h-[17px] w-[17px] -translate-y-1/2 rounded-full bg-magenta shadow-[0_0_0_6px_rgba(212,31,196,0.2)]" />
          </div>
          <div className="flex flex-col gap-8">
            {NETWORKING.map((t, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, rotateX: -70, y: 60, x: i % 2 ? 60 : -20 }}
                  whileInView={{ opacity: 1, rotateX: 0, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: "spring", damping: 18, stiffness: 90 }}
                  whileHover={{ x: 14, scale: 1.02 }}
                  style={{ transformPerspective: 900 }}
                  className="relative ml-16 rounded-3xl bg-white p-7 shadow-[0_20px_60px_-25px_rgba(11,16,80,0.35)] md:ml-24 md:p-9"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1, rotate: [0, 360] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={`absolute top-1/2 -left-[4.6rem] grid h-14 w-14 -translate-y-1/2 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-xl md:-left-[5.9rem] md:h-[70px] md:w-[70px] ${TINTS[i]}`}
                  >
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </motion.span>
                  <span className="text-xs font-bold tracking-[0.3em] text-magenta uppercase">0{i + 1}</span>
                  <p className="mt-2 text-xl leading-snug font-bold text-ink md:text-2xl">{t}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
