import { useEffect, useState } from "react";
import Link from "next/link";

import ThemeToggle from "@/components/ui/theme-toggle";
import { Mug } from "@/components/ui/doodles";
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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={`container-cozy flex h-16 items-center justify-between rounded-full border transition-all duration-300 sm:px-6 ${
          scrolled || open
            ? "bg-card/85 border-line shadow-cozy backdrop-blur-md"
            : "border-transparent"
        }`}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 font-serif text-2xl font-semibold"
          onClick={() => setOpen(false)}
        >
          <Mug className="h-9 w-9 transition-transform group-hover:-rotate-6" />
          <span>
            hari<span className="text-clay">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 font-semibold text-ink-soft transition hover:bg-paper-deep hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/#contact" className="btn-primary hidden sm:inline-flex">
            Say hello
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card md:hidden"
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

      {open && (
        <div
          id="mobile-menu"
          className="container-cozy mt-2 rounded-[1.75rem] border border-line bg-card p-3 shadow-lift md:hidden"
        >
          <ul className="flex flex-col">
            {[...NAV_LINKS, { label: "Say hello", href: "/#contact" }].map(
              (link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-serif text-xl font-semibold hover:bg-paper-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
