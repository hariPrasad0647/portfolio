import { ReactNode, useRef } from "react";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

import { classNames } from "@/utility/classNames";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

export interface VelocityMarqueeProps {
  children: ReactNode;
  /** Percent of one copy per second; negative scrolls left. */
  baseVelocity?: number;
  className?: string;
}

/**
 * Infinite marquee that speeds up and flips direction with scroll velocity.
 */
export default function VelocityMarquee({
  children,
  baseVelocity = -3,
  className,
}: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      className={classNames(
        "flex overflow-hidden whitespace-nowrap",
        className,
      )}
    >
      <motion.div className="flex flex-nowrap whitespace-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            aria-hidden={i > 0}
            className="flex shrink-0 items-center"
          >
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
