import { useRef } from "react";

import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRightIcon, MapPinIcon } from "lucide-react";

import { EASE_OUT_EXPO } from "@/animation/motion";
import SplitText from "@/components/ui/split-text";
import { type TimelineItem } from "@/utility/types";

export interface TimelineProps {
  index: string;
  title: string;
  items: TimelineItem[];
}

/** Sticky title on the left, entries on the right with a line that draws as you scroll. */
export default function Timeline({ index, title, items }: TimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="container-x py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <span className="eyebrow">
              <span className="text-accent">({index})</span> — {items.length}{" "}
              entries
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] font-bold leading-none tracking-tight">
              <SplitText text={title} inView />
            </h2>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-8">
          <span
            aria-hidden
            className="absolute bottom-0 left-[7px] top-2 w-px bg-border"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-accent"
          />

          {items.map((item, i) => (
            <motion.li
              key={`${item.title}-${item.date}`}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.9,
                delay: i * 0.05,
                ease: EASE_OUT_EXPO,
              }}
              className="group relative pb-14 pl-10 last:pb-0 sm:pl-14"
            >
              <span
                aria-hidden
                className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-background transition-colors duration-300 group-hover:bg-accent"
              />
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  {item.date}
                </span>
                <span className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  <MapPinIcon className="h-3 w-3" />
                  {item.location}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
                {item.title}
              </h3>
              <a
                href={item.organisation.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-base"
              >
                {item.organisation.name}
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
