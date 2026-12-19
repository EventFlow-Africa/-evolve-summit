"use client";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { setReady } from "@/lib/ready";
import { ChevronShape, DiamondShape, EShape, RingShape, XShape } from "./Shapes";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  const numRef = useRef(0);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        numRef.current = Math.round(v);
        setPct(numRef.current);
      },
      onComplete: () => {
        setReady(true);
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
        }, 150);
      },
    });
    return () => {
      c.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  const shapes = [
    { C: XShape, color: "#2fe04a", x: -150 },
    { C: ChevronShape, color: "#38b6ff", x: -75 },
    { C: EShape, color: "#d41fc4", x: 0 },
    { C: RingShape, color: "#f5a524", x: 75 },
    { C: DiamondShape, color: "#2fe04a", x: 150 },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" className="fixed inset-0 z-[300]" exit={{ transition: { duration: 1.1 } }}>
          {/* two curtains that split open */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-navy-950 grid-bg"
            exit={{ y: "-101%" }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-navy-950 grid-bg"
            exit={{ y: "101%" }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div className="absolute inset-0 grid place-items-center" exit={{ opacity: 0, scale: 1.2 }} transition={{ duration: 0.5 }}>
            <div className="relative flex flex-col items-center gap-10">
              <div className="relative h-20 w-[340px]">
                {shapes.map(({ C, color, x }, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-0 left-1/2 h-16 w-16 -ml-8"
                    initial={{ x: x * 0.2, y: 80, scale: 0, rotate: -180, opacity: 0 }}
                    animate={{ x, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 120, delay: 0.15 + i * 0.12 }}
                  >
                    <motion.div animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.15 }}>
                      <C color={color} className="h-16 w-16" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
              <div className="text-center">
                <p className="font-head text-5xl font-extrabold tracking-tight text-white uppercase tabular-nums">{pct}%</p>
                <p className="mt-2 text-[11px] font-bold tracking-[0.4em] text-sky uppercase">Evolve Business Summit</p>
              </div>
              <div className="h-[3px] w-64 overflow-hidden rounded bg-white/10">
                <motion.div className="h-full bg-gradient-to-r from-sky to-magenta" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
