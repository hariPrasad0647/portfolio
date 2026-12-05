import Link from "next/link";
import { motion } from "framer-motion";

import SectionTitle from "@/components/ui/section-title";
import Reveal, { EASE } from "@/components/ui/reveal";
import { ServiceGlyph } from "@/components/art/vintage-icons";
import { TINT_BG } from "@/components/art/palette";
import { ArrowIcon } from "@/components/ui/icons";
import { SERVICES } from "@/data/content";

const TILTS = ["sm:-rotate-1", "sm:rotate-1", "sm:-rotate-[0.5deg]"];

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="container-cozy">
        <SectionTitle eyebrow="Freelance" title={<>What&apos;s brewing?</>}>
          Have an idea, a half-built product, or a bug that won&apos;t go away?
          I&apos;m happy to pick it up.
        </SectionTitle>

        <ul className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.75, ease: EASE, delay: (i % 3) * 0.1 }}
            >
              <div
                className={`poster-card group h-full p-6 transition duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-retro-lg ${
                  TILTS[i % 3]
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="grid h-16 w-16 place-items-center rounded-2xl border-[2.5px] border-outline transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                    style={{ background: TINT_BG[s.tint] }}
                  >
                    <ServiceGlyph kind={s.icon} className="h-10 w-10" />
                  </span>
                  <span className="font-display text-2xl text-ink-soft/70">
                    No. {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-[2rem] leading-none">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[22px] border-[3px] border-outline bg-[#2A2522] p-7 text-[#F7E8CF] shadow-[6px_6px_0_0_rgb(var(--orange))] dark:bg-[#0A181A] sm:flex-row sm:items-center sm:p-9">
            <p className="font-display text-4xl leading-none sm:text-5xl">
              Not sure where your
              <br className="hidden sm:block" /> project fits?
            </p>
            <Link
              href="/#contact"
              className="btn group border-[#F7E8CF] bg-[#D9A42B] text-[#2A2522] shadow-[4px_4px_0_0_#F7E8CF] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#F7E8CF]"
            >
              Tell me about it
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
