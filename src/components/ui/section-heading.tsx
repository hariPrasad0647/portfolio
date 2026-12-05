import { type ReactNode } from "react";

import { Sprig } from "@/components/ui/doodles";

export default function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div
      data-reveal
      className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <span className="eyebrow">
        <Sprig className="h-5 w-5 text-sage" />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-[2.1rem] font-semibold leading-[1.1] sm:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-ink-soft">{children}</p>}
    </div>
  );
}
