"use client";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronsDown } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import SplitText from "../SplitText";
import Button from "../Button";
import { useReady } from "@/lib/ready";

/** Your hero picture lives at public/images/hero-poster.jpg */
const POSTER = "/images/hero-poster.jpg";

const MASK_RADIAL = "radial-gradient(ellipse 56% 56% at 50% 54%, #000 66%, transparent 100%)";
const MASK_BOTTOM = "linear-gradient(to bottom, #000 0%, #000 82%, transparent 99%)";
/** fades the sides and fully hides the cut-off legs at the bottom of the picture */
const MASK = {
  WebkitMaskImage: `${MASK_RADIAL}, ${MASK_BOTTOM}`,
  maskImage: `${MASK_RADIAL}, ${MASK_BOTTOM}`,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as React.CSSProperties;

const RAINBOW = ["#ff3d9a", "#ff8a1f", "#ffd21f", "#2fe04a", "#1fd6e0", "#38b6ff", "#b26bff"];

/** floating word-pills around the picture */
const PILLS = [
  { t: "Learn", c: "#ff3d9a", pos: "top-[6%] left-[-2%]", rot: -10, d: 1.2 },
  { t: "Grow", c: "#2fe04a", pos: "top-[30%] right-[-3%]", rot: 8, d: 1.4 },
  { t: "Network", c: "#ff8a1f", pos: "bottom-[24%] left-[-4%]", rot: -6, d: 1.6 },
  { t: "Build", c: "#1fd6e0", pos: "bottom-[8%] right-[2%]", rot: 10, d: 1.8 },
];

function Confetti({ go }: { go: boolean }) {
  const bits = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        x: (Math.random() - 0.5) * 1100,
        y: -(180 + Math.random() * 520),
        r: Math.random() * 720 - 360,
        s: 6 + Math.random() * 9,
        c: RAINBOW[i % RAINBOW.length],
        round: i % 3 === 0,
        d: Math.random() * 0.3,
      })),
    []
  );
  if (!go) return null;
  return (
    <div className="pointer-events-none absolute top-[52%] left-1/2 z-30">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{ width: b.s, height: b.round ? b.s : b.s * 0.45, background: b.c, borderRadius: b.round ? 999 : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
          animate={{ x: b.x, y: [0, b.y, b.y + 900], opacity: [1, 1, 0], scale: 1, rotate: b.r }}
          transition={{ duration: 2.6, delay: 0.9 + b.d, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function Badge() {
  return (
    <div className="relative grid h-28 w-28 place-items-center md:h-36 md:w-36">
      <motion.svg viewBox="0 0 200 200" className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
        <defs>
          <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-white text-[11.5px] font-bold tracking-[0.22em] uppercase">
          <textPath href="#circ" textLength="480" lengthAdjust="spacing">Inaugural edition ✦ 2027 ✦ Be in the room ✦</textPath>
        </text>
      </motion.svg>
      <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#ff3d9a] to-[#ff8a1f] shadow-lg md:h-[4.5rem] md:w-[4.5rem]">
        <span className="font-head text-lg font-extrabold text-white md:text-xl">EBS</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const [burst, setBurst] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.1]);

  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const px = useTransform(mx, [-0.5, 0.5], [18, -18]);
  const py = useTransform(my, [-0.5, 0.5], [12, -12]);
  const rotY = useTransform(mx, [-0.5, 0.5], [-7, 7]);
  const rotX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const p2x = useTransform(mx, [-0.5, 0.5], [-34, 34]);
  const p2y = useTransform(my, [-0.5, 0.5], [-24, 24]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen overflow-hidden bg-[#430595] pt-24 noise"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* colourful moving glows */}
      <motion.div
        className="absolute -top-40 -left-40 h-[620px] w-[620px] rounded-full bg-[#ff3d9a]/35 blur-[120px]"
        animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full bg-[#1fd6e0]/25 blur-[120px]"
        animate={{ x: [0, -70, 0], y: [0, -50, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-1/3 h-[420px] w-[420px] rounded-full bg-[#ff8a1f]/15 blur-[120px]"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <Confetti go={ready} key={burst} />

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-[1500px] items-center gap-6 px-5 pb-20 md:px-10 lg:grid-cols-12">
        {/* ---------- picture ---------- */}
        <div
          className="relative z-10 mx-auto w-full max-w-[560px] cursor-pointer lg:order-2 lg:col-span-6 lg:max-w-[min(640px,calc((100vh-9rem)*0.8))]"
          onClick={() => setBurst((n) => n + 1)}
        >
          {PILLS.map((p) => (
            <motion.div key={p.t} style={{ x: p2x, y: p2y }} className={`absolute z-30 ${p.pos}`}>
              <motion.span
                initial={{ scale: 0, rotate: p.rot - 40, opacity: 0 }}
                animate={ready ? { scale: 1, rotate: p.rot, opacity: 1, y: [0, -10, 0] } : {}}
                transition={{
                  scale: { type: "spring", damping: 9, delay: p.d },
                  rotate: { type: "spring", damping: 9, delay: p.d },
                  opacity: { delay: p.d },
                  y: { duration: 3 + p.d, repeat: Infinity, ease: "easeInOut", delay: p.d + 0.6 },
                }}
                whileHover={{ scale: 1.15, rotate: 0 }}
                className="block rounded-full px-4 py-2 text-[11px] font-extrabold tracking-[0.16em] text-white uppercase shadow-[0_10px_30px_-8px_rgba(0,0,0,.5)] ring-2 ring-white/70 md:px-6 md:py-2.5 md:text-sm"
                style={{ background: p.c }}
              >
                {p.t}
              </motion.span>
            </motion.div>
          ))}

          <motion.div style={{ y: photoY, x: px, rotateY: rotY, rotateX: rotX, transformPerspective: 1000 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 80 }}
              animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ type: "spring", damping: 16, stiffness: 70, delay: 0.2 }}
              className="relative aspect-[4/5]"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
                style={MASK}
              >
                <Image
                  src={POSTER}
                  alt="Smiling young entrepreneurs celebrating at EVOLVE Business Summit"
                  fill
                  priority
                  sizes="(min-width:1024px) 45vw, 92vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={ready ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: "spring", delay: 1.9, damping: 10 }}
            className="absolute -bottom-6 left-1/2 z-30 -translate-x-1/2 lg:right-0 lg:left-auto lg:translate-x-0"
          >
            <Badge />
          </motion.div>
        </div>

        {/* ---------- words ---------- */}
        <motion.div style={{ y: textY }} className="z-10 lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-6 flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-white uppercase"
          >
            <motion.span initial={{ width: 0 }} animate={ready ? { width: 40 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="h-[2px] bg-[#ffd21f]" />
            Evolve Business Summit
          </motion.div>

          <h1 className="text-[clamp(2.6rem,7.2vw,6.4rem)] font-extrabold text-white">
            <SplitText text="Building" trigger={ready} delay={0.1} mode="pop" as="span" className="block" />
            <SplitText
              text="Beyond"
              trigger={ready}
              delay={0.45}
              mode="pop"
              as="span"
              className="block"
              charClassName="bg-gradient-to-b from-[#ffd21f] via-[#ff8a1f] to-[#ff3d9a] bg-clip-text text-transparent"
            />
            <SplitText text="Survival" trigger={ready} delay={0.8} mode="pop" as="span" className="block" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
          >
            A full day of practical learning, meaningful conversations and new opportunities with the people shaping Nigeria&apos;s business landscape.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button href="/register" size="lg">
              Join the waitlist
            </Button>
            <Button href="#experience" size="lg" variant="outline" icon={false}>
              Explore the sessions
            </Button>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 2.2 }} className="mt-5 text-xs font-semibold tracking-widest text-white/60 uppercase">
            Tap the picture for a surprise 🎉
          </motion.p>
        </motion.div>
      </div>

      <motion.a
        href="#intro"
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-bold tracking-[0.35em] text-white/70 uppercase md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronsDown className="h-5 w-5 text-[#ffd21f]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
