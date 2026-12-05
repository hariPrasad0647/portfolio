import { type SVGProps } from "react";

import { ART } from "@/components/art/palette";

/** The mug drawn on a 64×64 grid, for embedding inside other SVGs. */
export function MiniMugArt({ steam = true }: { steam?: boolean }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {steam && (
        <g fill="none" stroke={ART.mustard} strokeWidth="3.4">
          <path d="M25 15c-3-4 3-6 0-10" className="svg-center animate-steam" />
          <path
            d="M35 15c-3-4 3-6 0-10"
            className="svg-center animate-steam"
            style={{ animationDelay: "1.2s" }}
          />
        </g>
      )}
      <path
        d="M44 28c11 0 11 15 0 15"
        fill="none"
        stroke={ART.ink}
        strokeWidth="8"
      />
      <path
        d="M44 28c11 0 11 15 0 15"
        fill="none"
        stroke={ART.orange}
        strokeWidth="3.2"
      />
      <path
        d="M13 21h34l-3 25a7 7 0 0 1-7 6H23a7 7 0 0 1-7-6Z"
        fill={ART.orange}
        stroke={ART.ink}
        strokeWidth="3.4"
      />
      <ellipse
        cx="30"
        cy="21"
        rx="17"
        ry="4"
        fill={ART.cocoa}
        stroke={ART.ink}
        strokeWidth="3.4"
      />
      <path
        d="M19.5 27.5 21 44"
        stroke={ART.cream}
        strokeWidth="2.6"
        opacity=".85"
      />
    </g>
  );
}

export default function MiniMug({
  steam = true,
  ...props
}: { steam?: boolean } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <MiniMugArt steam={steam} />
    </svg>
  );
}
