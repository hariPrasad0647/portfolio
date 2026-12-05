import { type SVGProps } from "react";

import { ART } from "@/components/art/palette";

const r1 = (n: number) => Math.round(n * 10) / 10;

export function starPoints(cx: number, cy: number, R: number, r = R * 0.45) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const rad = i % 2 === 0 ? R : r;
    pts.push(`${r1(cx + rad * Math.cos(a))},${r1(cy + rad * Math.sin(a))}`);
  }
  return pts.join(" ");
}

export function flakePath(x: number, y: number, s: number) {
  let d = "";
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    d += `M${x} ${y}L${r1(x + s * Math.cos(a))} ${r1(y + s * Math.sin(a))}`;
    const bx = x + s * 0.6 * Math.cos(a);
    const by = y + s * 0.6 * Math.sin(a);
    for (const o of [-1, 1]) {
      const ta = a + (o * Math.PI) / 4;
      d += `M${r1(bx)} ${r1(by)}L${r1(bx + s * 0.32 * Math.cos(ta))} ${r1(
        by + s * 0.32 * Math.sin(ta),
      )}`;
    }
  }
  return d;
}

/** A layered pine tree silhouette. */
export function pinePath(
  cx: number,
  base: number,
  h: number,
  w: number,
  tiers = 4,
) {
  const top = base - h;
  const body = h * 0.86;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 1; i <= tiers; i++) {
    const yb = top + body * (i / tiers);
    const wb = (w / 2) * (0.3 + (0.7 * i) / tiers);
    left.push(`${r1(cx - wb)},${r1(yb)}`);
    right.unshift(`${r1(cx + wb)},${r1(yb)}`);
    if (i < tiers) {
      const yi = yb - body * 0.045;
      left.push(`${r1(cx - wb * 0.45)},${r1(yi)}`);
      right.unshift(`${r1(cx + wb * 0.45)},${r1(yi)}`);
    }
  }
  return `M${cx},${r1(top)} L${left.join(" L")} L${right.join(" L")} Z`;
}

export function Star({
  x,
  y,
  r = 10,
  fill = ART.mustard,
  twinkle = false,
  delay = 0,
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
  twinkle?: boolean;
  delay?: number;
}) {
  return (
    <polygon
      points={starPoints(x, y, r)}
      fill={fill}
      className={twinkle ? "svg-center animate-twinkle" : undefined}
      style={twinkle ? { animationDelay: `${delay}s` } : undefined}
    />
  );
}

export function Flake({
  x,
  y,
  s = 12,
  color = ART.mustard,
  width = 2.6,
  twinkle = false,
  delay = 0,
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
  width?: number;
  twinkle?: boolean;
  delay?: number;
}) {
  return (
    <path
      d={flakePath(x, y, s)}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
      className={twinkle ? "svg-center animate-twinkle" : undefined}
      style={twinkle ? { animationDelay: `${delay}s` } : undefined}
    />
  );
}

/** Small star glyph for bullets and separators (uses currentColor). */
export function StarGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden {...props}>
      <polygon points={starPoints(10, 10.5, 9.5)} fill="currentColor" />
    </svg>
  );
}
