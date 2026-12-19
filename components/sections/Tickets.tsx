"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PASSES } from "@/lib/data";
import SplitText from "../SplitText";
import Tilt from "../Tilt";
import CountUp from "../CountUp";
import Button from "../Button";
import { XShape } from "../Shapes";

const TONE = {
  light: { card: "bg-white text-navy-900", muted: "text-ink/60", btn: "navy" as const, notch: "bg-navy-950" },
  plum: { card: "bg-gradient-to-br from-navy-800 via-[#3b0f6e] to-plum text-white", muted: "text-white/70", btn: "white" as const, notch: "bg-navy-950" },
  navy: { card: "bg-navy-800 text-white ring-1 ring-white/10", muted: "text-white/70", btn: "sky" as const, notch: "bg-navy-950" },
};

export default function Tickets() {
  return (
    <section id="tickets" className="relative overflow-hidden bg-navy-950 px-5 py-28 text-white md:px-10 md:py-40 grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_0%,rgba(56,182,255,0.25),transparent_70%)]" />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -bottom-40 -left-40 h-[520px] w-[520px] opacity-[0.07]">
        <XShape color="#ffffff" className="h-full w-full" />
      </motion.div>

      <div className="relative mx-auto max-w-[1300px]">
        <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
          <span className="h-px w-10 bg-sky" /> Get your ticket
        </p>
        <h2 className="mb-16 max-w-3xl text-[clamp(2.4rem,5.6vw,5.4rem)] font-extrabold">
          <SplitText text="Choose how you" mode="flip" className="block" />
          <SplitText text="want to evolve." delay={0.25} className="block" charClassName="grad-text" />
        </h2>

        <div className="grid gap-7 md:grid-cols-3">
          {PASSES.map((p, i) => {
            const t = TONE[p.tone];
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 140, rotate: i === 0 ? -8 : i === 2 ? 8 : 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", damping: 17, stiffness: 70, delay: i * 0.15 }}
              >
                <Tilt max={7}>
                  <div className={`relative flex min-h-[560px] flex-col overflow-hidden rounded-[22px] ${t.card}`}>
                    {p.was && (
                      <motion.span
                        animate={{ rotate: [-4, 4, -4] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute top-5 right-5 rounded-full bg-lime px-3 py-1 text-[10px] font-extrabold tracking-widest text-navy-950 uppercase"
                      >
                        Early bird
                      </motion.span>
                    )}
                    <div className="p-8 pb-10">
                      <h3 className="text-2xl font-extrabold md:text-3xl">{p.name}</h3>
                      <p className={`mt-3 max-w-[16rem] text-sm leading-relaxed ${t.muted}`}>{p.blurb}</p>
                    </div>
                    {/* perforation */}
                    <div className="relative">
                      <span className={`absolute -top-3 -left-3 h-6 w-6 rounded-full ${t.notch}`} />
                      <span className={`absolute -top-3 -right-3 h-6 w-6 rounded-full ${t.notch}`} />
                      <div className="mx-5 border-t-2 border-dashed border-current opacity-25" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-8 pt-10">
                      <div>
                        <p className="font-head text-5xl font-extrabold tabular-nums md:text-6xl">
                          <CountUp to={p.price} prefix="₦" />
                        </p>
                        {p.was && <p className={`mt-1 text-lg line-through ${t.muted}`}>₦{p.was.toLocaleString("en-NG")}</p>}
                        <p className={`mt-3 text-sm ${t.muted}`}>{p.note}</p>
                        {!p.was && (
                          <p className={`mt-3 flex items-start gap-2 text-sm ${t.muted}`}>
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" />
                            Entry to the summit
                          </p>
                        )}
                        {p.was && (
                          <p className={`mt-3 text-sm ${t.muted}`}>What this pass includes will be announced by the organizers.</p>
                        )}
                      </div>
                      <div className="mt-8">
                        <Button href={`/register?pass=${p.name.split(" ")[0].toLowerCase()}`} variant={t.btn} className="w-full justify-between">
                          {p.cta}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
