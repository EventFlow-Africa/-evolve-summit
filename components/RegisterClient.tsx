"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { PASSES, SHOW_PASS_SELECTION, WAITLIST_FORM_PASS_PARAM, WAITLIST_FORM_URL } from "@/lib/data";
import SplitText from "./SplitText";
import ParticleField from "./ParticleField";
import { SHAPES } from "./Shapes";

function formUrl(passName: string) {
  if (!WAITLIST_FORM_PASS_PARAM) return WAITLIST_FORM_URL;
  try {
    const u = new URL(WAITLIST_FORM_URL);
    u.searchParams.set(WAITLIST_FORM_PASS_PARAM, passName);
    return u.toString();
  } catch {
    return WAITLIST_FORM_URL;
  }
}

function EmbeddedForm({ url, title }: { url: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div>
      <div className="relative overflow-hidden rounded-[6px] bg-white">
        {!loaded && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-white text-ink/60">
            <span className="flex items-center gap-2 text-sm font-medium">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading form…
            </span>
          </div>
        )}
        <iframe src={url} title={title} onLoad={() => setLoaded(true)} loading="lazy" className="block h-[700px] w-full border-0" />
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-sky underline underline-offset-4">
        Form not loading? Open it in a new tab <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default function RegisterClient() {
  const q = useSearchParams().get("pass");
  const [selected, setSelected] = useState<string | null>(PASSES.some((p) => p.id === q) ? q : null);
  const pass = PASSES.find((p) => p.id === selected);
  const S = SHAPES[0];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-plum px-5 pt-40 pb-24 text-white md:px-10 md:pt-48 md:pb-28 grid-bg">
        <ParticleField count={45} />
        <div className="relative mx-auto max-w-[1300px]">
          <motion.p initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="mb-6 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
            <span className="h-px w-10 bg-sky" /> Tickets and waitlist
          </motion.p>
          <h1 className="text-[clamp(2.4rem,7vw,6.2rem)] font-extrabold">
            <SplitText text="Your next level" className="block" mode="flip" trigger />
            <SplitText text="starts here." className="block" delay={0.3} charClassName="grad-text" trigger />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-8 text-lg text-white/80 md:text-xl">
            EVOLVE Business Summit · March 2027 · Nigeria
          </motion.p>
        </div>
      </section>

      {!SHOW_PASS_SELECTION && (
        <section className="relative bg-mist px-5 py-16 md:px-10 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 80, delay: 0.4 }}
            className="mx-auto max-w-3xl overflow-hidden rounded-[10px] bg-navy-900 p-6 text-white shadow-[0_30px_80px_-30px_rgba(11,16,80,0.7)] md:p-10"
          >
            <h2 className="text-2xl font-extrabold md:text-3xl">Join the waitlist</h2>
            <p className="mt-3 text-white/75">Ticket sales are not open yet. Fill in the form and you&apos;ll be among the first to hear when they open.</p>
            <div className="my-6 h-px bg-white/15" />
            <EmbeddedForm url={WAITLIST_FORM_URL} title="Join the EVOLVE Business Summit waitlist" />
            <p className="mt-6 text-xs leading-relaxed text-white/55">
              Joining the waitlist doesn&apos;t reserve a ticket and doesn&apos;t require any payment. We&apos;ll only use your details to tell you when ticket sales open.
            </p>
          </motion.div>
          <div className="mx-auto mt-8 max-w-3xl">
            <Link href="/" className="text-lg font-bold text-violet underline decoration-magenta decoration-2 underline-offset-4 transition-colors hover:text-magenta">
              Back to home
            </Link>
          </div>
        </section>
      )}

      {SHOW_PASS_SELECTION && (
      <section className="relative bg-mist px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1300px] items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* 1. choose pass */}
          <div>
            <h2 className="mb-8 text-2xl font-extrabold text-ink md:text-3xl">1. Choose your pass</h2>
            <div role="radiogroup" aria-label="Choose your pass" className="space-y-5">
              {PASSES.map((p, i) => {
                const on = selected === p.id;
                return (
                  <motion.label
                    key={p.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", damping: 18, stiffness: 100, delay: 0.3 + i * 0.12 }}
                    whileHover={{ x: 8 }}
                    className={`relative block cursor-pointer overflow-hidden rounded-[10px] border bg-white p-6 shadow-sm transition-colors md:p-8 ${on ? "border-magenta ring-2 ring-magenta/30" : "border-ink/10 hover:border-ink/30"}`}
                  >
                    <input type="radio" name="pass" value={p.id} checked={on} onChange={() => setSelected(p.id)} className="sr-only" />
                    <motion.span className="absolute inset-y-0 left-0 w-1.5 origin-top bg-gradient-to-b from-sky to-magenta" animate={{ scaleY: on ? 1 : 0 }} />
                    <div className="flex items-start gap-5">
                      <span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${on ? "border-magenta bg-magenta" : "border-ink/25"}`}>
                        <AnimatePresence>
                          {on && (
                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                              <Check className="h-3.5 w-3.5 text-white" strokeWidth={4} />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                      <div className="flex-1">
                        <h3 className="text-xl font-extrabold text-ink md:text-2xl">{p.name}</h3>
                        <p className="mt-2 max-w-lg text-ink/65">{p.blurb}</p>
                        <p className="mt-5 text-[11px] font-bold tracking-[0.25em] text-ink/45 uppercase">Benefits</p>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {p.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2.5 text-sm text-ink/75">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" strokeWidth={3} />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.label>
                );
              })}
            </div>
          </div>

          {/* 2. review & join */}
          <div className="lg:sticky lg:top-28">
            <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", damping: 20, stiffness: 80, delay: 0.5 }} className="relative overflow-hidden rounded-[10px] bg-navy-900 p-7 text-white shadow-[0_30px_80px_-30px_rgba(11,16,80,0.7)] md:p-9">
              <div className="absolute -top-10 -right-10 h-40 w-40 animate-spin-slow opacity-10">
                <S color="#ffffff" className="h-full w-full" />
              </div>
              <h2 className="relative text-2xl font-extrabold md:text-3xl">2. Review and continue</h2>
              <div className="relative my-6 h-px bg-white/15" />

              <div className="relative">
                {pass ? (
                  <motion.div key={pass.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
                    <p className="text-[11px] font-bold tracking-[0.25em] text-sky uppercase">Selected pass</p>
                    <p className="mt-1 text-xl font-extrabold">{pass.name}</p>
                  </motion.div>
                ) : (
                  <p className="mb-6 text-lg text-white/80">Select a pass to see your summary.</p>
                )}

                <div className="mb-6 rounded-[3px] border border-white/15 p-5">
                  <p className="font-bold">Ticket sales are not open yet.</p>
                  <p className="mt-1.5 text-white/75">Join the waitlist and you&apos;ll be among the first to hear when they open.</p>
                </div>

                {pass && <EmbeddedForm key={pass.id} url={formUrl(pass.name)} title={`Join the waitlist for the ${pass.name}`} />}

                <p className="mt-6 text-xs leading-relaxed text-white/55">
                  Joining the waitlist doesn&apos;t reserve a ticket and doesn&apos;t require any payment. We&apos;ll only use your details to tell you when ticket sales open.
                </p>
              </div>
            </motion.div>
            <Link href="/#tickets" className="mt-8 inline-block text-lg font-bold text-violet underline decoration-magenta decoration-2 underline-offset-4 transition-colors hover:text-magenta">
              Back to ticket details
            </Link>
          </div>
        </div>
      </section>
      )}
    </>
  );
}