import { MouseEvent, useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowDownRightIcon } from "lucide-react";

import { EASE_OUT_EXPO } from "@/animation/motion";
import { type Project } from "@/utility/types";

/**
 * Editorial list of projects. On desktop, a preview of the hovered project
 * floats after the pointer.
 */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div
      className="relative"
      onMouseMove={onMove}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="hidden grid-cols-12 gap-4 border-b border-border pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-6">Project</span>
        <span className="col-span-4">Stack</span>
        <span className="col-span-1 text-right">Jump</span>
      </div>

      <ul>
        {projects.map((p, i) => (
          <motion.li
            key={p.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => setHovered(i)}
            className="border-b border-border"
          >
            <a
              href={`#${p.slug}`}
              data-cursor="View"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(p.slug)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group grid grid-cols-12 items-center gap-4 py-6 transition-colors sm:py-10"
            >
              <span className="col-span-2 font-mono text-xs text-muted-foreground sm:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="col-span-10 font-display text-4xl font-bold tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:text-accent sm:col-span-6 sm:text-6xl lg:text-7xl">
                {p.name}
              </span>
              <span className="col-span-10 col-start-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:col-span-4 sm:col-start-auto">
                {p.tags.slice(0, 3).join(" · ")}
              </span>
              <span className="col-span-1 hidden justify-end sm:flex">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowDownRightIcon className="h-4 w-4" />
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Floating preview */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
      >
        <AnimatePresence>
          {hovered !== null && (
            <motion.div
              key="preview"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="relative -ml-[200px] -mt-[130px] h-[260px] w-[400px] overflow-hidden rounded-2xl border border-border bg-muted shadow-2xl"
            >
              <motion.div
                className="absolute inset-0"
                animate={{ y: `-${hovered * 100}%` }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                {projects.map((p) => (
                  <div key={p.slug} className="relative h-full w-full">
                    <Image
                      src={p.images[0]}
                      alt=""
                      fill
                      sizes="400px"
                      className="object-cover object-left-top"
                    />
                  </div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
