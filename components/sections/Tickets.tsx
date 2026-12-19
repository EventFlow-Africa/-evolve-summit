"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PASSES } from "@/lib/data";
import SplitText from "../SplitText";
import Tilt from "../Tilt";
import Button from "../Button";
import { XShape } from "../Shapes";

const TONES = [
  { card: "bg-white text-navy-900", muted: "text-ink/65", btn: "navy" as const },
  { card: "bg-gradient-to-br from-navy-800 via-[#3b0f6e] to-plum text-white", muted: "text-white/75", btn: "white" as const },
  { card: "bg-navy-800 text-white ring-1 ring-white/10", muted: "text-white/75", btn: "sky" as const },
];

export default function Tickets() {
  return (
    <section id="tickets" className="relative overflow-hidden bg-navy-950 px-5 py-28 text-white md:px-10 md:py-40 grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_0%,rgba(56,182,255,0.25),transparent_70%)]" />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -bottom-40 -left-40 h-[520px] w-[520px] opacity-[0.07]">
        <XShape color="#ffffff" className="h-full w-full" />
      </motion.div>

      <div className="relative mx-auto max-w-[1300px]">
        <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
          <span className="h-px w-10 bg-sky" /> Tickets opening soon
        </p>
        <div className="mb-16 grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
          <h2 className="max-w-3xl text-[clamp(2.4rem,5.6vw,5.4rem)] font-extrabold">
            <SplitText text="Choose how you" mode="flip" className="block" />
            <SplitText text="want to evolve." delay={0.25} className="block" charClassName="grad-text" />
          </h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="max-w-md text-lg text-white/75 lg:justify-self-end">
            Ticket sales aren&apos;t open yet. Join the waitlist to be among the first to know when they are.
          </motion.p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {PASSES.map((p, i) => {
            const t = TONES[i];
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 140, rotate: i === 0 ? -8 : i === 2 ? 8 : 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", damping: 17, stiffness: 70, delay: i * 0.15 }}
              >
                <Tilt max={7}>
                  <div className={`relative flex min-h-[480px] flex-col overflow-hidden rounded-[22px] p-8 ${t.card}`}>
                    <motion.span
                      animate={{ rotate: [-3, 3, -3] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-5 right-5 rounded-full bg-lime px-3 py-1 text-[10px] font-extrabold tracking-widest text-navy-950 uppercase"
                    >
                      Opening soon
                    </motion.span>
                    <h3 className="mt-6 text-2xl font-extrabold md:text-3xl">{p.name}</h3>
                    <p className={`mt-3 max-w-[18rem] text-sm leading-relaxed ${t.muted}`}>{p.blurb}</p>

                    <div className="my-7 border-t-2 border-dashed border-current opacity-25" />

                    <p className="mb-4 text-[11px] font-bold tracking-[0.25em] uppercase opacity-60">Benefits</p>
                    <ul className="space-y-3">
                      {p.benefits.map((b, bi) => (
                        <motion.li
                          key={b}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + i * 0.1 + bi * 0.08 }}
                          className={`flex items-start gap-3 text-sm ${t.muted}`}
                        >
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-magenta text-white">
                            <Check className="h-3 w-3" strokeWidth={3.5} />
                          </span>
                          {b}
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-10">
                      <Button href={`/register?pass=${p.id}`} variant={t.btn} className="w-full justify-between">
                        Join waitlist
                      </Button>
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