"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { FAQ } from "@/lib/data";
import SplitText from "../SplitText";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-white px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
            <span className="h-px w-10 bg-magenta" /> FAQ
          </p>
          <h2 className="text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold text-ink">
            <SplitText text="You may be" mode="flip" className="block" />
            <SplitText text="wondering..." delay={0.2} className="block" charClassName="grad-text" />
          </h2>
        </div>
        <div className="lg:col-span-8">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-ink/10"
              >
                <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className={`text-lg font-bold transition-all duration-300 group-hover:translate-x-2 md:text-xl ${isOpen ? "text-magenta" : "text-ink"}`}>{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 135 : 0, backgroundColor: isOpen ? "#d41fc4" : "#f3f5fc", color: isOpen ? "#fff" : "#0b1050" }} className="grid h-10 w-10 shrink-0 place-items-center rounded-full">
                    <Plus className="h-5 w-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <motion.p initial={{ y: -12 }} animate={{ y: 0 }} className="max-w-2xl pb-7 text-base leading-relaxed text-ink/70">
                        {f.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
