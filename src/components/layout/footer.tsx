import Link from "next/link";

import { siteMetadata } from "@/data/siteMetaData.mjs";
import Treeline from "@/components/art/treeline";
import { StarGlyph } from "@/components/art/shapes";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/icons";
import { NAV_LINKS } from "@/components/layout/navbar";

export const SOCIALS = [
  { label: "GitHub", href: siteMetadata.github, Icon: GithubIcon },
  { label: "LinkedIn", href: siteMetadata.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${siteMetadata.email}`, Icon: MailIcon },
];

const SKY = [
  { l: "8%", t: "22%", s: 10, d: 0 },
  { l: "22%", t: "58%", s: 7, d: 1.2 },
  { l: "38%", t: "18%", s: 8, d: 2.1 },
  { l: "63%", t: "30%", s: 11, d: 0.7 },
  { l: "78%", t: "62%", s: 7, d: 1.7 },
  { l: "91%", t: "24%", s: 9, d: 2.6 },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 text-[#F7E8CF]">
      <Treeline className="block h-[260px] w-full text-night" />
      <div className="relative -mt-px overflow-hidden bg-night">
        {SKY.map((s, i) => (
          <StarGlyph
            key={i}
            className="absolute animate-twinkle text-[#D9A42B]"
            style={{
              left: s.l,
              top: s.t,
              width: s.s * 2,
              height: s.s * 2,
              animationDelay: `${s.d}s`,
            }}
          />
        ))}
        <div className="container-cozy relative py-14">
          <p className="font-display text-[3.4rem] leading-[0.9] sm:text-8xl">
            Keep it cozy.
            <br />
            <span className="text-[#E8A15F]">Keep shipping.</span>
          </p>
          <div className="mt-10 flex flex-col gap-8 border-t-2 border-dashed border-[#F7E8CF]/25 pt-8 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-xl tracking-[0.08em]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="opacity-80 transition hover:text-[#E9BA4C] hover:opacity-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#F7E8CF]/40 transition hover:-translate-y-1 hover:border-[#E9BA4C] hover:bg-[#E9BA4C] hover:text-[#2A2522]"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-sm opacity-70">
            © {new Date().getFullYear()} Hari Prasad · Made with care in
            Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
