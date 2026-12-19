"use client";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Button from "./Button";
import { NAV } from "@/lib/data";
import { XShape, ChevronShape, EShape, RingShape } from "./Shapes";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setSolid(v > 40);
  });
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed inset-x-0 top-0 z-[110] flex items-center justify-between px-5 py-3 transition-colors duration-500 md:px-8 ${
          solid && !open ? "bg-navy-900/85 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <Link href="/" data-cursor="logo" aria-label="EVOLVE Business Summit — home">
          <motion.div whileHover={{ scale: 1.05, rotate: -2 }} transition={{ type: "spring", stiffness: 300 }}>
            <Logo />
          </motion.div>
        </Link>
        <div className="flex items-center gap-2 md:gap-3">
          <div className={`flex items-center gap-2 transition-opacity duration-300 md:gap-3 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}>
          <span className="hidden sm:block">
            <Button href="/register" size="sm" variant="sky">
              Join waitlist
            </Button>
          </span>
          <span className="hidden md:block">
            <Button href="/sponsorship" size="sm" variant="outline" icon={false}>
              Become a sponsor
            </Button>
          </span>
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
          >
            <span className="relative block h-3.5 w-6">
              <motion.span className="absolute left-0 h-[2px] w-full bg-white" animate={{ top: open ? 6 : 0, rotate: open ? 45 : 0 }} />
              <motion.span className="absolute top-[6px] left-0 h-[2px] w-full bg-white" animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }} />
              <motion.span className="absolute left-0 h-[2px] w-full bg-white" animate={{ top: open ? 6 : 12, rotate: open ? -45 : 0 }} />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "circle(0px at calc(100% - 44px) 36px)" }}
            animate={{ clipPath: "circle(160% at calc(100% - 44px) 36px)" }}
            exit={{ clipPath: "circle(0px at calc(100% - 44px) 36px)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[105] overflow-y-auto overflow-x-hidden bg-navy-950 bg-gradient-to-br from-navy-950 via-navy-900 to-plum grid-bg"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute -right-32 -bottom-32 h-[480px] w-[480px] opacity-20">
              <XShape color="#38b6ff" className="h-full w-full" />
            </motion.div>
            <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-1/3 right-[12%] h-20 w-20 opacity-80 max-md:hidden">
              <RingShape className="h-full w-full" />
            </motion.div>
            <motion.div animate={{ rotate: [0, 12, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute bottom-[18%] left-[8%] h-16 w-16 opacity-80 max-md:hidden">
              <EShape className="h-full w-full" />
            </motion.div>
            <motion.div animate={{ y: [0, 16, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-[22%] left-[44%] h-12 w-16 opacity-80 max-md:hidden">
              <ChevronShape className="h-full w-full" />
            </motion.div>

            <nav className="relative flex min-h-full flex-col justify-center gap-1 px-8 py-28 md:px-24">
              {NAV.map((n, i) => (
                <div key={n.href + n.label} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%", rotate: 4 }}
                    animate={{ y: 0, rotate: 0, transition: { delay: 0.35 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
                    exit={{ y: "110%", transition: { duration: 0.3 } }}
                  >
                    <Link
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-1 font-head text-[clamp(2rem,6vw,4.5rem)] font-extrabold text-white uppercase transition-all duration-300 hover:translate-x-4 hover:text-sky"
                    >
                      <span className="text-xs font-bold tracking-widest text-magenta tabular-nums">0{i + 1}</span>
                      <span className="group-hover:grad-text">{n.label}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}