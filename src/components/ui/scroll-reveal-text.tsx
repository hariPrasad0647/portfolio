import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { classNames } from "@/utility/classNames";

export interface ScrollRevealTextProps {
  /** Wrap words in *asterisks* to render them in the accent colour. */
  text: string;
  className?: string;
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const accent = word.startsWith("*") && word.endsWith("*");
  const clean = accent ? word.slice(1, -1) : word;

  return (
    <motion.span
      style={{ opacity }}
      className={classNames(
        "mr-[0.25em] inline-block",
        accent && "text-accent",
      )}
    >
      {clean}
    </motion.span>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export default function ScrollRevealText({
  text,
  className,
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });

  const words = text.split(" ");
  const plain = text.replace(/\*/g, "");

  return (
    <p ref={ref} className={className} aria-label={plain}>
      {words.map((word, i) => (
        <Word
          key={i}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        />
      ))}
    </p>
  );
}
