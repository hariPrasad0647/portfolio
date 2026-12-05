import Link from "next/link";
import { NextSeo } from "next-seo";
import { motion } from "framer-motion";

import { ART } from "@/components/art/palette";
import { Flake, Star, pinePath } from "@/components/art/shapes";
import { MiniMugArt } from "@/components/art/mini-mug";
import { ArrowIcon } from "@/components/ui/icons";

export default function PageNotFound() {
  return (
    <>
      <NextSeo title="Page not found | Hari Prasad" noindex />
      <section className="container-cozy flex min-h-[72vh] flex-col items-center justify-center py-16 text-center">
        <motion.svg
          viewBox="0 0 300 180"
          className="w-full max-w-sm"
          aria-hidden
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Star x={60} y={30} r={9} twinkle />
          <Star x={240} y={40} r={11} twinkle delay={1} />
          <Flake x={150} y={28} s={12} twinkle delay={0.5} />
          {[50, 95, 205, 250].map((cx, i) => (
            <g
              key={cx}
              className="svg-base animate-sway"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <path
                d={pinePath(cx, 170, i % 2 ? 120 : 140, i % 2 ? 70 : 82, 4)}
                fill={ART.pine}
                stroke={ART.ink}
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </g>
          ))}
          <g transform="translate(118 110)">
            <MiniMugArt />
          </g>
        </motion.svg>
        <p className="mt-4 font-display text-2xl tracking-[0.25em] text-rust">
          Error 404
        </p>
        <h1 className="mt-1 text-6xl leading-[0.9] sm:text-8xl">
          Lost in the woods.
        </h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          This page wandered off, or it never existed. Let&apos;s get you back
          somewhere warm.
        </p>
        <Link href="/" className="btn-primary group mt-8">
          Back home
          <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </section>
    </>
  );
}
