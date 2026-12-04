import { motion, type Variants } from "framer-motion";

import { EASE_OUT_EXPO } from "@/animation/motion";
import { classNames } from "@/utility/classNames";

export interface SplitTextProps {
  text: string;
  className?: string;
  /** Start the animation (e.g. once the preloader has gone). */
  play?: boolean;
  delay?: number;
  stagger?: number;
  /** Animate when scrolled into view instead of on `play`. */
  inView?: boolean;
}

const letter: Variants = {
  hidden: { y: "115%", rotate: 8 },
  show: {
    y: "0%",
    rotate: 0,
    transition: { duration: 1, ease: EASE_OUT_EXPO },
  },
};

/**
 * Masked letter-by-letter reveal. Screen readers get the plain text;
 * the animated spans are hidden from them.
 */
export default function SplitText({
  text,
  className,
  play = true,
  delay = 0,
  stagger = 0.035,
  inView = false,
}: SplitTextProps) {
  const words = text.split(" ");
  let index = 0;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.4 } }
    : { animate: play ? "show" : "hidden" };

  return (
    <motion.span
      className={classNames("inline-block", className)}
      variants={container}
      initial="hidden"
      {...trigger}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-block">
        {words.map((word, w) => (
          <span key={w} className="inline-block whitespace-nowrap">
            {word.split("").map((char) => {
              index += 1;
              return (
                <span
                  key={index}
                  className="inline-block overflow-hidden pb-[0.08em] align-bottom"
                >
                  <motion.span
                    variants={letter}
                    className="inline-block origin-bottom-left"
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
            {w < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
