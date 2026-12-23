"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SplitText from "../SplitText";
import Tilt from "../Tilt";
import Button from "../Button";
import { DiamondShape, EShape, RingShape, XShape } from "../Shapes";

/** Keynote placeholder portraits (replace the files in public/images with real photos later) */
const KEY_IMG = ["/images/speaker-1.png", "/images/speaker-2.png", "/images/speaker-3.png"];
const KEY_GLOW = ["#38b6ff", "#d41fc4", "#2fe04a"];
const PANEL = [DiamondShape, RingShape, XShape, EShape];

function SpeakerCard({ label, Shape, big, i, img, glow }: { label: string; Shape?: typeof XShape; big?: boolean; i: number; img?: string; glow?: string }) {
  return (
    <Tilt className={`shrink-0 ${big ? "w-full md:w-[30vw] md:max-w-[460px]" : "w-full md:w-[22vw] md:max-w-[330px]"}`}>
      <div className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6 backdrop-blur ${big ? "h-[380px]" : "h-[320px]"}`}>
        <div className="absolute inset-0 grid-bg opacity-60" />
        {img && (
          <>
            <motion.div
              className="absolute top-[12%] left-1/2 h-[70%] w-[80%] -translate-x-1/2 rounded-full blur-3xl"
              style={{ background: glow, opacity: 0.35 }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img}
              alt=""
              className="absolute inset-x-0 bottom-0 h-[88%] w-full object-cover object-top"
              style={{ WebkitMaskImage: "linear-gradient(to bottom,#000 55%,transparent 98%)", maskImage: "linear-gradient(to bottom,#000 55%,transparent 98%)" }}
            />
          </>
        )}
        <span className="relative w-fit rounded-[3px] bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.25em] text-white/80 uppercase">{label}</span>
        {Shape ? (
        <div className={`relative mx-auto ${big ? "h-32 w-32" : "h-24 w-24"}`}>
          {/* soft ground shadow that shrinks and fades as the shape floats up */}
          <motion.div
            animate={{ scaleX: [1, 0.7, 1], opacity: [0.45, 0.2, 0.45] }}
            transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 left-1/2 h-3 w-4/5 -translate-x-1/2 rounded-[50%] bg-black blur-md"
          />
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, i % 2 ? -10 : 10, 0] }}
            transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-full w-full drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]"
          >
            <Shape className="h-full w-full" />
          </motion.div>
        </div>
        ) : (
          <div />
        )}
        <div className="relative">
          <h3 className="text-2xl font-extrabold text-white">To be announced</h3>
          <p className="mt-1 text-sm text-white/60">Speaker details will be shared soon.</p>
        </div>
      </div>
    </Tilt>
  );
}

/** Two rows that travel in opposite directions as you scroll. */
export default function Speakers() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["18%", "-34%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-40%", "12%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);
  // on phones the cards stack vertically instead of sliding sideways
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const set = () => setWide(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <section ref={ref} id="speakers" className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-plum py-28 text-white md:py-40">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase">
          <span className="h-px w-10 bg-sky" /> Speakers
        </p>
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 className="text-[clamp(2.4rem,5.6vw,5.4rem)] font-extrabold">
            <SplitText text="Learn from" className="block" mode="flip" />
            <SplitText text="people who" delay={0.2} className="block" />
            <SplitText text="know the business." delay={0.4} className="block" charClassName="grad-text" />
          </h2>
          <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="max-w-md text-lg text-white/75 lg:justify-self-end">
            We&apos;re bringing together experienced entrepreneurs, business professionals and industry experts to share practical knowledge, valuable insights and lessons from their journeys.
          </motion.p>
        </div>
      </div>

      <motion.div style={wide ? { rotate: rot } : undefined} className="relative mt-16 flex flex-col gap-6">
        <p className="px-5 text-[11px] font-bold tracking-[0.3em] text-white/50 uppercase md:px-10">Keynote speakers</p>
        <motion.div style={wide ? { x: x1 } : undefined} className="flex flex-col gap-6 px-5 md:w-max md:flex-row md:pr-0 md:pl-10">
          {KEY_IMG.map((src, i) => (
            <SpeakerCard key={i} label={`Keynote 0${i + 1}`} img={src} glow={KEY_GLOW[i]} big i={i} />
          ))}
        </motion.div>
        <p className="mt-6 px-5 text-[11px] font-bold tracking-[0.3em] text-white/50 uppercase md:px-10">Panelists</p>
        <motion.div style={wide ? { x: x2 } : undefined} className="flex flex-col gap-6 px-5 md:w-max md:flex-row md:pr-0 md:pl-10">
          {PANEL.map((S, i) => (
            <SpeakerCard key={i} label={`Panelist 0${i + 1}`} Shape={S} i={i + 3} />
          ))}
        </motion.div>
      </motion.div>

      <div className="relative mt-16 px-5 md:px-10 md:mx-auto md:max-w-[1400px]">
        <Button href="#experience" variant="outline" icon={false}>
          Explore the sessions
        </Button>
      </div>
    </section>
  );
}
