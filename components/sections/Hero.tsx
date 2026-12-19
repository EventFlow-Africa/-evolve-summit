"use client";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronsDown } from "lucide-react";
import { useRef } from "react";
import ParticleField from "../ParticleField";
import SplitText from "../SplitText";
import Button from "../Button";
import { ChevronShape, DiamondShape, EShape, RingShape, XShape } from "../Shapes";
import { useReady } from "@/lib/ready";

function Badge() {
  return (
    <div className="relative grid h-32 w-32 place-items-center md:h-40 md:w-40">
      <motion.svg viewBox="0 0 200 200" className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
        <defs>
          <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-white text-[11.5px] font-bold tracking-[0.22em] uppercase">
          <textPath href="#circ" textLength="480" lengthAdjust="spacing">Inaugural edition ✦ 2027 ✦ Be in the room ✦</textPath>
        </text>
      </motion.svg>
      <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-sky to-magenta md:h-20 md:w-20">
        <span className="font-head text-xl font-extrabold text-white md:text-2xl">EBS</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.1]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 220]);

  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });
  const l1x = useTransform(mx, [-0.5, 0.5], [-40, 40]);
  const l1y = useTransform(my, [-0.5, 0.5], [-30, 30]);
  const l2x = useTransform(mx, [-0.5, 0.5], [30, -30]);
  const l2y = useTransform(my, [-0.5, 0.5], [22, -22]);
  const px = useTransform(mx, [-0.5, 0.5], [14, -14]);
  const py = useTransform(my, [-0.5, 0.5], [10, -10]);
  const rotY = useTransform(mx, [-0.5, 0.5], [-5, 5]);
  const rotX = useTransform(my, [-0.5, 0.5], [4, -4]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen overflow-hidden bg-navy-950 pt-24 grid-bg noise"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_40%,rgba(212,31,196,0.28),transparent_70%),radial-gradient(50%_50%_at_10%_90%,rgba(56,182,255,0.18),transparent_70%)]" />
      <ParticleField count={70} />

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-[1500px] items-center gap-8 px-5 pb-20 md:px-10 lg:grid-cols-12">
        <motion.div style={{ y: textY, opacity: fade }} className="z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-6 flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-sky uppercase"
          >
            <motion.span initial={{ width: 0 }} animate={ready ? { width: 40 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="h-px bg-sky" />
            Evolve Business Summit
            <span className="rounded-[2px] border border-white/25 px-2 py-1 text-white">Inaugural Edition</span>
          </motion.div>

          <h1 className="text-[clamp(3.4rem,10.5vw,9.5rem)] leading-[0.88] font-extrabold text-white">
            <SplitText text="Building" trigger={ready} delay={0.1} mode="rise" as="span" className="block" />
            <SplitText text="Beyond" trigger={ready} delay={0.45} mode="flip" as="span" className="block" charClassName="grad-text" />
            <SplitText text="Survival" trigger={ready} delay={0.8} mode="rise" as="span" className="block" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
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
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[560px] lg:col-span-5">
          {/* decorative shapes at different parallax depths */}
          <motion.div style={{ x: l1x, y: l1y }} className="absolute -top-8 -right-2 z-20 h-20 w-20">
            <motion.div style={{ rotate: spin }} className="animate-float">
              <XShape color="#f5a524" className="h-full w-full drop-shadow-[0_0_24px_rgba(245,165,36,.6)]" />
            </motion.div>
          </motion.div>
          <motion.div style={{ x: l2x, y: l2y }} className="absolute top-8 -left-10 z-20 h-12 w-8">
            <div className="animate-float-slow">
              <DiamondShape color="#2fe04a" className="h-full w-full drop-shadow-[0_0_20px_rgba(47,224,74,.7)]" />
            </div>
          </motion.div>
          <motion.div style={{ x: l1x, y: l2y }} className="absolute bottom-10 -left-12 z-20 h-24 w-24">
            <div className="animate-float">
              <EShape color="#38b6ff" className="h-full w-full" />
            </div>
          </motion.div>
          <motion.div style={{ x: l2x, y: l1y }} className="absolute right-4 -bottom-6 z-20 h-14 w-14">
            <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2.4, repeat: Infinity }}>
              <RingShape color="#d41fc4" className="h-full w-full" />
            </motion.div>
          </motion.div>
          <motion.div style={{ x: l2x, y: l2y }} className="absolute top-1/2 -right-10 z-20 h-10 w-14">
            <div className="animate-float-slow">
              <ChevronShape color="#38b6ff" className="h-full w-full" />
            </div>
          </motion.div>

          <motion.div style={{ y: photoY, x: px, rotateY: rotY, rotateX: rotX, transformPerspective: 1000 }}>
            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0% round 36px 36px 150px 36px)" }}
              animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 36px 36px 150px 36px)" } : {}}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              className="relative aspect-[4/4.5] overflow-hidden bg-navy-800 shadow-[0_30px_120px_-20px_rgba(212,31,196,0.6)]"
            >
              <motion.div style={{ scale: photoScale }} className="absolute inset-0">
                <motion.div initial={{ scale: 1.5 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} className="h-full w-full">
                  <Image src="/images/hero.jpg" alt="A delegate smiling during a session at EVOLVE Business Summit" fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-magenta/10" />
              <motion.div
                className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-sky/25 to-transparent"
                animate={{ top: ["-20%", "110%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={ready ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: "spring", delay: 1.6, damping: 10 }}
            className="absolute -bottom-12 left-1/2 z-30 -translate-x-1/2 lg:-bottom-14 lg:left-auto lg:right-[-3rem] lg:translate-x-0"
          >
            <Badge />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#intro"
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-bold tracking-[0.35em] text-white/60 uppercase md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronsDown className="h-5 w-5 text-sky" />
        </motion.span>
      </motion.a>
    </section>
  );
}