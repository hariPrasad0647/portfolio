import Image from "next/image";
import Link from "next/link";

import profile from "@/public/images/heroProfile.png";
import { Mug, Sprig, Squiggle } from "@/components/ui/doodles";
import { ArrowIcon, PinIcon } from "@/components/ui/icons";

export default function Hero() {
  return (
    <section className="container-cozy grid items-center gap-14 pb-20 pt-10 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-28 lg:pt-20">
      <div>
        <p
          data-reveal
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm font-bold text-ink-soft shadow-cozy"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" />
          </span>
          Available for freelance projects
        </p>

        <h1
          data-reveal
          style={{ ["--reveal-delay" as string]: "80ms" }}
          className="mt-6 text-[2.6rem] font-semibold leading-[1.05] xs:text-5xl sm:text-6xl lg:text-[4.25rem]"
        >
          I build calm,{" "}
          <span className="relative inline-block whitespace-nowrap text-clay">
            reliable
            <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-honey" />
          </span>{" "}
          backends for busy apps.
        </h1>

        <p
          data-reveal
          style={{ ["--reveal-delay" as string]: "160ms" }}
          className="mt-7 max-w-xl text-lg text-ink-soft sm:text-xl"
        >
          I&apos;m <strong className="text-ink">Hari Prasad</strong>, a Node.js
          developer at OZRIT. I build REST APIs, payment flows, and real-time
          features with Node.js, Express, and React, for fintech, ride-booking,
          and invoice products.
        </p>

        <div
          data-reveal
          style={{ ["--reveal-delay" as string]: "240ms" }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Link href="/#work" className="btn-primary group">
            See my work
            <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/#contact" className="btn-ghost">
            Let&apos;s talk about your project
          </Link>
        </div>

        <p
          data-reveal
          style={{ ["--reveal-delay" as string]: "320ms" }}
          className="mt-8 flex items-center gap-2 text-sm font-semibold text-ink-soft"
        >
          <PinIcon className="h-4 w-4 text-clay" />
          Hyderabad, India · Open to remote work
        </p>
      </div>

      {/* Polaroid + sticky note */}
      <div
        data-reveal
        style={{ ["--reveal-delay" as string]: "200ms" }}
        className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm"
      >
        <Sprig className="absolute -left-10 -top-8 z-10 hidden h-20 w-20 -rotate-12 text-sage sm:block" />
        <figure className="relative rotate-[3deg] rounded-md bg-[#FFFBF4] p-3 pb-14 shadow-lift transition-transform duration-500 hover:rotate-0">
          {/* tape */}
          <span className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 rounded-sm bg-[#EBD6A8]/80 shadow-sm" />
          <div className="relative aspect-square overflow-hidden rounded-sm bg-[#F2D9B5]">
            <Image
              src={profile}
              alt="Portrait of Hari Prasad, smiling"
              fill
              priority
              sizes="(min-width: 640px) 384px, 90vw"
              className="object-cover object-top mix-blend-multiply [filter:sepia(.7)_saturate(1.1)_hue-rotate(-12deg)_contrast(1.05)]"
            />
          </div>
          <figcaption className="absolute bottom-3 left-5 font-serif text-xl italic text-[#5A4337]">
            hi, I&apos;m Hari :)
          </figcaption>
        </figure>

        <div className="absolute -bottom-14 -right-2 w-48 rotate-[5deg] rounded-sm bg-honey-soft p-4 shadow-lift transition-transform duration-500 hover:rotate-0 sm:-right-10 sm:w-52">
          <div className="flex items-center gap-2">
            <Mug className="h-8 w-8" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-honey">
              Right now
            </span>
          </div>
          <p className="mt-1 font-serif text-lg font-semibold leading-snug">
            Node.js Developer at OZRIT
          </p>
        </div>
      </div>
    </section>
  );
}
