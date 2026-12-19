"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import ScrollWords from "../ScrollWords";
import { DiamondShape, XShape } from "../Shapes";

export default function Intro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-mist px-5 pt-36 pb-28 md:px-10 md:pt-44 md:pb-40 grid-bg-light">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 h-56 w-56 opacity-[0.12]">
        <XShape color="#0b1050" className="h-full w-full" />
      </motion.div>
      <div className="absolute bottom-16 left-[6%] h-20 w-12 animate-float opacity-70">
        <DiamondShape className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-6 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
          <span className="h-px w-10 bg-magenta" />
          Just in case you&apos;re wondering...
        </motion.div>
        <ScrollWords
          text="WHAT IS EVOLVE BUSINESS SUMMIT (EBS) ALL ABOUT?"
          className="font-head text-[clamp(2.4rem,7vw,6.4rem)] leading-[0.95] font-extrabold uppercase"
        />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-10 flex items-center gap-4 text-lg font-medium text-ink/70 md:text-xl">
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ duration: 1.4, repeat: Infinity }} className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white">
            <ArrowDown className="h-5 w-5" />
          </motion.span>
          Here&apos;s everything you need to know.
        </motion.div>
      </div>
    </section>
  );
}
