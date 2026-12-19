"use client";
import { motion } from "framer-motion";
import ParticleField from "../ParticleField";
import SplitText from "../SplitText";
import Button from "../Button";
import { RingShape } from "../Shapes";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-plum px-5 py-32 text-center text-white md:px-10 md:py-48 grid-bg noise">
      <ParticleField count={80} />
      <motion.div animate={{ y: [0, -24, 0], rotate: [0, 20, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute top-12 left-[6%] h-20 w-20 md:h-28 md:w-28">
        <RingShape color="#38b6ff" className="h-full w-full" />
      </motion.div>
      <motion.div animate={{ scale: [1, 1.5], opacity: [0.5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }} className="absolute top-1/2 left-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-magenta/60" />

      <div className="relative mx-auto max-w-5xl">
        <h2 className="text-[clamp(2.6rem,7vw,6.4rem)] font-extrabold">
          <SplitText text="Don't just watch" mode="drop" className="block" />
          <SplitText text="others evolve." mode="drop" delay={0.2} className="block" />
          <SplitText text="Be part of the" mode="pop" delay={0.5} className="block" charClassName="grad-text" />
          <SplitText text="conversation." mode="pop" delay={0.8} className="block" charClassName="grad-text" />
        </h2>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8 }} className="mx-auto mt-12 max-w-2xl space-y-4">
          <p className="font-head text-2xl font-extrabold text-sky uppercase md:text-3xl">It&apos;s time to evolve.</p>
          <p className="text-lg text-white/80">Join us at the EVOLVE Business Summit.</p>
          <p className="text-lg text-white/80">A room full of ideas. Minds ready to grow. Opportunities waiting to be discovered.</p>
          <p className="text-lg font-bold text-white">Don&apos;t just hear about the opportunities. Be in the room.</p>
          <p className="text-sm text-white/55">Follow us and keep your eyes on this page for more details.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.9, type: "spring" }} className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/register" size="lg">
            Get your ticket
          </Button>
          <Button href="/sponsorship" size="lg" variant="outline" icon={false}>
            Become a sponsor
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
