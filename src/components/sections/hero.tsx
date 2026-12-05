import Link from "next/link";
import { motion } from "framer-motion";

import HeroPoster from "@/components/art/hero-poster";
import RotatingBadge from "@/components/art/rotating-badge";
import { StarGlyph } from "@/components/art/shapes";
import { ArrowIcon, PinIcon } from "@/components/ui/icons";
import { EASE } from "@/components/ui/reveal";

const LINES = [
  { text: "I build warm," },
  { text: "reliable", accent: true },
  { text: "backends for" },
  { text: "busy apps." },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-cozy relative grid items-center gap-14 pb-24 pt-8 sm:pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:pb-28">
        <div>
          <motion.p
            {...fadeUp(0.1)}
            className="sticker -rotate-2 bg-[#F0D896] text-lg"
          >
            <StarGlyph className="mr-2 h-3.5 w-3.5 text-[#A4441A]" />
            Hello, I&apos;m Hari
          </motion.p>

          <h1 className="mt-6 text-[3.6rem] leading-[0.88] xs:text-[4.2rem] sm:text-[5.5rem] xl:text-[6.4rem]">
            {LINES.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${line.accent ? "grunge text-orange" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.85,
                    ease: EASE,
                    delay: 0.2 + i * 0.1,
                  }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...fadeUp(0.65)}
            className="mt-6 max-w-lg text-lg text-ink-soft sm:text-xl"
          >
            I&apos;m a{" "}
            <strong className="text-ink">Node.js developer at OZRIT</strong> in
            Hyderabad. I build REST APIs, payment flows, and real-time features
            with Node.js, Express, and React, for fintech, ride-booking, and
            invoice products.
          </motion.p>

          <motion.div
            {...fadeUp(0.8)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/#work" className="btn-primary group">
              See my work
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/#contact" className="btn-secondary">
              Say hello
            </Link>
          </motion.div>

          <motion.p
            {...fadeUp(0.95)}
            className="mt-8 flex items-center gap-2 text-sm font-bold text-ink-soft"
          >
            <PinIcon className="h-4 w-4 text-rust" />
            Hyderabad, India · Open to remote work
          </motion.p>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <HeroPoster />
          <motion.div
            initial={{ scale: 0, rotate: -120 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{
              type: "spring",
              stiffness: 160,
              damping: 14,
              delay: 1.3,
            }}
            className="absolute -right-2 -top-6 w-24 sm:-left-8 sm:-top-4 sm:right-auto sm:w-36"
          >
            <RotatingBadge
              id="badge-freelance"
              text="OPEN FOR FREELANCE ✦ MVPs ✦ APIs ✦ FIXES ✦ "
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
