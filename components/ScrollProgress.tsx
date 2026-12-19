"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[120] h-[3px] origin-left bg-gradient-to-r from-sky via-violet to-magenta"
    />
  );
}
