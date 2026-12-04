import { useState } from "react";

import { motion } from "framer-motion";
import {
  BarChart3Icon,
  CalendarCheckIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  type LucideIcon,
} from "lucide-react";

import { EASE_OUT_EXPO } from "@/animation/motion";
import SectionLabel from "@/components/ui/section-label";
import SplitText from "@/components/ui/split-text";
import { classNames } from "@/utility/classNames";

type Capability = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const CAPABILITIES: Capability[] = [
  {
    title: "Secure Payments",
    description:
      "Checkout flows with payment gateway integration, server-side verification and automated order confirmation emails.",
    icon: CreditCardIcon,
  },
  {
    title: "Analytics Dashboards",
    description:
      "Admin dashboards that turn raw data into clear tables, charts and numbers people can act on.",
    icon: BarChart3Icon,
  },
  {
    title: "Role-based Access",
    description:
      "Authentication and permission layers so every user sees exactly what they should — nothing more.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Booking Systems",
    description:
      "Scheduling and reservation flows with availability, confirmations and a frictionless booking experience.",
    icon: CalendarCheckIcon,
  },
];

/**
 * Horizontal accordion on desktop (hovered panel expands),
 * stacked cards on mobile.
 */
export default function Capabilities() {
  const [active, setActive] = useState(0);

  return (
    <section className="container-x py-20 sm:py-32">
      <SectionLabel index="02" title="What I build" />
      <h2 className="mt-10 max-w-4xl font-display text-[clamp(2.4rem,6vw,5.5rem)] font-bold leading-[0.95] tracking-tight">
        <SplitText text="Products that do" inView />{" "}
        <span className="text-muted-foreground">
          <SplitText text="real work." inView delay={0.15} />
        </span>
      </h2>

      <div className="mt-14 flex flex-col gap-3 lg:h-[460px] lg:flex-row">
        {CAPABILITIES.map((c, i) => {
          const isActive = active === i;
          const Icon = c.icon;
          return (
            <motion.article
              key={c.title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.9,
                delay: i * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              className={classNames(
                "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-[flex-grow,background-color,border-color,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8 lg:min-w-0",
                isActive
                  ? "border-accent bg-accent text-accent-foreground lg:flex-[3.2]"
                  : "border-border bg-card lg:flex-1",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={classNames(
                    "font-mono text-xs",
                    isActive
                      ? "text-accent-foreground/70"
                      : "text-muted-foreground",
                  )}
                >
                  0{i + 1}
                </span>
                <span
                  className={classNames(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-transform duration-700",
                    isActive
                      ? "rotate-0 border-accent-foreground/30"
                      : "-rotate-12 border-border",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-16 lg:mt-0">
                <h3
                  className={classNames(
                    "font-display font-bold leading-none tracking-tight transition-all duration-700",
                    isActive
                      ? "text-3xl sm:text-4xl xl:text-5xl"
                      : "text-3xl sm:text-4xl lg:text-2xl xl:text-2xl",
                  )}
                >
                  {c.title}
                </h3>
                <p
                  className={classNames(
                    "mt-4 max-w-md text-sm leading-relaxed transition-all duration-700 sm:text-base",
                    isActive
                      ? "text-accent-foreground/80 lg:translate-y-0 lg:opacity-100"
                      : "text-muted-foreground lg:pointer-events-none lg:h-0 lg:translate-y-4 lg:opacity-0",
                  )}
                >
                  {c.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
