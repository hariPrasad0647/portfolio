import { ART, DISPLAY_FONT } from "@/components/art/palette";
import { MiniMugArt } from "@/components/art/mini-mug";

/** A round sticker whose lettering slowly turns. */
export default function RotatingBadge({
  id,
  text,
  className,
  fill = ART.mustard,
}: {
  id: string;
  text: string;
  className?: string;
  fill?: string;
}) {
  const r = 70;
  return (
    <div className={className} aria-hidden>
      <svg viewBox="0 0 200 200" className="h-auto w-full">
        <defs>
          <path
            id={id}
            d={`M100,100 m-${r},0 a${r},${r} 0 1,1 ${
              r * 2
            },0 a${r},${r} 0 1,1 -${r * 2},0`}
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="95"
          fill={fill}
          stroke={ART.ink}
          strokeWidth="5"
        />
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke={ART.ink}
          strokeWidth="2"
          strokeDasharray="1 7"
          strokeLinecap="round"
        />
        <g
          className="animate-spin-slow"
          style={{ transformOrigin: "100px 100px" }}
        >
          <text
            fontFamily={DISPLAY_FONT}
            fontSize="25"
            fill={ART.ink}
            letterSpacing="2"
          >
            <textPath
              href={`#${id}`}
              textLength={2 * Math.PI * r - 6}
              lengthAdjust="spacing"
            >
              {text}
            </textPath>
          </text>
        </g>
        <circle
          cx="100"
          cy="100"
          r="50"
          fill={ART.cream}
          stroke={ART.ink}
          strokeWidth="4"
        />
        <g transform="translate(68 66)">
          <MiniMugArt />
        </g>
      </svg>
    </div>
  );
}
