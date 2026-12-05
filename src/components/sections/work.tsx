import Image from "next/image";

import SectionHeading from "@/components/ui/section-heading";
import { ProjectDoodle } from "@/components/ui/doodles";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { PROJECTS, type Project, type Tint } from "@/data/content";

const TINT: Record<Tint, { cover: string; ink: string; dot: string }> = {
  clay: { cover: "bg-clay-soft", ink: "text-clay", dot: "bg-clay" },
  sage: { cover: "bg-sage-soft", ink: "text-sage", dot: "bg-sage" },
  honey: { cover: "bg-honey-soft", ink: "text-honey", dot: "bg-honey" },
  rose: { cover: "bg-rose-soft", ink: "text-rose", dot: "bg-rose" },
};

const TILTS = [
  "sm:-rotate-1",
  "sm:rotate-1",
  "sm:rotate-[0.6deg]",
  "sm:-rotate-[0.6deg]",
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const tint = TINT[project.tint];
  return (
    <article
      data-reveal
      style={{ ["--reveal-delay" as string]: `${(index % 2) * 90}ms` }}
      className={`paper-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-lift ${
        TILTS[index % TILTS.length]
      }`}
    >
      <div
        className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden ${tint.cover}`}
      >
        {project.image ? (
          <div className="absolute inset-x-6 bottom-0 top-14 overflow-hidden rounded-t-xl border border-b-0 border-line bg-card shadow-lift transition-transform duration-500 group-hover:-translate-y-1 sm:inset-x-10">
            <div className="flex h-6 items-center gap-1.5 border-b border-line px-3">
              <span className="h-2 w-2 rounded-full bg-rose/60" />
              <span className="h-2 w-2 rounded-full bg-honey/60" />
              <span className="h-2 w-2 rounded-full bg-sage/60" />
            </div>
            <div className="relative h-[calc(100%-1.5rem)]">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                fill
                sizes="(min-width: 768px) 480px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : (
          <ProjectDoodle
            kind={project.doodle}
            className={`h-3/5 w-auto transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 ${tint.ink}`}
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink-soft backdrop-blur">
          {project.kind}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-serif text-[1.75rem] font-semibold leading-tight">
          {project.name}
        </h3>
        <p className={`mt-0.5 font-bold ${tint.ink}`}>{project.tagline}</p>
        <p className="mt-3 text-ink-soft">{project.description}</p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[0.98rem]">
              <span
                className={`mt-[0.6rem] h-2 w-2 flex-none rounded-full ${tint.dot}`}
                aria-hidden
              />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="chip px-2.5 py-0.5 text-xs">
              {t}
            </li>
          ))}
        </ul>

        {project.links && (
          <div className="mt-auto flex flex-wrap gap-4 pt-6">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1 font-bold text-clay underline decoration-dashed decoration-2 underline-offset-4 hover:decoration-solid"
              >
                {link.label}
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                <span className="sr-only">
                  {" "}
                  ({project.name}, opens in a new tab)
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="bg-paper-deep/60 py-20 sm:py-28">
      <div className="container-cozy">
        <SectionHeading
          eyebrow="Selected work"
          title="Things I've helped build."
        >
          Most of these are client or company products, so the code is private.
          Here&apos;s what I worked on in each.
        </SectionHeading>
        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
