"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import Magnetic from "./Magnetic";
import { SHAPES } from "./Shapes";

type Variant = "sky" | "outline" | "light" | "navy" | "white" | "ghost-dark";

const styles: Record<Variant, string> = {
  sky: "bg-sky text-navy-950 hover:text-white",
  outline: "border border-white/40 text-white hover:text-navy-950",
  light: "bg-white text-navy-900 hover:text-white",
  navy: "bg-navy-900 text-white hover:text-navy-950",
  white: "bg-white text-navy-900 hover:text-white",
  "ghost-dark": "border border-navy-900/25 text-navy-900 hover:text-white",
};
const fill: Record<Variant, string> = {
  sky: "bg-magenta",
  outline: "bg-white",
  light: "bg-magenta",
  navy: "bg-sky",
  white: "bg-navy-900",
  "ghost-dark": "bg-navy-900",
};
const COLORS = ["#38b6ff", "#d41fc4", "#2fe04a", "#f5a524", "#ffffff"];

export default function Button({
  href,
  children,
  variant = "sky",
  className = "",
  icon = true,
  size = "md",
  sparkle = true,
  disabled,
  download,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  size?: "sm" | "md" | "lg";
  sparkle?: boolean;
  disabled?: boolean;
  download?: boolean;
  external?: boolean;
}) {
  const [bursts, setBursts] = useState<number[]>([]);
  const pad = size === "sm" ? "px-4 py-2.5 text-[11px]" : size === "lg" ? "px-9 py-5 text-sm" : "px-6 py-3.5 text-xs";

  const burst = () => {
    if (!sparkle) return;
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, id]);
    setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 900);
  };

  return (
    <Magnetic strength={disabled ? 0 : 0.3}>
      <Link
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        data-cursor="button"
        onPointerEnter={burst}
        aria-disabled={disabled}
        className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-[3px] font-bold tracking-[0.16em] uppercase transition-colors duration-300 ${pad} ${styles[variant]} ${
          disabled ? "pointer-events-none opacity-60" : ""
        } ${className}`}
      >
        <span className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 ${fill[variant]}`} />
        <span className="relative z-10 overflow-hidden">
          <span className="block transition-transform duration-500 group-hover:-translate-y-full">{children}</span>
          <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0">{children}</span>
        </span>
        {icon && (
          <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={2.6} />
        )}
        <AnimatePresence>
          {bursts.map((id) =>
            Array.from({ length: 9 }).map((_, i) => {
              const a = (i / 9) * Math.PI * 2;
              const S = SHAPES[i % SHAPES.length];
              return (
                <motion.span
                  key={`${id}-${i}`}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                  animate={{ x: Math.cos(a) * 70, y: Math.sin(a) * 38, scale: 1, opacity: 0, rotate: 200 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-3 w-3"
                >
                  <S color={COLORS[i % COLORS.length]} className="h-full w-full" />
                </motion.span>
              );
            })
          )}
        </AnimatePresence>
      </Link>
    </Magnetic>
  );
}