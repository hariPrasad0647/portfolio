import { motion } from "framer-motion";

import { EASE_OUT_EXPO } from "@/animation/motion";
import { classNames } from "@/utility/classNames";

/** "(01) — About" style label with a line that draws in on scroll. */
export default function SectionLabel({
  index,
  title,
  className,
}: {
  index: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={classNames("flex items-center gap-4", className)}>
      <span className="eyebrow whitespace-nowrap">
        <span className="text-accent">({index})</span> {title}
      </span>
      <motion.span
        aria-hidden
        className="h-px flex-1 origin-left bg-border"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
      />
    </div>
  );
}
