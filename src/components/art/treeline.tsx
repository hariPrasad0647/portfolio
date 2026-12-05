import { pinePath } from "@/components/art/shapes";

// Fixed heights so the skyline is the same on every render.
const H = [
  78, 104, 66, 92, 118, 72, 98, 84, 112, 70, 96, 122, 80, 100, 68, 90, 116, 76,
  102, 86, 110, 74, 94, 120, 82, 98, 70, 108, 88, 114,
];
const STEP = 50;
const TILE = H.length * STEP; // 1500px wide, repeated across the screen
const BASE = 124;
const SCALE = 2; // trees are drawn at 2× size

const TREES = H.flatMap((h, i) => {
  const cx = i * STEP + (i % 3) * 9 + 20;
  // Draw edge trees again one tile over so the repeat has no visible seam.
  return [cx - TILE, cx, cx + TILE].map((x) => ({ x, h }));
});

/**
 * A row of pine silhouettes that sits on top of the footer. Trees keep a
 * fixed size and the row repeats, so nothing is stretched or cropped on
 * wide screens.
 */
export default function Treeline({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} width="100%" height={130 * SCALE}>
      <defs>
        <pattern
          id="treeline-tile"
          x="0"
          y="0"
          width={TILE}
          height="130"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${SCALE})`}
        >
          <g fill="currentColor">
            {TREES.map(({ x, h }, i) => (
              <g key={i}>
                <path d={pinePath(x, BASE, h, h * 0.62, 3)} />
                <rect x={x - 4} y={104} width={8} height={26} />
              </g>
            ))}
            <rect x="0" y="104" width={TILE} height="26" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={130 * SCALE} fill="url(#treeline-tile)" />
    </svg>
  );
}
