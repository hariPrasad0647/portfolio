import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

import ThemeToggle from "@/components/ui/theme-toggle";
import MiniMug from "@/components/art/mini-mug";
import { StarGlyph } from "@/components/art/shapes";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Journey", href: "/#journey" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 px-3 pt-3 sm:px-6"
    >
      <nav
        aria-label="Main"
        className={`container-cozy flex h-[4.25rem] items-center justify-between rounded-full border-[3px] transition-all duration-300 sm:px-5 ${
          scrolled || open
            ? "border-outline bg-card/90 shadow-retro backdrop-blur-md"
            : "border-transparent"
        }`}
      >
        <Link
          href="/"
          className="group flex items-center gap-1.5"
          onClick={() => setOpen(false)}
          aria-label="Hari Prasad, home"
        >
          <MiniMug className="h-11 w-11 transition-transform duration-300 group-hover:-rotate-12" />
          <span className="font-display text-[2rem] leading-none tracking-wide">
            Hari
          </span>
          <StarGlyph className="h-4 w-4 text-orange transition-transform duration-500 group-hover:rotate-[144deg]" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative px-4 py-2 font-display text-[1.35rem] tracking-[0.08em] text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute inset-x-4 bottom-1 h-[3px] origin-left scale-x-0 rounded-full bg-orange transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="btn-primary hidden py-1.5 text-lg sm:inline-flex"
          >
            Get in touch
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-outline bg-card shadow-retro-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="container-cozy mt-2 rounded-[22px] border-[3px] border-outline bg-card p-3 shadow-retro md:hidden"
          >
            <ul className="flex flex-col">
              {[...NAV_LINKS, { label: "Get in touch", href: "/#contact" }].map(
                (link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 font-display text-3xl tracking-wide hover:bg-mustard-soft"
                    >
                      <StarGlyph className="h-4 w-4 text-orange" />
                      {link.label}
                    </Link>
                  </motion.li>
                ),
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
