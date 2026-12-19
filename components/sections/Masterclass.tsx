"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SplitText from "../SplitText";
import Tilt from "../Tilt";
import Button from "../Button";
import { ChevronShape, DiamondShape, EShape, RingShape, XShape } from "../Shapes";

const CLASSES = [
  {
    n: "01",
    title: "Business Structures & Systems",
    text: "Learn how to build the structures, processes, and systems that help businesses operate effectively and grow sustainably.",
    bg: "from-navy-900 to-navy-800",
    art: (
      <>
        <EShape color="#38b6ff" className="absolute bottom-4 left-5 h-24 w-24" />
        <DiamondShape color="#f5a524" className="absolute top-4 right-16 h-14 w-9 animate-float-slow" />
      </>
    ),
  },
  {
    n: "02",
    title: "Sales & Marketing",
    text: "Explore practical strategies for attracting customers, communicating value, improving conversions, and growing revenue.",
    bg: "from-violet to-magenta",
    art: (
      <>
        <ChevronShape color="#ffffff" className="absolute bottom-5 left-6 h-16 w-24" />
        <ChevronShape color="#ffffff" className="absolute bottom-5 left-28 h-10 w-16 opacity-50" />
        <XShape color="#f5a524" className="absolute top-4 right-6 h-14 w-14 animate-float" />
      </>
    ),
  },
  {
    n: "03",
    title: "Leveraging Artificial Intelligence",
    text: "Discover how to use AI tools and workflows to improve productivity, streamline operations, and unlock new business opportunities.",
    bg: "from-sky to-sky-deep",
    art: (
      <>
        <RingShape color="#04072b" className="absolute -right-6 -bottom-8 h-36 w-36" />
        <DiamondShape color="#ffffff" className="absolute top-4 left-6 h-14 w-9 animate-float-slow" />
        <XShape color="#2fe04a" className="absolute bottom-6 left-1/3 h-8 w-8 animate-float" />
      </>
    ),
  },
];

export default function Masterclass() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // each card slides sideways at a different speed as you scroll down
  const x1 = useTransform(scrollYProgress, [0, 0.5], [-160, 0]);
  const x2 = useTransform(scrollYProgress, [0, 0.5], [0, 0]);
  const x3 = useTransform(scrollYProgress, [0, 0.5], [160, 0]);
  const xs = [x1, x2, x3];
  const word = useTransform(scrollYProgress, [0, 1], ["10%", "-60%"]);

  return (
    <section ref={ref} id="masterclass" className="relative overflow-hidden bg-mist px-5 py-28 md:px-10 md:py-36">
      <motion.div style={{ x: word }} className="pointer-events-none absolute top-10 left-0 font-head text-[16vw] leading-none font-extrabold whitespace-nowrap text-ink/[0.04] uppercase select-none">
        Masterclass Masterclass Masterclass
      </motion.div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
              <span className="h-px w-10 bg-magenta" /> Evolve Masterclass
            </p>
            <h2 className="text-[clamp(2.2rem,4.8vw,4.6rem)] font-extrabold text-ink">
              <SplitText text="Practical knowledge." className="block" mode="flip" />
              <SplitText text="Real-world skills." delay={0.25} className="block" mode="flip" />
              <SplitText text="Better business decisions." delay={0.5} className="block" charClassName="grad-text" mode="flip" />
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-lg leading-relaxed text-ink/70"
          >
            Evolve Masterclass features practical training sessions covering relevant topics that help entrepreneurs, professionals, and business owners build better businesses and stay ahead in a changing business environment.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {CLASSES.map((c, i) => (
            <motion.div key={c.n} style={{ x: xs[i] }}>
              <motion.div
                initial={{ opacity: 0, y: 80, rotate: i === 0 ? -3 : i === 2 ? 3 : 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", damping: 18, stiffness: 70, delay: i * 0.12 }}
                className="h-full"
              >
                <Tilt max={7} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-[6px] bg-white shadow-[0_24px_60px_-24px_rgba(11,16,80,0.35)]">
                    <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${c.bg}`}>
                      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">{c.art}</div>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">Masterclass {c.n}</p>
                      <h3 className="mt-3 text-xl font-extrabold text-ink md:text-2xl">{c.title}</h3>
                      <p className="mt-3 flex-1 leading-relaxed text-ink/65">{c.text}</p>
                      <span className="mt-6 h-[3px] w-10 rounded bg-gradient-to-r from-sky to-magenta transition-all duration-500 group-hover:w-24" />
                    </div>
                  </article>
                </Tilt>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <Button href="/register" size="lg" variant="navy">
            Join the waitlist
          </Button>
        </div>
      </div>
    </section>
  );
}
