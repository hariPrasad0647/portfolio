import { NextSeo } from "next-seo";
import { ArrowUpRightIcon } from "lucide-react";

import { motion } from "framer-motion";

import { EASE_OUT_EXPO, ENTER_DELAY } from "@/animation/motion";
import PageTransition from "@/components/page-transition";
import ProjectIndex from "@/components/projects/project-index";
import ProjectDetail from "@/components/projects/project-detail";
import { GithubIcon } from "@/components/icons";
import FitText from "@/components/ui/fit-text";
import Magnetic from "@/components/ui/magnetic";
import SplitText from "@/components/ui/split-text";
import { useUI } from "@/context/ui-context";
import { PROJECTS } from "@/data/projects";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Projects() {
  const { ready } = useUI();

  return (
    <PageTransition label="Projects">
      <NextSeo
        title="Projects by Hari Prasad - Software Developer Portfolio"
        description="Explore a collection of projects by Hari Prasad, a seasoned Software Developer. From innovative web applications to responsive interfaces, discover the depth and diversity of my work."
        canonical={`${siteMetadata.siteUrl}/projects`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/projects`,
          title: "Discover Projects by Hari Prasad - Software Developer",
          description:
            "Explore a showcase of projects crafted by Hari Prasad, a Software Developer. Witness the fusion of creativity and technology in web development.",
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
              "Projects,Hari Prasad, Software Developer, React Developer, Frontend Developer, Web Development, JavaScript, HTML, CSS, UI/UX, Web Applications, Responsive Design",
          },
        ]}
      />
      <section className="container-x pb-10 pt-32 sm:pt-40">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, delay: ENTER_DELAY, ease: EASE_OUT_EXPO }}
          className="eyebrow block"
        >
          <span className="text-accent">(Work)</span> — Things I&apos;ve
          designed, built &amp; shipped
        </motion.span>
        <h1 className="mt-6 font-display text-[12vw] font-extrabold uppercase leading-[0.84] tracking-[-0.045em]">
          <FitText max={260}>
            <SplitText text="Selected" play={ready} delay={ENTER_DELAY} />
            <br />
            <span className="inline-flex items-start gap-3">
              <SplitText text="Work" play={ready} delay={ENTER_DELAY + 0.12} />
              <motion.sup
                initial={{ opacity: 0 }}
                animate={{ opacity: ready ? 1 : 0 }}
                transition={{ delay: ENTER_DELAY + 0.6 }}
                className="mt-[0.15em] font-mono text-[0.15em] font-normal tracking-normal text-accent"
              >
                ({String(PROJECTS.length).padStart(2, "0")})
              </motion.sup>
            </span>
          </FitText>
        </h1>
      </section>

      <section className="container-x py-10">
        <ProjectIndex projects={PROJECTS} />
      </section>

      <section className="container-x">
        {PROJECTS.map((p, i) => (
          <ProjectDetail key={p.slug} project={p} index={i} />
        ))}
      </section>

      <section className="container-x pb-10 pt-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 sm:p-14">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-[100px]"
          />
          <div className="relative grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="eyebrow">In the workshop</span>
              <p className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                I&apos;m currently building new projects and going deeper into
                backend development.
              </p>
              <p className="mt-4 text-muted-foreground">
                The latest experiments land on GitHub first.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Magnetic>
                <a
                  href={`${siteMetadata.github}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-full bg-foreground py-3 pl-6 pr-3 font-semibold text-background"
                >
                  <GithubIcon className="h-5 w-5" />
                  Visit GitHub
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
