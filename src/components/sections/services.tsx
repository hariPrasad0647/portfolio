import Link from "next/link";

import SectionHeading from "@/components/ui/section-heading";
import { SERVICES, type Tint } from "@/data/content";
import { ArrowIcon } from "@/components/ui/icons";

const BADGE: Record<Tint, string> = {
  clay: "bg-clay-soft text-clay",
  sage: "bg-sage-soft text-sage",
  honey: "bg-honey-soft text-honey",
  rose: "bg-rose-soft text-rose",
};

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-cozy">
        <SectionHeading eyebrow="Freelance" title="How I can help.">
          Have an idea, a half-built product, or a bug that won&apos;t go away?
          I&apos;m happy to pick it up.
        </SectionHeading>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}
              className="paper-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                className={`grid h-11 w-11 place-items-center rounded-2xl font-serif text-lg font-bold ${
                  BADGE[s.tint]
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold">
                {s.title}
              </h3>
              <p className="mt-2 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border-2 border-dashed border-line p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <p className="font-serif text-2xl font-semibold">
            Not sure where your project fits?
          </p>
          <Link href="/#contact" className="btn-primary group">
            Tell me about it
            <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
