import Link from "next/link";
import { NextSeo } from "next-seo";
import { ArrowLeftIcon } from "lucide-react";

import { ENTER_DELAY } from "@/animation/motion";
import PageTransition from "@/components/page-transition";
import Magnetic from "@/components/ui/magnetic";
import SplitText from "@/components/ui/split-text";
import VelocityMarquee from "@/components/ui/velocity-marquee";
import { useUI } from "@/context/ui-context";

export default function PageNotFound() {
  const { ready } = useUI();

  return (
    <PageTransition label="404">
      <NextSeo title="Page not found | Hari Prasad" noindex />
      <section className="flex min-h-[90svh] flex-col justify-center pt-28">
        <div className="container-x">
          <span className="eyebrow">
            <span className="text-accent">(Error)</span> — Page not found
          </span>
          <h1 className="mt-4 font-display text-[clamp(7rem,32vw,26rem)] font-extrabold leading-[0.8] tracking-[-0.06em]">
            <SplitText
              text="404"
              play={ready}
              delay={ENTER_DELAY}
              stagger={0.08}
            />
          </h1>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
            <p className="max-w-md text-lg text-muted-foreground">
              This page wandered off. Maybe it is still in a feature branch.
            </p>
            <Magnetic>
              <Link
                href="/"
                scroll={false}
                className="group flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground"
              >
                <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back home
              </Link>
            </Magnetic>
          </div>
        </div>
        <div className="mt-16 border-y border-border py-4 text-muted-foreground">
          <VelocityMarquee baseVelocity={-2}>
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="mx-6 font-display text-3xl font-bold uppercase"
              >
                Lost in the void ✦
              </span>
            ))}
          </VelocityMarquee>
        </div>
      </section>
    </PageTransition>
  );
}
