"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Custom cursor: dot + trailing ring that swells over links/buttons. Desktop (fine pointer) only. */
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 160, damping: 20, mass: 0.5 });
  const [active, setActive] = useState(false);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(!!(e.target as HTMLElement)?.closest?.("a, button, [data-cursor], input, summary"));
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-[200] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference" />
      <motion.div
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed top-0 left-0 z-[199] -ml-5 -mt-5 h-10 w-10 rounded-full border border-white mix-blend-difference"
        animate={{ scale: down ? 0.7 : active ? 1.7 : 1, backgroundColor: active ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </>
  );
}