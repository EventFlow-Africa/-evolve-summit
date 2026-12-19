"use client";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useState, type ReactNode } from "react";

/** 3D tilt + moving glare on hover. */
export default function Tilt({ children, className = "", max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const [hover, setHover] = useState(false);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(255,255,255,0.18), transparent 55%)`;
  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        setHover(false);
      }}
    >
      {children}
      <motion.div style={{ background: glare, opacity: hover ? 1 : 0 }} className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300" />
    </motion.div>
  );
}
