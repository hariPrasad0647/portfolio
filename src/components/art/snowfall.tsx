import { useEffect, useState, type CSSProperties } from "react";

import { flakePath } from "@/components/art/shapes";

type F = {
  left: number;
  size: number;
  dur: number;
  delay: number;
  drift: number;
  op: number;
};

function makeFlakes(count: number): F[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: 7 + Math.random() * 11,
    dur: 11 + Math.random() * 13,
    delay: -Math.random() * 24,
    drift: (Math.random() - 0.5) * 120,
    op: 0.35 + Math.random() * 0.5,
  }));
}

/**
 * Slow, sparse snow over the whole page. It is a fixed layer, so it keeps
 * falling as you scroll all the way down. Client-only so server and client
 * markup match.
 */
export default function Snowfall({ count = 36 }: { count?: number }) {
  const [flakes, setFlakes] = useState<F[]>([]);
  useEffect(() => setFlakes(makeFlakes(count)), [count]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.op,
              animationDuration: `${f.dur}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as CSSProperties
          }
        >
          <svg viewBox="-11 -11 22 22" className="h-full w-full">
            <path
              d={flakePath(0, 0, 9)}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
