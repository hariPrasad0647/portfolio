import { MouseEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";

import { EASE_OUT_EXPO, ENTER_DELAY } from "@/animation/motion";
import FitText from "@/components/ui/fit-text";
import Magnetic from "@/components/ui/magnetic";
import RollText from "@/components/ui/roll-text";
import SplitText from "@/components/ui/split-text";
import { useUI } from "@/context/ui-context";
import { useLocalTime } from "@/hooks/useLocalTime";

const FOCUS = [
  "secure payment flows",
  "analytics dashboards",
  "role-based access",
  "booking systems",
];

function WordRotator({ play }: { play: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(
      () => setI((v) => (v + 1) % FOCUS.length),
      2400,
    );
    return () => window.clearInterval(id);
  }, [play]);

  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={FOCUS[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="whitespace-nowrap text-accent"
        >
          {FOCUS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Circular text badge that spins slowly and jumps to the work section. */
function SpinBadge() {
  return (
    <a
      href="#work"
      aria-label="Scroll to selected work"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="group relative inline-flex h-[0.62em] w-[0.62em] shrink-0 items-center justify-center"
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full animate-spin-slow"
      >
        <defs>
          <path
            id="badge-circle"
            d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-foreground font-mono text-[9.5px] uppercase tracking-[0.2em]">
          <textPath href="#badge-circle">
            Software Developer • Full Stack •{" "}
          </textPath>
        </text>
      </svg>
      <span className="flex h-1/2 w-1/2 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:scale-110">
        <ArrowDownIcon className="h-1/2 w-1/2 transition-transform duration-500 group-hover:translate-y-0.5" />
      </span>
    </a>
  );
}

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay, ease: EASE_OUT_EXPO },
  },
});

export default function Hero() {
  const { ready, openContact } = useUI();
  const time = useLocalTime();
  const ref = useRef<HTMLElement>(null);

  // Spotlight that follows the pointer over the grid
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const mask = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, black, transparent 75%)`;
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  // Content drifts and fades as you scroll past
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const state = ready ? "show" : "hidden";

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-28 sm:pb-14"
    >
      {/* Background: faint grid + pointer spotlight + glow */}
      <div
        aria-hidden
        className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <motion.div
        aria-hidden
        className="bg-grid-accent absolute inset-0"
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      />
      <div
        aria-hidden
        className="absolute -right-40 top-1/4 h-[40rem] w-[40rem] rounded-full bg-accent/20 blur-[140px]"
      />

      <motion.div style={{ y, opacity }} className="container-x relative">
        {/* Top meta row */}
        <motion.div
          variants={fadeUp(ENTER_DELAY)}
          initial="hidden"
          animate={state}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-12"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/60 px-4 py-2 text-xs font-medium backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for new opportunities
          </span>
          <span className="eyebrow">
            Hyderabad, IN —{" "}
            <span className="text-foreground">{time ?? "--:--:--"}</span> IST
          </span>
        </motion.div>

        {/* Name */}
        <h1 className="font-display text-[12vw] font-extrabold uppercase leading-[0.84] tracking-[-0.045em]">
          <FitText max={300}>
            <span className="block">
              <SplitText text="Hari" play={ready} delay={ENTER_DELAY} />
            </span>
            <span className="flex items-center justify-end gap-[0.12em]">
              <motion.span
                initial={{ scale: 0, rotate: -120 }}
                animate={
                  ready ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -120 }
                }
                transition={{
                  duration: 1.2,
                  delay: ENTER_DELAY + 0.5,
                  ease: EASE_OUT_EXPO,
                }}
                className="hidden sm:inline-flex"
              >
                <SpinBadge />
              </motion.span>
              <SplitText
                text="Prasad"
                play={ready}
                delay={ENTER_DELAY + 0.12}
              />
            </span>
          </FitText>
        </h1>

        {/* Intro + CTAs */}
        <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:mt-14 md:grid-cols-12">
          <motion.p
            variants={fadeUp(ENTER_DELAY + 0.5)}
            initial="hidden"
            animate={state}
            className="font-display text-2xl font-semibold leading-tight sm:text-3xl md:col-span-5"
          >
            Software developer building
            <br />
            <WordRotator play={ready} />
          </motion.p>

          <motion.p
            variants={fadeUp(ENTER_DELAY + 0.6)}
            initial="hidden"
            animate={state}
            className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-4"
          >
            I build end-to-end web products with real business impact — clean,
            responsive experiences on the front, production-grade{" "}
            <span className="text-foreground">Next.js</span>,{" "}
            <span className="text-foreground">React</span> and{" "}
            <span className="text-foreground">Node.js</span> underneath.
          </motion.p>

          <motion.div
            variants={fadeUp(ENTER_DELAY + 0.7)}
            initial="hidden"
            animate={state}
            className="flex flex-wrap items-start gap-3 md:col-span-3 md:justify-end"
          >
            <Magnetic>
              <Link
                href="/projects"
                scroll={false}
                className="group flex items-center gap-2 rounded-full bg-foreground py-3 pl-5 pr-3 text-sm font-semibold text-background"
              >
                <RollText>View work</RollText>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </Link>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={openContact}
                className="group rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-foreground"
              >
                <RollText>Contact</RollText>
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: ENTER_DELAY + 1.2 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        aria-hidden
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-foreground/30 pt-1.5">
          <span className="h-1.5 w-1 animate-scroll-dot rounded-full bg-foreground" />
        </span>
      </motion.div>
    </section>
  );
}
