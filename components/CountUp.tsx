"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export default function CountUp({ to, prefix = "", duration = 1.8 }: { to: number; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = prefix + Math.round(v).toLocaleString("en-NG")),
    });
    return () => c.stop();
  }, [inView, to, prefix, duration]);
  return <span ref={ref}>{prefix}0</span>;
}
