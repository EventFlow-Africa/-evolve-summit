"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Logo from "./Logo";

const EXPLORE = [
  ["Home", "/"],
  ["About EBS", "/#about"],
  ["Speakers", "/#speakers"],
  ["Experience", "/#experience"],
];
const INVOLVED = [
  ["Get your ticket", "/register"],
  ["Sponsorship", "/sponsorship"],
  ["Volunteer", "/volunteer"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 px-5 pt-24 text-white md:px-10 grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_100%,rgba(212,31,196,0.25),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-[1300px] gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="scale-125 origin-left" />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-white/65">
            A business and personal development gathering equipping entrepreneurs, professionals and ambitious individuals to think strategically, identify opportunities and build successful ventures in Nigeria.
          </p>
          <p className="mt-6 text-sm text-white/65">
            Organized by <span className="font-bold text-white">Blue Horizon Organization</span>
          </p>
        </div>
        {[
          ["Explore", EXPLORE],
          ["Get involved", INVOLVED],
        ].map(([title, links]) => (
          <div key={title as string} className="md:col-span-3 lg:col-span-3">
            <p className="mb-5 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">{title as string}</p>
            <ul className="space-y-3">
              {(links as string[][]).map(([l, h]) => (
                <li key={l}>
                  <Link href={h} className="group relative inline-block text-sm text-white/75 transition-colors hover:text-white">
                    {l}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-magenta transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mt-20 select-none">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.07 }}
          className="flex justify-center overflow-hidden font-head text-[clamp(4rem,21vw,19rem)] leading-[0.8] font-extrabold uppercase"
          aria-hidden
        >
          {"EVOLVE".split("").map((c, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { y: "100%", opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 14, stiffness: 90 } } }}
              whileHover={{ y: -20, color: "#d41fc4" }}
              className="outline-text inline-block [--stroke:rgba(255,255,255,0.28)]"
            >
              {c}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <div className="relative flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-[11px] tracking-[0.2em] text-white/50 uppercase md:flex-row">
        <span>Evolve Business Summit — Building Beyond Survival</span>
        <span>© 2026 Blue Horizon Organization. All rights reserved.</span>
        <motion.a href="#top" whileHover={{ y: -4 }} className="flex items-center gap-2 text-white/80 hover:text-sky">
          Back to top <ArrowUp className="h-4 w-4" />
        </motion.a>
      </div>
    </footer>
  );
}
