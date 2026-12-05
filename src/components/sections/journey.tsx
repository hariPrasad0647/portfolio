import SectionHeading from "@/components/ui/section-heading";
import { Mug } from "@/components/ui/doodles";
import { JOURNEY } from "@/data/content";

export default function Journey() {
  return (
    <section id="journey" className="bg-paper-deep/60 py-20 sm:py-28">
      <div className="container-cozy grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Journey" title="Where I've been so far.">
            From a B.Tech to shipping backend work for real products.
          </SectionHeading>
          <div
            data-reveal
            className="mt-8 hidden -rotate-2 rounded-sm bg-honey-soft p-5 shadow-cozy sm:inline-flex sm:max-w-xs sm:items-center sm:gap-3"
          >
            <Mug className="h-10 w-10 flex-none" />
            <p className="font-serif text-lg font-semibold leading-snug">
              Currently building backend APIs at OZRIT.
            </p>
          </div>
        </div>

        <ol className="relative border-l-2 border-dashed border-line pl-8 sm:ml-2 sm:pl-10">
          {JOURNEY.map((entry, i) => (
            <li
              key={entry.title + entry.place}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
              className="relative pb-8 last:pb-0"
            >
              <span
                aria-hidden
                className={`absolute -left-[2.65rem] top-7 h-5 w-5 rounded-full border-4 border-paper-deep sm:-left-[3.15rem] ${
                  entry.kind === "work" ? "bg-clay" : "bg-sage"
                }`}
              />
              <div className="paper-card p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-ink-soft">
                  <span>{entry.when}</span>
                  {entry.current && (
                    <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-sage">
                      Now
                    </span>
                  )}
                  <span className="text-xs uppercase tracking-wider">
                    · {entry.kind === "work" ? "Work" : "Learning"}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight">
                  {entry.title}
                </h3>
                <p className="font-bold text-clay">
                  {entry.href ? (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-dashed underline-offset-4 hover:decoration-solid"
                    >
                      {entry.place}
                    </a>
                  ) : (
                    entry.place
                  )}
                </p>
                <p className="mt-3 text-ink-soft">{entry.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
