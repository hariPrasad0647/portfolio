import { useRef } from "react";
import Link from "next/link";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
} from "lucide-react";

import FitText from "@/components/ui/fit-text";
import Magnetic from "@/components/ui/magnetic";
import RollText from "@/components/ui/roll-text";
import SplitText from "@/components/ui/split-text";
import { useUI } from "@/context/ui-context";
import { routes } from "@/data/navigationRoutes";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { useCopy } from "@/hooks/useCopy";
import { useLocalTime } from "@/hooks/useLocalTime";

const SOCIALS = [
  { label: "GitHub", href: siteMetadata.github },
  { label: "LinkedIn", href: siteMetadata.linkedin },
  { label: "Email", href: `mailto:${siteMetadata.email}` },
];

export default function Footer() {
  const { openContact } = useUI();
  const { copied, copy } = useCopy();
  const time = useLocalTime();
  const ref = useRef<HTMLElement>(null);

  // Giant name rises into place as the footer scrolls in
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const nameY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);

  return (
    <footer
      ref={ref}
      id="contact"
      className="relative mt-24 overflow-hidden rounded-t-[2rem] bg-foreground text-background sm:rounded-t-[3rem]"
    >
      <div className="container-x pb-6 pt-20 sm:pt-28">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/50 sm:text-xs">
          <span className="text-accent">(05)</span> Contact — Open to new
          opportunities
        </span>

        <div className="mt-8 grid items-end gap-12 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(3rem,9vw,8.5rem)] font-bold leading-[0.9] tracking-tight lg:col-span-8">
            <SplitText text="Have an idea?" inView />
            <br />
            <span className="text-background/40">
              <SplitText text="Let's build it." inView delay={0.2} />
            </span>
          </h2>

          <div className="flex lg:col-span-4 lg:justify-end">
            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={openContact}
                data-cursor="Write"
                className="group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-accent font-display text-lg font-bold text-accent-foreground sm:h-48 sm:w-48"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-background transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative flex flex-col items-center gap-1 transition-colors duration-500 group-hover:text-foreground">
                  <ArrowUpRightIcon className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
                  Get in touch
                </span>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-background/[0.15] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => copy(siteMetadata.email)}
            className="group flex items-center gap-3 self-start rounded-full border border-background/20 py-2 pl-5 pr-2 transition-colors hover:border-accent"
          >
            <span className="font-display text-base font-semibold sm:text-xl">
              {siteMetadata.email}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              {copied ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )}
            </span>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email copied to clipboard" : ""}
            </span>
          </button>

          <ul className="flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1 rounded-full border border-background/20 px-4 py-2 text-sm transition-colors hover:border-background hover:bg-background hover:text-foreground"
                >
                  <RollText>{s.label}</RollText>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 font-mono text-[11px] uppercase tracking-[0.15em] text-background/50 sm:grid-cols-4">
          <div>
            <div className="mb-2 text-background/30">Local time</div>
            <div className="text-background">{time ?? "--:--:--"} IST</div>
          </div>
          <div>
            <div className="mb-2 text-background/30">Based in</div>
            <div className="text-background">Hyderabad, India</div>
          </div>
          <nav aria-label="Footer">
            <div className="mb-2 text-background/30">Pages</div>
            <ul className="space-y-1">
              {routes.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    scroll={false}
                    className="group inline-flex text-background"
                  >
                    <RollText>{r.title}</RollText>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-start sm:justify-end">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-2 text-background"
            >
              <RollText>Back to top</RollText>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-background/20 transition-transform duration-300 group-hover:-translate-y-1">
                <ArrowUpIcon className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Signature: oversized name cropped at the bottom edge */}
      <div className="relative select-none overflow-hidden" aria-hidden>
        <motion.div
          style={{ y: nameY }}
          className="px-3 font-display text-[12vw] font-extrabold uppercase leading-[0.78] tracking-[-0.05em] text-background/[0.07]"
        >
          <FitText max={1200}>Hari Prasad</FitText>
        </motion.div>
      </div>

      <div className="container-x flex flex-col justify-between gap-2 border-t border-background/10 py-5 font-mono text-[10px] uppercase tracking-[0.15em] text-background/40 sm:flex-row">
        <span>
          © {new Date().getFullYear()} Hari Prasad. All rights reserved.
        </span>
        <span>Designed &amp; built with Next.js + Framer Motion</span>
      </div>
    </footer>
  );
}
