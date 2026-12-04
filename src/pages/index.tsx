import { NextSeo } from "next-seo";

import PageTransition from "@/components/page-transition";
import Hero from "@/components/home/hero";
import TechMarquee from "@/components/home/tech-marquee";
import Intro from "@/components/home/intro";
import Capabilities from "@/components/home/capabilities";
import Toolbox from "@/components/home/toolbox";
import SelectedWork from "@/components/home/selected-work";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Home() {
  return (
    <PageTransition label="Home">
      <NextSeo
        title="Hari Prasad | Software Developer"
        description="Explore the professional portfolio of Hari Prasad, a skilled Software Developer with 2 years of hands-on experience. Discover innovative projects, expertise in modern web technologies, and a passion for creating seamless user experiences."
        canonical={siteMetadata.siteUrl}
        openGraph={{
          url: siteMetadata.siteUrl,
          title: "Hari Prasad - Software Developer",
          description:
            "Dive into the world of web development with Hari prasad. Discover a Software Developer with 2 years of expertise, showcasing cutting-edge projects and a commitment to crafting exceptional user interfaces.",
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
              "React Developer, Software Developer, Frontend Developer, Web Developer, JavaScript, HTML, CSS, Portfolio, UI/UX, React.js, Frontend Development, Web Development, JavaScript Developer, Responsive Design",
          },
        ]}
      />
      <Hero />
      <TechMarquee />
      <Intro />
      <Capabilities />
      <Toolbox />
      <SelectedWork />
    </PageTransition>
  );
}
