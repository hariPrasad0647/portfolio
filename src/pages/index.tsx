import { NextSeo } from "next-seo";

import Hero from "@/components/sections/hero";
import Ribbon from "@/components/sections/ribbon";
import About from "@/components/sections/about";
import Work from "@/components/sections/work";
import Services from "@/components/sections/services";
import Journey from "@/components/sections/journey";
import Contact from "@/components/sections/contact";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Home() {
  return (
    <>
      <NextSeo
        title="Hari Prasad | Node.js & Full-Stack Developer"
        description={siteMetadata.description}
        canonical={siteMetadata.siteUrl}
        openGraph={{
          url: siteMetadata.siteUrl,
          title: "Hari Prasad | Node.js & Full-Stack Developer",
          description: siteMetadata.description,
          images: [
            {
              url: siteMetadata.socialBanner,
              width: 1200,
              height: 630,
              type: "image/jpeg",
              alt: "Hari Prasad, Node.js & full-stack developer: portfolio preview",
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{ cardType: "summary_large_image" }}
        additionalMetaTags={[
          {
            name: "keywords",
            content:
              "Hari Prasad, Node.js Developer, Backend Developer, MERN Stack Developer, Full-Stack Developer, Express.js, REST APIs, Razorpay, Stripe, Socket.IO, Freelance Developer Hyderabad",
          },
        ]}
      />
      <Hero />
      <Ribbon />
      <About />
      <Work />
      <Services />
      <Journey />
      <Contact />
    </>
  );
}
