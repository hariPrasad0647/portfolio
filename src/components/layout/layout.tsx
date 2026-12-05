import { type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import GrungeDefs from "@/components/art/grunge-defs";
import ScrollProgress from "@/components/ui/scroll-progress";
import Snowfall from "@/components/art/snowfall";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <GrungeDefs />
      <ScrollProgress />
      <Snowfall />
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
