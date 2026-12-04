import { Fragment } from "react";

import VelocityMarquee from "@/components/ui/velocity-marquee";
import { SKILLS_DATA } from "@/data/skills";

const SKILLS = SKILLS_DATA.flatMap((g) => g.skills.map((s) => s.name));
const WORDS = ["Build", "Ship", "Iterate", "Scale", "Design", "Deploy"];

function Star() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mx-6 h-[0.55em] w-[0.55em] shrink-0 fill-current sm:mx-10"
      aria-hidden
    >
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

/** Two crossing bands that respond to scroll velocity. */
export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="relative isolate py-16 sm:py-24"
    >
      <div className="relative -rotate-[2.5deg] scale-105 bg-accent py-4 text-accent-foreground sm:py-6">
        <VelocityMarquee baseVelocity={-2.5}>
          {SKILLS.map((s) => (
            <Fragment key={s}>
              <span className="font-display text-4xl font-bold uppercase tracking-tight sm:text-6xl">
                {s}
              </span>
              <Star />
            </Fragment>
          ))}
        </VelocityMarquee>
      </div>
      <div className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 rotate-[2.5deg] scale-105 border-y border-border bg-muted py-4 sm:py-6">
        <VelocityMarquee baseVelocity={2}>
          {WORDS.map((w) => (
            <Fragment key={w}>
              <span className="text-outline font-display text-4xl font-bold uppercase tracking-tight text-foreground/60 sm:text-6xl">
                {w}
              </span>
              <Star />
            </Fragment>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
