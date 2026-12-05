import Image from "next/image";

import SectionTitle from "@/components/ui/section-title";
import Reveal from "@/components/ui/reveal";
import { ProjectIcon } from "@/components/art/vintage-icons";
import { ART, TINT_BG } from "@/components/art/palette";
import { Star, StarGlyph } from "@/components/art/shapes";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import ScreensCarousel from "@/components/ui/screens-carousel";
import { PROJECTS, type Project, type Tint } from "@/data/content";

const TEXT: Record<Tint, string> = {
  orange: "text-rust",
  pine: "text-pine",
  mustard: "text-mustard-ink",
  rust: "text-rust",
};

const TILTS = ["sm:-rotate-[0.8deg]", "sm:rotate-[0.8deg]"];

function Poster({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className={`poster-card group flex h-full flex-col transition duration-300 ease-out hover:-translate-x-1 hover:-translate-y-1 hover:rotate-0 hover:shadow-retro-lg ${
        TILTS[index % 2]
      }`}
    >
      <div
        className={`relative m-3 mb-0 overflow-hidden rounded-[14px] border-[2.5px] border-outline ${
          project.screens?.length ? "aspect-square" : "aspect-[16/10]"
        }`}
        style={{ background: TINT_BG[project.tint] }}
      >
        {/* scattered stars, like the poster */}
        <svg
          viewBox="0 0 160 100"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <Star x={18} y={22} r={4} fill={ART.mustardDeep} twinkle />
          <Star x={140} y={18} r={5} fill={ART.orange} twinkle delay={1.2} />
          <Star
            x={146}
            y={78}
            r={3.5}
            fill={ART.mustardDeep}
            twinkle
            delay={2}
          />
          <Star x={14} y={80} r={3} fill={ART.orange} twinkle delay={0.6} />
        </svg>

        {project.screens && project.screens.length > 0 ? (
          <ScreensCarousel name={project.name} screens={project.screens} />
        ) : project.image ? (
          <div className="absolute inset-x-6 bottom-0 top-12 overflow-hidden rounded-t-lg border-[2.5px] border-b-0 border-[#2A2522] bg-white shadow-[4px_-2px_0_0_#2A2522] transition-transform duration-500 group-hover:-translate-y-1.5 sm:inset-x-10">
            <div className="flex h-5 items-center gap-1.5 border-b-2 border-[#2A2522] bg-[#FCF3E2] px-2">
              <span className="h-2 w-2 rounded-full bg-[#C8602A]" />
              <span className="h-2 w-2 rounded-full bg-[#D9A42B]" />
              <span className="h-2 w-2 rounded-full bg-[#1F5257]" />
            </div>
            <div className="relative h-[calc(100%-1.25rem)]">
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
          <div className="absolute inset-0 grid place-items-center">
            <ProjectIcon
              kind={project.doodle}
              className="h-[62%] w-auto drop-shadow-[3px_3px_0_rgba(42,37,34,0.25)] transition-transform duration-500 group-hover:animate-wiggle"
            />
          </div>
        )}

        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#2A2522] px-3 pb-0.5 pt-1 font-display text-sm tracking-[0.12em] text-[#F7E8CF]">
          {project.kind}
        </span>
        <span className="absolute right-3 top-2.5 z-10 font-display text-xl text-[#2A2522]/70">
          No. {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[2.6rem] leading-none">{project.name}</h3>
        <p className={`mt-1 font-bold ${TEXT[project.tint]}`}>
          {project.tagline}
        </p>
        <p className="mt-3 text-ink-soft">{project.description}</p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-[0.98rem]">
              <StarGlyph className="mt-[0.4rem] h-3.5 w-3.5 flex-none text-mustard" />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border-2 border-outline/80 px-2.5 pb-px pt-0.5 font-display text-base tracking-wide text-ink-soft"
            >
              {t}
            </li>
          ))}
        </ul>

        {project.links && (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {project.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`group/link ${
                  i === 0 ? "btn-primary" : "btn-secondary"
                } px-4 py-1 text-lg`}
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
    <section
      id="work"
      className="border-y-[3px] border-dashed border-line bg-cream-deep/60 py-24 sm:py-32"
    >
      <div className="container-cozy">
        <SectionTitle eyebrow="Selected work" title="Projects">
          Most of these are client or company products, so the code is private.
          Here&apos;s what I worked on in each.
        </SectionTitle>
        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-12">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.name}
              delay={(i % 2) * 0.12}
              className="h-full"
            >
              <Poster project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
