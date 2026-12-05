import Link from "next/link";
import { NextSeo } from "next-seo";

import { Mug } from "@/components/ui/doodles";
import { ArrowIcon } from "@/components/ui/icons";

export default function PageNotFound() {
  return (
    <>
      <NextSeo title="Page not found | Hari Prasad" noindex />
      <section className="container-cozy flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <Mug className="h-24 w-24 animate-float" />
        <p className="eyebrow mt-6">404</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">
          This page wandered off.
        </h1>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          It might have moved, or it never existed. The home page is a good
          place to start again.
        </p>
        <Link href="/" className="btn-primary group mt-8">
          Back home
          <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </section>
    </>
  );
}
