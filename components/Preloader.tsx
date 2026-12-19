"use client";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { setReady } from "@/lib/ready";

/** Put your mark at public/images/ebs-mark.png (transparent PNG, dark blue). */
const MARK = "/images/ebs-mark.png";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 2.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => {
        setReady(true);
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
        }, 250);
      },
    });
    return () => {
      c.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" className="fixed inset-0 z-[300]" exit={{ transition: { duration: 1.1 } }}>
          {/* two light curtains that split open */}
          <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-white grid-bg-light" exit={{ y: "-101%" }} transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }} />
          <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-white grid-bg-light" exit={{ y: "101%" }} transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }} />

          <motion.div className="absolute inset-0 grid place-items-center px-6" exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.5 }}>
            <div className="flex flex-col items-center gap-9">
              {/* the mark fills in from left to right as the page loads */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 14, stiffness: 90 }}
                className="relative aspect-[1200/624] w-[min(72vw,440px)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MARK} alt="" className="absolute inset-0 h-full w-full opacity-[0.1]" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MARK} alt="EVOLVE Business Summit" className="absolute inset-0 h-full w-full" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }} />
              </motion.div>

              <div className="text-center">
                <p className="font-head text-4xl font-extrabold text-ink tabular-nums md:text-5xl">{pct}%</p>
                <p className="mt-2 text-[11px] font-bold tracking-[0.4em] text-sky-deep uppercase">Evolve Business Summit</p>
              </div>
              <div className="h-[3px] w-56 overflow-hidden rounded bg-ink/10 md:w-64">
                <div className="h-full bg-gradient-to-r from-sky to-magenta" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}