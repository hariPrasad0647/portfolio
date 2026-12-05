import { type ReactNode } from "react";

import Reveal from "@/components/ui/reveal";
import { StarGlyph } from "@/components/art/shapes";

export default function SectionTitle({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="flex items-center gap-2 font-display text-xl tracking-[0.22em] text-rust">
        <StarGlyph className="h-4 w-4 text-mustard" />
        {eyebrow}
      </p>
      <h2 className="mt-2 text-[3.25rem] leading-[0.9] sm:text-7xl">{title}</h2>
      {children && <p className="mt-5 text-lg text-ink-soft">{children}</p>}
    </Reveal>
  );
}
