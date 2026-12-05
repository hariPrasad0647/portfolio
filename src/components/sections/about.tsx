import SectionHeading from "@/components/ui/section-heading";
import { TOOLBOX } from "@/data/content";

const DOMAINS = ["Fintech", "Ride-booking", "Social apps", "Invoicing"];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-cozy grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About me"
            title="Most of my work happens behind the scenes."
          />
          <div data-reveal className="mt-6 space-y-5 text-lg text-ink-soft">
            <p>
              I&apos;m a full-stack developer who leans backend. I work on the
              APIs, database logic, and integrations that move money, messages,
              and live updates around an app, and I take features from
              requirements through implementation, integration testing,
              debugging, and deployment.
            </p>
            <p>
              I&apos;ve worked on fintech, ride-booking, social networking, and
              invoice-processing products. On the side, I help founders launch
              MVPs, extend products they already have, and sort out stubborn
              backend or integration issues.
            </p>
          </div>
          <ul data-reveal className="mt-8 flex flex-wrap gap-2">
            {DOMAINS.map((d) => (
              <li key={d} className="chip">
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* Toolbox, laid out like little shelves */}
        <div data-reveal className="paper-card p-6 sm:p-8">
          <h3 className="font-serif text-2xl font-semibold">My toolbox</h3>
          <p className="mt-1 text-ink-soft">What I reach for most days.</p>
          <div className="mt-6 space-y-6">
            {TOOLBOX.map((shelf) => (
              <div key={shelf.shelf}>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-clay">
                  {shelf.shelf}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2 border-b-[5px] border-double border-line pb-3">
                  {shelf.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-paper-deep px-2.5 py-1 text-sm font-semibold"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
