import { useEffect, useRef } from "react";

import { animate, useInView } from "framer-motion";

export default function CountUp({
  to,
  pad = 2,
  duration = 1.6,
}: {
  to: number;
  pad?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v)).padStart(pad, "0");
      },
    });
    return () => controls.stop();
  }, [inView, to, pad, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(to).padStart(pad, "0")}
    </span>
  );
}
