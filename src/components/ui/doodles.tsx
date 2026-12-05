import { type SVGProps } from "react";
import { type Doodle } from "@/data/content";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Little hand-drawn illustrations used on project covers. */
export function ProjectDoodle({
  kind,
  ...props
}: { kind: Doodle } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden {...props}>
      <g {...stroke}>
        {kind === "coin" && (
          <>
            <ellipse cx="48" cy="62" rx="26" ry="9" />
            <path d="M22 62v-8M74 62v-8" />
            <ellipse cx="48" cy="54" rx="26" ry="9" />
            <ellipse cx="72" cy="36" rx="20" ry="20" />
            <ellipse cx="72" cy="36" rx="13" ry="13" />
            <path d="M68 31h7a3 3 0 0 1 0 6h-6a3 3 0 0 0 0 6h8M72 27v3M72 43v3" />
          </>
        )}
        {kind === "car" && (
          <>
            <path d="M18 60h84M26 60v-12l10-14h40l12 14h6a4 4 0 0 1 4 4v8" />
            <path d="M40 34v14M58 34v14M26 48h76" />
            <circle cx="40" cy="62" r="8" />
            <circle cx="84" cy="62" r="8" />
            <path d="M96 24c4-4 8-4 12 0M100 18c6-6 12-6 18 0" opacity=".6" />
          </>
        )}
        {kind === "receipt" && (
          <>
            <path d="M36 12h44v66l-7-5-7 5-7-5-7 5-7-5-9 5Z" />
            <path d="M46 28h24M46 38h24M46 48h14" />
            <path d="M62 60h10" />
            <path d="M88 40l8 8 14-18" />
          </>
        )}
        {kind === "chat" && (
          <>
            <path d="M16 20h52a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H38l-12 10v-10h-10a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8Z" />
            <path d="M84 36h12a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-4v9l-10-9H70a8 8 0 0 1-8-6" />
            <circle cx="28" cy="37" r="1.5" />
            <circle cx="42" cy="37" r="1.5" />
            <circle cx="56" cy="37" r="1.5" />
          </>
        )}
        {kind === "jar" && (
          <>
            <path d="M42 16h36v10H42Z" />
            <path d="M44 26c-10 4-12 12-12 20v22a10 10 0 0 0 10 10h36a10 10 0 0 0 10-10V46c0-8-2-16-12-20" />
            <path d="M40 46h40v20H40Z" />
            <path d="M50 56c4-5 8 5 12 0s8 5 10 0" />
          </>
        )}
        {kind === "film" && (
          <>
            <rect x="20" y="24" width="64" height="46" rx="6" />
            <path d="M84 38l20-10v38l-20-10" />
            <path d="M20 36h64M32 24v12M48 24v12M64 24v12" />
            <circle cx="52" cy="54" r="7" />
          </>
        )}
      </g>
    </svg>
  );
}

/** A wobbly underline to tuck under a highlighted word. */
export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden {...props}>
      <path
        d="M2 9c18-6 30 4 48-1s30-6 48 0 30 5 48-1 30-5 52 1"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A steaming cup: the site's little mascot. */
export function Mug({
  className,
  steam = true,
}: {
  className?: string;
  steam?: boolean;
}) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      {steam && (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-ink-soft"
        >
          <path
            d="M17 13c-2-3 2-4 0-7"
            className="animate-steam"
            style={{ animationDelay: "0s" }}
          />
          <path
            d="M24 13c-2-3 2-4 0-7"
            className="animate-steam"
            style={{ animationDelay: ".8s" }}
          />
          <path
            d="M31 13c-2-3 2-4 0-7"
            className="animate-steam"
            style={{ animationDelay: "1.6s" }}
          />
        </g>
      )}
      <path
        d="M10 18h28v12a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10Z"
        className="fill-clay"
      />
      <path
        d="M38 21h2a5 5 0 0 1 0 10h-3"
        fill="none"
        stroke="rgb(var(--clay))"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14 23h20"
        stroke="rgb(var(--paper))"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".5"
      />
    </svg>
  );
}

/** A small leafy sprig used as a decorative accent. */
export function Sprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <path
        d="M32 60C32 40 30 22 22 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <g fill="currentColor" opacity=".85">
        <path d="M30 44c-10-1-16-7-17-14 9 0 15 5 17 14Z" />
        <path d="M31 34c8-3 12-10 11-17-8 3-12 9-11 17Z" />
        <path d="M27 22c-8-2-12-8-12-14 7 1 11 6 12 14Z" />
      </g>
    </svg>
  );
}
