import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { CommandIcon } from "lucide-react";

import { EASE_IN_OUT, EASE_OUT_EXPO } from "@/animation/motion";
import ThemeToggle from "@/components/theme-toggle";
import RollText from "@/components/ui/roll-text";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { useUI } from "@/context/ui-context";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { useLocalTime } from "@/hooks/useLocalTime";
import { classNames } from "@/utility/classNames";
import { type NavRoute } from "@/utility/types";

export interface NavbarProps {
  routes: NavRoute[];
}

function Logo() {
  return (
    <Link
      href="/"
      scroll={false}
      aria-label="Hari Prasad — home"
      className="group flex items-center gap-3"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-foreground font-display text-sm font-extrabold text-background transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]">
        HP
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-accent" />
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-sm font-bold">Hari Prasad</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Software Developer
        </span>
      </span>
    </Link>
  );
}

export default function Navbar({ routes }: NavbarProps) {
  const router = useRouter();
  const { openPalette, openContact } = useUI();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 240);
    setScrolled(latest > 24);
  });

  // Close the mobile menu after navigating
  useEffect(() => {
    const close = () => setMenuOpen(false);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  // Lock page scroll only while the menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => router.pathname === href;
  const highlighted = hovered ?? routes.find((r) => isActive(r.href))?.href;

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
        animate={{ y: hidden && !menuOpen ? "-130%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      >
        <nav
          aria-label="Main"
          className={classNames(
            "mx-auto flex max-w-[1400px] items-center justify-between gap-4 rounded-full border py-2 pl-2 pr-2 transition-all duration-500 sm:pl-3",
            scrolled || menuOpen
              ? "border-border bg-background/75 shadow-lg shadow-black/5 backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Logo />

          <ul
            className="relative hidden items-center gap-1 rounded-full md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {routes.map((route, i) => (
              <li key={route.href} className="relative">
                <Link
                  href={route.href}
                  scroll={false}
                  onMouseEnter={() => setHovered(route.href)}
                  aria-current={isActive(route.href) ? "page" : undefined}
                  className={classNames(
                    "group relative z-10 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                    highlighted === route.href
                      ? "text-background"
                      : "text-foreground",
                  )}
                >
                  <span className="font-mono text-[10px] opacity-60">
                    0{i + 1}
                  </span>
                  <RollText>{route.title}</RollText>
                </Link>
                {highlighted === route.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command menu"
              className="hidden h-10 items-center gap-2 rounded-full border border-border px-3 text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground lg:flex"
            >
              <span>Quick nav</span>
              <kbd className="flex items-center gap-0.5 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                <CommandIcon className="h-3 w-3" />K
              </kbd>
            </button>
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground lg:hidden"
            >
              <CommandIcon className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={openContact}
              className="group hidden h-10 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.04] md:flex"
            >
              <RollText>Let&apos;s talk</RollText>
            </button>

            {/* Mobile menu trigger */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background md:hidden"
            >
              <span
                className={classNames(
                  "absolute h-[1.5px] w-4 bg-current transition-transform duration-300",
                  menuOpen ? "rotate-45" : "-translate-y-[3px]",
                )}
              />
              <span
                className={classNames(
                  "absolute h-[1.5px] w-4 bg-current transition-transform duration-300",
                  menuOpen ? "-rotate-45" : "translate-y-[3px]",
                )}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        routes={routes}
        isActive={isActive}
        onContact={openContact}
      />
    </>
  );
}

function MobileMenu({
  open,
  routes,
  isActive,
  onContact,
}: {
  open: boolean;
  routes: NavRoute[];
  // eslint-disable-next-line no-unused-vars
  isActive: (href: string) => boolean;
  onContact: () => void;
}) {
  const time = useLocalTime();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-foreground px-6 pb-8 pt-28 text-background md:hidden"
          initial={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 44px) 36px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
          transition={{ duration: 0.8, ease: EASE_IN_OUT }}
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/50">
              Navigation
            </span>
            <ul className="mt-6 border-t border-background/[0.15]">
              {routes.map((route, i) => (
                <li
                  key={route.href}
                  className="overflow-hidden border-b border-background/[0.15]"
                >
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{
                      duration: 0.7,
                      ease: EASE_OUT_EXPO,
                      delay: 0.25 + i * 0.07,
                    }}
                  >
                    <Link
                      href={route.href}
                      scroll={false}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span
                        className={classNames(
                          "font-display text-5xl font-bold xs:text-6xl",
                          isActive(route.href) && "text-accent",
                        )}
                      >
                        {route.title}
                      </span>
                      <span className="font-mono text-xs text-background/50">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.button
              type="button"
              onClick={onContact}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 w-full rounded-full bg-accent py-4 font-display text-lg font-bold text-accent-foreground"
            >
              Let&apos;s talk
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-end justify-between"
          >
            <div className="flex gap-3">
              <a
                href={siteMetadata.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-background/20"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={siteMetadata.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-background/20"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
            <div className="text-right font-mono text-[11px] uppercase tracking-[0.15em] text-background/50">
              <div>Hyderabad, IN</div>
              <div className="text-background">{time ?? "--:--:--"} IST</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
