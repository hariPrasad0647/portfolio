import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import SectionTitle from "@/components/ui/section-title";
import Reveal from "@/components/ui/reveal";
import RotatingBadge from "@/components/art/rotating-badge";
import { starPoints } from "@/components/art/shapes";
import { JOURNEY } from "@/data/content";

// A gently winding trail, drawn in a 40×1000 box and stretched to fit.
const TRAIL =
  "M20 0 C34 80 6 160 20 250 S34 420 20 500 S6 660 20 750 S34 920 20 1000";

export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const reveal = useTransform(scrollYProgress, [0, 1], [0, 1000]);

  return (
    <section
      id="journey"
      className="border-y-[3px] border-dashed border-line bg-cream-deep/60 py-24 sm:py-32"
    >
      <div className="container-cozy grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionTitle
            eyebrow="Journey"
            title={
              <>
                Where I&apos;ve
                <br />
                been so far.
              </>
            }
          >
            From a B.Tech to shipping backend work for real products. Follow the
            trail.
          </SectionTitle>
          <Reveal delay={0.15} className="mt-10 hidden w-40 sm:block">
            <RotatingBadge
              id="badge-journey"
              text="NODE.JS ✦ EXPRESS ✦ MERN ✦ HYDERABAD ✦ "
              fill="#CFE0D4"
            />
          </Reveal>
        </div>

        <ol ref={listRef} className="relative pl-14">
          {/* the trail: dotted path revealed as you scroll */}
          <svg
            aria-hidden
            viewBox="0 0 40 1000"
            preserveAspectRatio="none"
            className="absolute left-0 top-0 h-full w-10"
          >
            <defs>
              <clipPath id="trail-clip">
                <motion.rect x="0" y="0" width="40" height={reveal} />
              </clipPath>
            </defs>
            <path
              d={TRAIL}
              fill="none"
              stroke="rgb(var(--line))"
              strokeWidth="4"
              strokeDasharray="1 12"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={TRAIL}
              fill="none"
              stroke="rgb(var(--orange))"
              strokeWidth="4.5"
              strokeDasharray="1 12"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              clipPath="url(#trail-clip)"
            />
          </svg>

          {JOURNEY.map((entry, i) => (
            <li
              key={entry.title + entry.place}
              className="relative pb-9 last:pb-0"
            >
              <motion.svg
                aria-hidden
                viewBox="0 0 40 40"
                className="absolute -left-[3.6rem] top-5 h-10 w-10"
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ type: "spring", stiffness: 220, damping: 12 }}
              >
                <polygon
                  points={starPoints(20, 21, 17)}
                  fill={entry.kind === "work" ? "#C8602A" : "#1F5257"}
                  stroke="#2A2522"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </motion.svg>

              <Reveal delay={0.05 * i} y={20}>
                <div className="poster-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-retro-lg sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-display text-2xl tracking-wide text-rust">
                      {entry.when}
                    </span>
                    {entry.current && (
                      <span className="rounded-full border-2 border-outline bg-[#CFE0D4] px-2.5 pb-px pt-0.5 font-display text-base tracking-[0.12em] text-[#1F5257]">
                        Now
                      </span>
                    )}
                    <span className="font-display text-base tracking-[0.15em] text-ink-soft">
                      · {entry.kind === "work" ? "Work" : "Learning"}
                    </span>
                  </div>
                  <h3 className="mt-1 text-[2.3rem] leading-none">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-bold text-pine">
                    {entry.href ? (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-dashed decoration-2 underline-offset-4 hover:decoration-solid"
                      >
                        {entry.place}
                      </a>
                    ) : (
                      entry.place
                    )}
                  </p>
                  <p className="mt-3 text-ink-soft">{entry.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
