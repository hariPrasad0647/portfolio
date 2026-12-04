import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRightIcon } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import RollText from "@/components/ui/roll-text";
import SectionLabel from "@/components/ui/section-label";
import SplitText from "@/components/ui/split-text";
import { PROJECTS } from "@/data/projects";
import { type Project } from "@/utility/types";

function StackCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  // Image zooms out as the card arrives; card shrinks as later cards stack over it
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const targetScale = 1 - (total - index - 1) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky top-0 flex h-[100svh] items-center justify-center"
    >
      <motion.article
        style={{ scale, top: `calc(${index * 28}px)` }}
        className="relative flex h-[78svh] max-h-[760px] w-full origin-top flex-col overflow-hidden rounded-[2rem] border border-border bg-card lg:flex-row"
      >
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:w-[40%]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="relative h-6 w-6 overflow-hidden rounded">
              <Image
                src={project.favicon}
                alt=""
                fill
                sizes="24px"
                unoptimized
              />
            </span>
          </div>

          <div>
            <h3 className="font-display text-4xl font-bold leading-none tracking-tight sm:text-6xl">
              {project.name}
            </h3>
            <p className="mt-5 line-clamp-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:line-clamp-none sm:text-base">
              {project.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-wider"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.liveWebsiteHref && (
              <a
                href={project.liveWebsiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full bg-foreground py-2.5 pl-5 pr-2.5 text-sm font-semibold text-background"
              >
                <RollText>Visit site</RollText>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </a>
            )}
            {project.sourceCodeHref && (
              <a
                href={project.sourceCodeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground"
              >
                <GithubIcon className="h-4 w-4" />
                <RollText>Source</RollText>
              </a>
            )}
          </div>
        </div>

        <a
          href={project.liveWebsiteHref ?? project.sourceCodeHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Visit"
          aria-label={`Open ${project.name}`}
          className="relative m-3 mt-0 min-h-[160px] flex-1 overflow-hidden rounded-[1.5rem] bg-muted lg:m-3 lg:ml-0"
        >
          <motion.div
            style={{ scale: imageScale }}
            className="absolute inset-0"
          >
            <Image
              src={project.images[0]}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-left-top"
            />
          </motion.div>
        </a>
      </motion.article>
    </div>
  );
}

export default function SelectedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="work" className="container-x scroll-mt-10 pt-20 sm:pt-32">
      <SectionLabel index="04" title="Selected work" />
      <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.4rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tight">
          <SplitText text="Shipped," inView />{" "}
          <span className="text-muted-foreground">
            <SplitText text="not just designed." inView delay={0.15} />
          </span>
        </h2>
        <Link
          href="/projects"
          scroll={false}
          className="group flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-foreground"
        >
          <RollText>All projects</RollText>
          <sup className="font-mono text-[10px] text-accent">
            {String(PROJECTS.length).padStart(2, "0")}
          </sup>
        </Link>
      </div>

      <div ref={ref} className="relative mt-4">
        {PROJECTS.map((p, i) => (
          <StackCard
            key={p.slug}
            project={p}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
