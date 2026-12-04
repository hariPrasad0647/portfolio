import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/animation/motion";
import { useUI } from "@/context/ui-context";

const GREETINGS = [
  "Hello",
  "నమస్కారం",
  "नमस्ते",
  "Hola",
  "Bonjour",
  "Ciao",
  "Hello",
];
const DURATION = 2000;
const SESSION_KEY = "hp:intro-seen";

/**
 * Intro shown once per browser session: greetings in a few languages and a
 * counter to 100, then the panel lifts away to reveal the site.
 */
export default function Preloader() {
  const { setReady } = useUI();
  const [skipped, setSkipped] = useState(false);
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (sessionStorage.getItem(SESSION_KEY) || reduce) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setSkipped(true);
      setReady(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const words = window.setInterval(
      () => setWord((w) => Math.min(w + 1, GREETINGS.length - 1)),
      DURATION / GREETINGS.length,
    );
    const done = window.setTimeout(() => {
      // Mark as seen only once it has actually played (StrictMode runs effects twice)
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
      setReady(true);
    }, DURATION + 250);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(words);
      window.clearTimeout(done);
      document.documentElement.style.overflow = "";
    };
  }, [setReady]);

  if (skipped) return null;

  return (
    <AnimatePresence
      onExitComplete={() => (document.documentElement.style.overflow = "")}
    >
      {visible && (
        <motion.div
          id="preloader"
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0d0c0b] p-5 text-[#efe9dc] sm:p-8 lg:p-12"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1, ease: EASE_IN_OUT }}
        >
          <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9dc]/60 sm:text-xs">
            <span>Hari Prasad</span>
            <span>Portfolio — ©{new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center justify-center gap-4">
            <span className="h-3 w-3 rounded-full bg-[#ff5a1f]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.18 }}
                className="font-display text-4xl font-semibold sm:text-6xl"
              >
                {GREETINGS[word]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between">
            <div className="h-px w-1/3 overflow-hidden bg-[#efe9dc]/[0.15]">
              <motion.div
                className="h-full origin-left bg-[#ff5a1f]"
                style={{ scaleX: count / 100 }}
                transition={{ ease: EASE_OUT_EXPO }}
              />
            </div>
            <span className="font-display text-[22vw] font-extrabold tabular-nums leading-[0.8] tracking-tighter sm:text-[14vw]">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
