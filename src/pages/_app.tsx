import type { AppProps } from "next/app";
import { useRouter } from "next/router";

import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, MotionConfig } from "framer-motion";

import MainLayout from "@/layout/main-layout";
import Cursor from "@/components/cursor";
import Preloader from "@/components/preloader";
import { UIProvider } from "@/context/ui-context";
// Fonts are bundled locally (no request to Google at build/dev time)
import "@fontsource-variable/syne";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <MotionConfig reducedMotion="user">
          <UIProvider>
            <Preloader />
            <MainLayout>
              <AnimatePresence
                mode="wait"
                onExitComplete={() => window.scrollTo(0, 0)}
              >
                <Component key={router.asPath.split("#")[0]} {...pageProps} />
              </AnimatePresence>
            </MainLayout>
            <Cursor />
          </UIProvider>
        </MotionConfig>
      </ThemeProvider>
      <Analytics />
    </>
  );
}
