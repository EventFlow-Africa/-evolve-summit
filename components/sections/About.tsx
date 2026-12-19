"use client";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import ParticleField from "../ParticleField";
import SplitText from "../SplitText";
import ScrollWords from "../ScrollWords";

/** A glowing geodesic sphere that follows the cursor. */
function Orb() {
  const mx = useSpring(useMotionValue(0), { stiffness: 70, damping: 14 });
  const my = useSpring(useMotionValue(0), { stiffness: 70, damping: 14 });
  const x = useTransform(mx, [-0.5, 0.5], [-30, 30]);
  const y = useTransform(my, [-0.5, 0.5], [-24, 24]);
  const rY = useTransform(mx, [-0.5, 0.5], [-25, 25]);
  const rX = useTransform(my, [-0.5, 0.5], [20, -20]);
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[460px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="absolute inset-[18%] rounded-full border border-magenta/60" animate={{ scale: [1, 2.1], opacity: [0.6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 1, ease: "easeOut" }} />
      ))}
      <motion.div style={{ x, y, rotateX: rX, rotateY: rY, transformPerspective: 800 }} className="absolute inset-[14%]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_28%,#6aa8ff,#1a35ff_45%,#0a0f6e_80%)] shadow-[0_0_120px_20px_rgba(60,80,255,0.55),inset_-20px_-30px_60px_rgba(0,0,0,0.5)]" />
        <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
          <g fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="1.1">
            <circle cx="100" cy="100" r="98" />
            <ellipse cx="100" cy="100" rx="98" ry="38" />
            <ellipse cx="100" cy="100" rx="98" ry="70" />
            <ellipse cx="100" cy="100" rx="38" ry="98" />
            <ellipse cx="100" cy="100" rx="70" ry="98" />
            <path d="M2 100h196M100 2v196" />
            <path d="M30 30 170 170M170 30 30 170" />
          </g>
        </motion.svg>
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.45),transparent_32%)]" />
      </motion.div>
      <motion.div className="absolute inset-[6%] rounded-full border-[6px] border-magenta/60 blur-[1px]" animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} style={{ borderTopColor: "transparent", borderLeftColor: "transparent" }} />
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const big = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"]);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-gradient-to-br from-plum via-[#3a0b6b] to-navy-900 px-5 py-28 text-white md:px-10 md:py-44 noise">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <ParticleField colors={["#d41fc4", "#38b6ff", "#a855f7"]} count={55} link={170} />
      </motion.div>
      <motion.div style={{ x: big }} className="pointer-events-none absolute top-6 left-0 font-head text-[22vw] leading-none font-extrabold whitespace-nowrap text-white/[0.04] uppercase select-none">
        More than an event
      </motion.div>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-[clamp(2.4rem,6.2vw,5.6rem)] font-extrabold">
            <SplitText text="It's more than" mode="drop" className="block" />
            <SplitText text="just another" mode="drop" delay={0.2} className="block" />
            <SplitText text="business event." mode="drop" delay={0.4} className="block" charClassName="grad-text" />
          </h2>
          <ScrollWords
            className="mt-10 max-w-2xl text-xl leading-relaxed font-medium md:text-2xl"
            from="rgba(255,255,255,0.18)"
            to="#ffffff"
            text="EVOLVE Business Summit is a gathering of ambitious minds, entrepreneurs, professionals and industry experts coming together to explore better ways to think, build businesses, recognise opportunities and achieve growth."
          />
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", damping: 14, stiffness: 70, duration: 1 }} className="lg:col-span-5">
          <Orb />
        </motion.div>
      </div>
    </section>
  );
}
