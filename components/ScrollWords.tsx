"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function Word({ w, i, n, p, from, to }: { w: string; i: number; n: number; p: MotionValue<number>; from: string; to: string }) {
  const start = i / n;
  const end = Math.min(1, start + 1.6 / n);
  const opacity = useTransform(p, [start, end], [0.14, 1]);
  const color = useTransform(p, [start, end], [from, to]);
  const y = useTransform(p, [start, end], [10, 0]);
  return (
    <motion.span style={{ opacity, color, y }} className="mr-[0.25em] inline-block">
      {w}
    </motion.span>
  );
}

/** Words light up one by one as the section scrolls through the viewport. */
export default function ScrollWords({
  text,
  className = "",
  from = "#8b93c9",
  to = "#0b1050",
  offset = ["start 0.85", "end 0.45"] as ["start 0.85", "end 0.45"],
}: {
  text: string;
  className?: string;
  from?: string;
  to?: string;
  offset?: ["start 0.85", "end 0.45"];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} from={from} to={to} />
      ))}
    </p>
  );
}
