"use client";
import { motion, type Variants } from "framer-motion";
import { createElement } from "react";

type Props = {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  /** when provided, animation is driven by this flag instead of scroll-into-view */
  trigger?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
  mode?: "rise" | "drop" | "flip" | "pop";
};

const make = (mode: NonNullable<Props["mode"]>): Variants => {
  const hidden =
    mode === "drop"
      ? { y: "-120%", rotate: -10, opacity: 0 }
      : mode === "flip"
      ? { rotateX: -90, y: "40%", opacity: 0 }
      : mode === "pop"
      ? { scale: 0, rotate: -25, opacity: 0 }
      : { y: "115%", rotate: 9, opacity: 0 };
  return {
    hidden,
    visible: (i: number) => ({
      y: 0,
      rotate: 0,
      rotateX: 0,
      scale: 1,
      opacity: 1,
      transition: { type: "spring", damping: 17, stiffness: 150, delay: i },
    }),
  };
};

/** Character-by-character masked text reveal (rise / drop / flip / pop). */
export default function SplitText({
  text,
  className = "",
  charClassName = "",
  delay = 0,
  stagger = 0.028,
  trigger,
  as = "span",
  mode = "rise",
}: Props) {
  const variants = make(mode);
  const words = text.split(" ");
  let idx = 0;
  const drive =
    trigger === undefined
      ? { whileInView: "visible", viewport: { once: true, amount: 0.5 } }
      : { animate: trigger ? "visible" : "hidden" };

  return createElement(
    as,
    { className, "aria-label": text },
    <motion.span initial="hidden" {...drive} className="inline" aria-hidden style={{ perspective: 600 }}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom whitespace-nowrap">
          {w.split("").map((c, ci) => {
            const i = delay + idx++ * stagger;
            return (
              <motion.span key={ci} custom={i} variants={variants} className={`inline-block origin-bottom ${charClassName}`}>
                {c}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}
