"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { VOLUNTEER_SKILLS } from "@/lib/data";
import SplitText from "../SplitText";
import Button from "../Button";
import { DiamondShape, XShape } from "../Shapes";

export default function Volunteer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const shapeRot = useTransform(scrollYProgress, [0, 1], [0, 300]);

  return (
    <section ref={ref} id="volunteer" className="relative overflow-hidden bg-mist px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1300px] items-center gap-16 lg:grid-cols-2">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <motion.div
            variants={{
              hidden: { clipPath: "inset(0 100% 0 0 round 24px 150px 24px 24px)" },
              visible: { clipPath: "inset(0 0% 0 0 round 24px 150px 24px 24px)", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } },
            }}
            className="relative aspect-[4/3.4] overflow-hidden bg-navy-800 shadow-[0_40px_90px_-30px_rgba(11,16,80,0.5)]"
          >
          <motion.div style={{ y: imgY, scale: 1.18 }} className="absolute inset-0">
            <Image src="/images/volunteer.jpg" alt="EVOLVE volunteers setting up chairs before a session" fill sizes="(min-width:1024px) 45vw, 95vw" className="object-cover" />
          </motion.div>
          </motion.div>
        </motion.div>

        <div className="relative">
          <motion.div style={{ rotate: shapeRot }} className="absolute -top-16 right-0 h-20 w-20 opacity-90 max-lg:hidden">
            <XShape color="#d41fc4" className="h-full w-full" />
          </motion.div>
          <div className="absolute -bottom-14 -left-24 h-16 w-10 animate-float max-lg:hidden">
            <DiamondShape color="#d41fc4" className="h-full w-full" />
          </div>
          <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-magenta uppercase">
            <span className="h-px w-10 bg-magenta" /> Volunteer with EVOLVE
          </p>
          <h2 className="text-[clamp(2.2rem,4.6vw,4.4rem)] font-extrabold text-ink">
            <SplitText text="Be part of the" className="block" mode="flip" />
            <SplitText text="team behind" delay={0.2} className="block" />
            <SplitText text="the experience." delay={0.4} className="block" charClassName="grad-text" />
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
            We&apos;re bringing together passionate, committed and enthusiastic individuals who want to contribute to the success of EVOLVE Business Summit while gaining practical experience along the way.
          </p>
          <p className="mt-8 text-sm font-bold text-ink">As a volunteer, you can gain hands-on experience in:</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {VOLUNTEER_SKILLS.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.3, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", damping: 12, stiffness: 160, delay: 0.1 + i * 0.07 }}
                whileHover={{ y: -5, rotate: i % 2 ? 3 : -3, backgroundColor: "#0b1050", color: "#fff" }}
                className="cursor-default rounded-[4px] bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm"
              >
                {s}
              </motion.span>
            ))}
          </div>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/60">
            Volunteers will have opportunities to work on real projects, contribute to actual event activities and build practical experience that can strengthen their portfolios.
          </p>
          <div className="mt-9">
            <Button href="/volunteer" variant="navy">
              Volunteer with us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
