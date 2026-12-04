import { useMemo, useState } from "react";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";

import { EASE_OUT_EXPO } from "@/animation/motion";
import SectionLabel from "@/components/ui/section-label";
import SplitText from "@/components/ui/split-text";
import { SKILLS_DATA } from "@/data/skills";
import { classNames } from "@/utility/classNames";

const ALL = "Everything";

export default function Toolbox() {
  const [filter, setFilter] = useState(ALL);
  const categories = [ALL, ...SKILLS_DATA.map((g) => g.sectionName)];

  const skills = useMemo(
    () =>
      SKILLS_DATA.filter(
        (g) => filter === ALL || g.sectionName === filter,
      ).flatMap((g) => g.skills.map((s) => ({ ...s, group: g.sectionName }))),
    [filter],
  );

  return (
    <section className="container-x py-20 sm:py-32">
      <SectionLabel index="03" title="Toolbox" />

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-tight">
            <SplitText text="The stack" inView />
            <br />
            <span className="text-muted-foreground">
              <SplitText text="I reach for." inView delay={0.15} />
            </span>
          </h2>

          <LayoutGroup id="toolbox">
            <ul
              role="tablist"
              aria-label="Filter skills"
              className="mt-10 flex flex-wrap gap-2 lg:flex-col lg:items-start"
            >
              {categories.map((c) => {
                const count =
                  c === ALL
                    ? SKILLS_DATA.reduce((n, g) => n + g.skills.length, 0)
                    : SKILLS_DATA.find((g) => g.sectionName === c)?.skills
                        .length ?? 0;
                const isActive = filter === c;
                return (
                  <li key={c}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(c)}
                      className={classNames(
                        "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                        isActive
                          ? "text-background"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="toolbox-pill"
                          className="absolute inset-0 rounded-full bg-foreground"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="relative">{c}</span>
                      <sup className="relative font-mono text-[10px]">
                        {count}
                      </sup>
                    </button>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </div>

        <motion.ul
          layout
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.li
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{
                    duration: 0.5,
                    ease: EASE_OUT_EXPO,
                    delay: i * 0.02,
                  }}
                  className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                  <span className="relative font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors duration-500 group-hover:text-background/60">
                    {skill.group.split(" ")[0]}
                  </span>
                  <Icon className="relative mx-auto h-10 w-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-background sm:h-12 sm:w-12" />
                  <span className="relative font-display text-sm font-semibold transition-colors duration-500 group-hover:text-background sm:text-base">
                    {skill.name}
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
