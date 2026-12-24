"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AUDIENCE, PARTNER_AREAS } from "@/lib/data";
import SplitText from "./SplitText";
import ScrollWords from "./ScrollWords";
import ParticleField from "./ParticleField";
import DeckButton from "./DeckButton";
import WhatsAppButton from "./WhatsAppButton";
import SafeImage from "./SafeImage";
import Tilt from "./Tilt";
import { ChevronShape, DiamondShape, RingShape, XShape } from "./Shapes";

export default function SponsorshipPage() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const banner = useRef<HTMLElement>(null);
  const { scrollYProgress: bp } = useScroll({ target: banner, offset: ["start end", "end start"] });
  const bx = useTransform(bp, [0, 1], ["10%", "-35%"]);

  return (
    <>
      {/* HERO */}
      <section ref={hero} className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-plum px-5 pt-36 pb-24 text-white md:px-10 md:pt-44 md:pb-32 grid-bg noise">
        <ParticleField count={50} />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.p initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="mb-6 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
              <span className="h-px w-10 bg-sky" /> Sponsorship
            </motion.p>
            <h1 className="text-[clamp(2.4rem,5.6vw,5.4rem)] font-extrabold">
              <SplitText text="Partner with us." className="block" mode="flip" trigger />
              <SplitText text="Create meaningful" className="block" delay={0.25} trigger />
              <SplitText text="impact." className="block" delay={0.5} charClassName="grad-text" trigger />
            </h1>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
              EVOLVE Business Summit provides an opportunity for organizations, brands, businesses and individuals to connect with an ambitious audience and support business development.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-9">
              <div className="flex flex-wrap items-start gap-4">
                <DeckButton size="lg" />
                <WhatsAppButton size="lg" />
              </div>
            </motion.div>
          </motion.div>

          <div className="relative lg:col-span-5">
            <motion.div style={{ rotate: spin }} className="absolute -top-8 -left-6 z-20 h-16 w-16">
              <XShape color="#f5a524" className="h-full w-full drop-shadow-[0_0_24px_rgba(245,165,36,.6)]" />
            </motion.div>
            <div className="absolute top-1/3 -left-10 z-20 h-14 w-9 animate-float">
              <DiamondShape color="#38b6ff" className="h-full w-full" />
            </div>
            <motion.div animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -bottom-8 left-[18%] z-20 h-20 w-20">
              <RingShape color="#d41fc4" className="h-full w-full" />
            </motion.div>
            <motion.div style={{ y: photoY }}>
              <motion.div
                initial={{ clipPath: "inset(0 0 0 100% round 36px 36px 36px 160px)" }}
                animate={{ clipPath: "inset(0 0 0 0% round 36px 36px 36px 160px)" }}
                transition={{ duration: 1.3, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
                className="relative aspect-[4/4.6] overflow-hidden bg-gradient-to-br from-violet via-navy-800 to-sky-deep shadow-[0_30px_100px_-20px_rgba(212,31,196,0.55)]"
              >
                <ChevronShape color="rgba(255,255,255,.12)" className="absolute top-1/2 left-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2" />
                {/* put your photo at public/images/sponsorship.jpg */}
                <SafeImage src="/images/sponsorship.jpg" alt="Guests networking at an EVOLVE Business Summit reception" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP AREAS */}
      <section className="relative bg-white px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
              <span className="h-px w-10 bg-magenta" /> Partnership areas
            </p>
            <h2 className="text-[clamp(2.2rem,4.4vw,4.2rem)] font-extrabold text-ink">
              <SplitText text="Support business" mode="flip" className="block" />
              <SplitText text="growth with us." delay={0.2} className="block" charClassName="grad-text" />
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink/70">
              We welcome partnerships and sponsorship from organizations interested in entrepreneurship, business development, education, innovation and leadership.
            </p>
          </div>
          <ul>
            {PARTNER_AREAS.map((a, i) => (
              <motion.li
                key={a}
                initial={{ opacity: 0, x: 90 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ type: "spring", damping: 20, stiffness: 100, delay: i * 0.08 }}
                className="group relative flex items-center gap-5 overflow-hidden border-t border-ink/10 py-6"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-mist transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative text-xs font-bold tracking-widest text-magenta tabular-nums">0{i + 1}</span>
                <span className="relative text-xl font-bold text-ink transition-transform duration-300 group-hover:translate-x-3 md:text-2xl">{a}</span>
              </motion.li>
            ))}
            <li className="border-t border-ink/10" />
          </ul>
        </div>
      </section>

      {/* WHO YOU'LL REACH */}
      <section className="relative overflow-hidden bg-navy-950 px-5 py-28 text-white md:px-10 md:py-36 grid-bg">
        <div className="absolute inset-0 bg-[radial-gradient(45%_50%_at_85%_20%,rgba(212,31,196,0.25),transparent_70%)]" />
        <div className="relative mx-auto max-w-[1300px]">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
            <span className="h-px w-10 bg-sky" /> Your audience
          </p>
          <h2 className="mb-14 max-w-3xl text-[clamp(2.2rem,4.8vw,4.6rem)] font-extrabold">
            <SplitText text="Connect with an" mode="flip" className="block" />
            <SplitText text="ambitious audience." delay={0.2} className="block" charClassName="grad-text" />
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE.map((a, i) => (
              <motion.div
                key={a.n}
                initial={{ opacity: 0, y: 80, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", damping: 16, stiffness: 80, delay: (i % 3) * 0.12 }}
              >
                <Tilt max={8}>
                  <div className="flex h-full min-h-[200px] flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-7 backdrop-blur">
                    <span className="font-head text-5xl font-extrabold text-white/20">{a.n}</span>
                    <div>
                      <h3 className="text-2xl font-extrabold">{a.title}</h3>
                      <p className="mt-2 text-sm text-white/65">{a.text}</p>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING STATEMENT + DOWNLOAD */}
      <section ref={banner} className="relative overflow-hidden bg-gradient-to-br from-navy-800 via-[#3b0f6e] to-plum px-5 py-28 text-white md:px-10 md:py-40">
        <ParticleField colors={["#38b6ff", "#d41fc4"]} count={45} />
        <motion.div style={{ x: bx }} className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 font-head text-[20vw] leading-none font-extrabold whitespace-nowrap text-white/[0.05] uppercase select-none">
          Partnership · Growth · Impact · Partnership
        </motion.div>
        <div className="relative mx-auto max-w-5xl">
          <ScrollWords
            className="font-head text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1] font-extrabold uppercase"
            from="rgba(255,255,255,0.2)"
            to="#ffffff"
            text="YOUR PARTNERSHIP IS MORE THAN VISIBILITY. IT IS AN OPPORTUNITY TO CONTRIBUTE TO GROWTH."
          />
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12">
            <div className="flex flex-wrap items-start gap-4">
              <DeckButton size="lg" variant="white" />
              <WhatsAppButton size="lg" />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}