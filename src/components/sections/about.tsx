import SectionTitle from "@/components/ui/section-title";
import Reveal from "@/components/ui/reveal";
import MiniMug from "@/components/art/mini-mug";
import { StarGlyph } from "@/components/art/shapes";
import { TOOLBOX } from "@/data/content";

const DOMAINS = [
  { label: "Fintech", bg: "#F0D896" },
  { label: "Ride-booking", bg: "#CFE0D4" },
  { label: "Social apps", bg: "#F3D3B0" },
  { label: "Invoicing", bg: "#EFC9B4" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-cozy grid gap-16 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionTitle
            eyebrow="About me"
            title={
              <>
                Most of my work
                <br />
                happens behind
                <br />
                <span className="text-pine">the scenes.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="mt-7 space-y-5 text-lg text-ink-soft">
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
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-9 flex flex-wrap gap-3">
              {DOMAINS.map((d, i) => (
                <li
                  key={d.label}
                  className={`sticker transition-transform duration-300 hover:rotate-0 hover:scale-105 ${
                    i % 2 ? "rotate-2" : "-rotate-2"
                  }`}
                  style={{ background: d.bg }}
                >
                  {d.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* The toolbox, written up like a café menu board */}
        <Reveal delay={0.15} className="relative">
          <MiniMug className="absolute -right-3 -top-9 z-10 h-20 w-20 rotate-12 sm:-right-6" />
          <div className="poster-card relative p-6 shadow-retro-lg sm:p-9">
            <div className="text-center">
              <p className="flex items-center justify-center gap-2 font-display text-lg tracking-[0.3em] text-rust">
                <StarGlyph className="h-3.5 w-3.5 text-mustard" />
                Served daily
                <StarGlyph className="h-3.5 w-3.5 text-mustard" />
              </p>
              <h3 className="text-5xl sm:text-6xl">The toolbox menu</h3>
              <div className="mx-auto mt-2 flex items-center justify-center gap-2">
                <span className="h-[3px] w-12 rounded-full bg-mustard" />
                <span className="h-2 w-2 rounded-full bg-orange" />
                <span className="h-[3px] w-12 rounded-full bg-mustard" />
              </div>
            </div>
            <div className="mt-7 space-y-6">
              {TOOLBOX.map((shelf) => (
                <div key={shelf.shelf}>
                  <div className="flex items-end gap-3">
                    <h4 className="text-[1.75rem] leading-none tracking-wide text-pine">
                      {shelf.shelf}
                    </h4>
                    <span className="mb-1.5 flex-1 border-b-[3px] border-dotted border-line" />
                  </div>
                  <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
                    {shelf.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1.5 font-bold"
                      >
                        <StarGlyph className="h-3 w-3 flex-none text-mustard" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
