import Image from "next/image";

import { motion } from "framer-motion";
import { ArrowUpRightIcon } from "lucide-react";

import { EASE_OUT_EXPO } from "@/animation/motion";
import { GithubIcon } from "@/components/icons";
import Gallery from "@/components/projects/gallery";
import RollText from "@/components/ui/roll-text";
import { classNames } from "@/utility/classNames";
import { type Project } from "@/utility/types";

export default function ProjectDetail({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const flip = index % 2 === 1;

  return (
    <article
      id={project.slug}
      className="scroll-mt-28 border-t border-border py-16 sm:py-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
          className={classNames("lg:col-span-7", flip && "lg:order-2")}
        >
          <Gallery images={project.images} name={project.name} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <span className="relative h-7 w-7 overflow-hidden rounded-md">
              <Image
                src={project.favicon}
                alt=""
                fill
                sizes="28px"
                unoptimized
              />
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Case {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h2 className="mt-5 font-display text-5xl font-bold leading-none tracking-tight sm:text-6xl">
            {project.name}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-muted px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider"
              >
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveWebsiteHref && (
              <a
                href={project.liveWebsiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full bg-accent py-2.5 pl-5 pr-2.5 text-sm font-semibold text-accent-foreground"
              >
                <RollText>Live website</RollText>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-foreground text-accent transition-transform duration-500 group-hover:rotate-45">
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
                <RollText>Source code</RollText>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </article>
  );
}
