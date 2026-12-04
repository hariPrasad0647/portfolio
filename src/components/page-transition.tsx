import { ReactNode, useEffect, useState } from "react";

import { motion } from "framer-motion";

import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/animation/motion";

/**
 * Curtain transition between routes.
 * Leaving page: a panel rises from the bottom to cover the screen.
 * Entering page: the same panel (now showing the new page's name) lifts away.
 *
 * Must be the direct child rendered by each page inside <AnimatePresence mode="wait">.
 * The very first page load is handled by the preloader, so it gets no reveal.
 */
let hasNavigated = false;

export default function PageTransition({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [isFirstLoad] = useState(() => !hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {/* Cover (plays when this page exits) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] bg-foreground"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(100% 0% 0% 0%)" }}
        exit={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0.55, ease: EASE_IN_OUT }}
      />

      {/* Reveal (plays when this page enters) */}
      {!isFirstLoad && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-foreground"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: EASE_IN_OUT, delay: 0.35 }}
        >
          <motion.span
            className="flex items-center gap-4 font-display text-5xl font-bold text-background sm:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: [0, 1, 1, 0], y: [30, 0, 0, -30] }}
            transition={{
              duration: 0.9,
              times: [0, 0.3, 0.6, 1],
              ease: EASE_OUT_EXPO,
            }}
          >
            <span className="h-3 w-3 rounded-full bg-accent sm:h-4 sm:w-4" />
            {label}
          </motion.span>
        </motion.div>
      )}

      {children}
    </>
  );
}
