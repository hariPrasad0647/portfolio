import Link from "next/link";
import { NextSeo } from "next-seo";
import { ArrowUpRightIcon } from "lucide-react";

import PageTransition from "@/components/page-transition";
import AboutHero from "@/components/about/about-hero";
import Timeline from "@/components/about/timeline";
import TechMarquee from "@/components/home/tech-marquee";
import SplitText from "@/components/ui/split-text";
import { EXPERIENCE } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function About() {
  return (
    <PageTransition label="About">
      <NextSeo
        title="About Hari Prasad | Software Developer"
        description="Learn more about Hari Prasad, a dedicated Software Developer with 2 years of experience. Discover the journey, skills, and passion that drive me to create innovative and user-friendly web solutions."
        canonical={`${siteMetadata.siteUrl}/about`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/about`,
          title: "Learn Hari Prasad - Software Developer",
          description:
            "Dive into the story of Hari Prasad, a Software Developer. Uncover the experiences, skills, and passion that fuel a commitment to delivering exceptional web solutions.",
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              alt: "Hari Prasad - Portfolio Image",
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            property: "keywords",
            content:
              "Software Developer portfolio, Software Developer, React Developer, Frontend Developer, Web Developer, JavaScript, HTML, CSS, Professional Journey, Skills, Passion for Web Development",
          },
        ]}
      />
      <AboutHero />
      <TechMarquee />
      <Timeline index="01" title="Experience" items={EXPERIENCE} />
      <Timeline index="02" title="Education" items={EDUCATION} />

      <section className="container-x py-16 sm:py-24">
        <Link
          href="/projects"
          scroll={false}
          data-cursor="Go"
          className="group flex items-end justify-between gap-6 border-y border-border py-10 sm:py-14"
        >
          <span>
            <span className="eyebrow">Next up</span>
            <span className="mt-3 block font-display text-[clamp(2.8rem,9vw,8rem)] font-bold leading-none tracking-tight transition-colors duration-500 group-hover:text-accent">
              <SplitText text="See my work" inView />
            </span>
          </span>
          <span className="mb-2 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground sm:h-24 sm:w-24">
            <ArrowUpRightIcon className="h-6 w-6 sm:h-8 sm:w-8" />
          </span>
        </Link>
      </section>
    </PageTransition>
  );
}
