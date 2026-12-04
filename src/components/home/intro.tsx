import Link from "next/link";

import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";

import { EASE_OUT_EXPO } from "@/animation/motion";
import CountUp from "@/components/ui/count-up";
import RollText from "@/components/ui/roll-text";
import ScrollRevealText from "@/components/ui/scroll-reveal-text";
import SectionLabel from "@/components/ui/section-label";
import { EXPERIENCE } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { SKILLS_DATA } from "@/data/skills";

const STATEMENT =
  "I'm a software developer who builds end-to-end web products with real business impact — *secure* *payment* *flows,* *analytics* *dashboards* and *role-based* *access* systems — wrapped in clean, responsive experiences that work on every device.";

const STATS = [
  { value: EXPERIENCE.length, label: "Companies I have worked with" },
  { value: PROJECTS.length, label: "Projects live in production" },
  {
    value: SKILLS_DATA.reduce((n, g) => n + g.skills.length, 0),
    label: "Tools in the daily stack",
  },
];

export default function Intro() {
  return (
    <section className="container-x py-20 sm:py-32">
      <SectionLabel index="01" title="About" />

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <ScrollRevealText
          text={STATEMENT}
          className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-semibold leading-[1.12] tracking-tight lg:col-span-10"
        />
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between gap-10 bg-background p-6 sm:p-8"
          >
            <span className="eyebrow">0{i + 1}</span>
            <div>
              <div className="font-display text-6xl font-bold tracking-tight sm:text-7xl">
                <CountUp to={s.value} />
                <span className="text-accent">.</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <Link
          href="/about"
          scroll={false}
          className="group inline-flex items-center gap-3 text-sm font-semibold"
        >
          <RollText>More about me</RollText>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
          </span>
        </Link>
      </div>
    </section>
  );
}
