import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import { classNames } from "@/utility/classNames";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface FitTextProps {
  children: ReactNode;
  className?: string;
  /** Largest font size in px, so huge screens don't get absurd type. */
  max?: number;
  /** Smallest font size in px. */
  min?: number;
}

/**
 * Scales its content's font-size so the widest line exactly fills the
 * available width. Everything inside should be sized in `em` so it scales
 * along with the text.
 */
export default function FitText({
  children,
  className,
  max = 360,
  min = 32,
}: FitTextProps) {
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useIsoLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;

    const fit = () => {
      const current = parseFloat(getComputedStyle(i).fontSize);
      const available = o.clientWidth;
      const used = i.scrollWidth;
      if (!available || !used) return;
      const next = Math.max(min, Math.min(max, (current * available) / used));
      // Avoid feedback loops from sub-pixel rounding
      if (Math.abs(next - current) > 0.5) setSize(next);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    // Re-measure once the web font has loaded (fallback fonts have other widths)
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [max, min]);

  return (
    <span ref={outer} className={classNames("block w-full", className)}>
      <span
        ref={inner}
        className="inline-block whitespace-nowrap"
        style={size ? { fontSize: size } : undefined}
      >
        {children}
      </span>
    </span>
  );
}
