import { type Project } from "@/utility/types";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export const PROJECTS: Project[] = [
  {
    slug: "devi-pickles",
    name: "Devi Pickles",
    favicon: "/images/projects/logos/devifavicon.ico",
    images: [
      "/images/projects/devi1.png",
      "/images/projects/devi2.png",
      "/images/projects/devi3.png",
    ],
    description:
      "A full-stack food ordering platform with user authentication, secure payments, and automated order confirmation emails, built to deliver a seamless online purchasing experience.",
    tags: ["Next.js", "Tailwind CSS", "Payments", "Auth", "Vercel"],
    sourceCodeHref: "https://github.com/hariPrasad0647/devipickles",
    liveWebsiteHref: "https://www.devipickles.com",
  },
  {
    slug: "portfolio",
    name: "My Portfolio",
    favicon: "/favicon.ico",
    images: ["/images/projects/p11.png"],
    description:
      "My personal portfolio website made using Next.js, Tailwind CSS and Framer Motion.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveWebsiteHref: siteMetadata.siteUrl,
  },
];
