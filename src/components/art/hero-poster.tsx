import { motion, useScroll, useTransform } from "framer-motion";

import { ART, DISPLAY_FONT } from "@/components/art/palette";
import { Flake, Star, pinePath } from "@/components/art/shapes";

/* ---- Arched name, laid out letter by letter along a circle ---- */
const NAME = "HARI PRASAD";
const WIDTHS: Record<string, number> = { I: 0.2, " ": 0.22 };
const FS = 128;
const TRACK = 0.05;
const ARC = { cx: 400, cy: 442, r: 268 };

const LETTERS = (() => {
  const w = (c: string) => (WIDTHS[c] ?? 0.41) * FS;
  const total =
    NAME.split("").reduce((sum, c) => sum + w(c), 0) +
    TRACK * FS * (NAME.length - 1);
  let acc = -total / ARC.r / 2;
  return NAME.split("").map((c) => {
    const a = acc + w(c) / ARC.r / 2;
    acc += (w(c) + TRACK * FS) / ARC.r;
    return {
      c,
      x: Math.round((ARC.cx + ARC.r * Math.sin(a)) * 10) / 10,
      y: Math.round((ARC.cy - ARC.r * Math.cos(a)) * 10) / 10,
      deg: Math.round(((a * 180) / Math.PI) * 10) / 10,
    };
  });
})();

const ease = [0.22, 1, 0.36, 1] as const;

const ARCH =
  "M70 770 Q40 770 40 740 L40 400 A360 360 0 0 1 760 400 L760 740 Q760 770 730 770 Z";
const ARCH_INNER =
  "M84 754 Q56 754 56 726 L56 400 A344 344 0 0 1 744 400 L744 726 Q744 754 716 754 Z";

function Tree({
  cx,
  delay,
  swayDelay,
}: {
  cx: number;
  delay: number;
  swayDelay: number;
}) {
  const base = 630;
  const h = 270;
  const w = 170;
  const tiers = 4;
  const top = base - h;
  const body = h * 0.86;
  return (
    <motion.g
      initial={{ scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay }}
      style={{ originX: 0.5, originY: 1 }}
    >
      <g
        className="svg-base animate-sway"
        style={{ animationDelay: `${swayDelay}s` }}
      >
        <rect
          x={cx - 11}
          y={base - 75}
          width="22"
          height="75"
          fill={ART.trunk}
          stroke={ART.ink}
          strokeWidth="5"
        />
        <g className="grunge">
          <path
            d={pinePath(cx, base - h * 0.12, h * 0.88, w, tiers)}
            fill={ART.pine}
            stroke={ART.ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
        {/* brushy highlights on each tier */}
        <g
          stroke={ART.cream}
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".75"
        >
          {Array.from({ length: tiers }, (_, i) => {
            const yb = top + body * 0.88 * ((i + 1) / tiers);
            const wb = (w / 2) * (0.3 + (0.7 * (i + 1)) / tiers);
            return (
              <path
                key={i}
                d={`M${cx - wb * 0.62} ${yb - 10} L${cx - wb * 0.32} ${
                  yb - 24
                }`}
              />
            );
          })}
        </g>
      </g>
      {/* grass tuft */}
      <path
        d={`M${cx - 78} 632 L${cx - 66} 616 L${cx - 56} 628 L${cx - 40} 610 L${
          cx - 30
        } 628 L${cx - 14} 614 L${cx} 630 L${cx + 14} 612 L${cx + 28} 628 L${
          cx + 44
        } 614 L${cx + 54} 628 L${cx + 68} 616 L${cx + 80} 632 Z`}
        fill={ART.orange}
        stroke={ART.ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </motion.g>
  );
}

export default function HeroPoster() {
  const { scrollY } = useScroll();
  const skyY = useTransform(scrollY, [0, 700], [0, 50]);
  const mugY = useTransform(scrollY, [0, 700], [0, -18]);

  return (
    <svg
      viewBox="0 0 800 800"
      role="img"
      aria-label="Illustrated poster: the name Hari Prasad arched over a night sky with a crescent moon, stars, two pine trees and a steaming orange mug marked with code braces. Below it reads Node.js Developer."
      className="h-auto w-full drop-shadow-[8px_8px_0_rgba(42,37,34,0.9)] dark:drop-shadow-[8px_8px_0_rgba(0,0,0,0.6)]"
    >
      <defs>
        <mask id="moon-cut">
          <rect x="0" y="0" width="800" height="800" fill="white" />
          <circle cx="421" cy="236" r="38" fill="black" />
        </mask>
        <clipPath id="arch-clip">
          <path d={ARCH} />
        </clipPath>
      </defs>

      {/* Paper */}
      <motion.g
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease }}
        style={{ originX: 0.5, originY: 0.5 }}
      >
        <path d={ARCH} fill={ART.paper} stroke={ART.ink} strokeWidth="6" />
        <path
          d={ARCH_INNER}
          fill="none"
          stroke={ART.mustardDeep}
          strokeWidth="3"
          strokeDasharray="1 11"
          strokeLinecap="round"
        />
      </motion.g>

      <g clipPath="url(#arch-clip)">
        {/* Sky: moon, stars, flakes drift a little on scroll */}
        <motion.g style={{ y: skyY }}>
          <motion.g
            initial={{ opacity: 0, rotate: -40, y: 30 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
            style={{ originX: 0.5, originY: 0.5 }}
          >
            <g className="svg-center animate-float-slow">
              <circle
                cx="400"
                cy="252"
                r="44"
                fill={ART.mustard}
                mask="url(#moon-cut)"
                className="grunge"
              />
            </g>
          </motion.g>

          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Star x={290} y={280} r={13} twinkle delay={0} />
            <Star x={515} y={285} r={15} twinkle delay={1.1} />
            <Star x={330} y={340} r={8} fill={ART.orange} twinkle delay={0.6} />
            <Star x={470} y={212} r={8} fill={ART.orange} twinkle delay={1.8} />
            <Star
              x={560}
              y={362}
              r={10}
              fill={ART.mustardPale}
              twinkle
              delay={2.3}
            />
            <Star
              x={240}
              y={378}
              r={10}
              fill={ART.mustardPale}
              twinkle
              delay={1.5}
            />
            <Star x={458} y={332} r={6} twinkle delay={2.8} />
            <circle cx="350" cy="282" r="3.5" fill={ART.orange} />
            <circle cx="450" cy="268" r="3.5" fill={ART.ink} />
            <circle cx="262" cy="330" r="3" fill={ART.ink} />
            <circle cx="540" cy="244" r="3.5" fill={ART.orange} />
            <Flake x={215} y={296} s={15} twinkle delay={0.4} />
            <Flake x={585} y={296} s={15} twinkle delay={2} />
            <Flake x={298} y={592} s={12} color={ART.mustardPale} />
            <Flake x={516} y={598} s={11} color={ART.mustardPale} />
          </motion.g>
        </motion.g>

        {/* Trees */}
        <Tree cx={190} delay={0.35} swayDelay={0} />
        <Tree cx={610} delay={0.45} swayDelay={1.3} />

        {/* Mug + steam */}
        <motion.g style={{ y: mugY }}>
          <motion.g
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 13,
              delay: 0.6,
            }}
          >
            <g className="animate-bob">
              <g
                fill="none"
                stroke={ART.mustard}
                strokeWidth="8"
                strokeLinecap="round"
              >
                <path
                  d="M372 440 C352 410 392 395 372 365 S388 332 374 316"
                  className="svg-center animate-steam"
                  style={{ animationDelay: "1.2s" }}
                />
                <path
                  d="M400 432 C380 400 420 386 400 354 S414 324 402 310"
                  className="svg-center animate-steam"
                  style={{ animationDelay: "2.1s" }}
                />
                <path
                  d="M428 440 C408 410 448 395 428 365 S444 332 430 316"
                  className="svg-center animate-steam"
                  style={{ animationDelay: "2.8s" }}
                />
              </g>
              <ellipse
                cx="400"
                cy="631"
                rx="100"
                ry="8"
                fill={ART.ink}
                opacity=".18"
              />
              <g strokeLinejoin="round" strokeLinecap="round">
                <path
                  d="M480 485 C548 478 556 560 470 568"
                  fill="none"
                  stroke={ART.ink}
                  strokeWidth="30"
                />
                <path
                  d="M480 485 C548 478 556 560 470 568"
                  fill="none"
                  stroke={ART.orange}
                  strokeWidth="17"
                />
                <g className="grunge">
                  <path
                    d="M315 462 L327 590 Q331 622 362 622 L438 622 Q469 622 473 590 L485 462 Z"
                    fill={ART.orange}
                    stroke={ART.ink}
                    strokeWidth="6"
                  />
                </g>
                <ellipse
                  cx="400"
                  cy="462"
                  rx="86"
                  ry="17"
                  fill={ART.orange}
                  stroke={ART.ink}
                  strokeWidth="6"
                />
                <ellipse cx="400" cy="464" rx="72" ry="11" fill={ART.cocoa} />
                <path
                  d="M378 464 q12 -7 25 -1 q-11 6 -21 2"
                  fill="none"
                  stroke={ART.paper}
                  strokeWidth="3.5"
                />
                <path
                  d="M334 482 L344 586"
                  stroke={ART.cream}
                  strokeWidth="8"
                  opacity=".8"
                />
                <circle cx="347" cy="603" r="4" fill={ART.cream} opacity=".8" />
                <text
                  x="404"
                  y="572"
                  textAnchor="middle"
                  fontFamily={DISPLAY_FONT}
                  fontSize="74"
                  fill={ART.cream}
                  letterSpacing="4"
                >
                  {"{ }"}
                </text>
              </g>
            </g>
          </motion.g>
        </motion.g>
      </g>

      {/* Arched name */}
      <g className="grunge">
        {LETTERS.map((l, i) =>
          l.c === " " ? null : (
            <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.deg})`}>
              <motion.text
                textAnchor="middle"
                fontFamily={DISPLAY_FONT}
                fontSize={FS}
                fill={ART.ink}
                initial={{ opacity: 0, y: -60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 16,
                  delay: 0.15 + i * 0.055,
                }}
              >
                {l.c}
              </motion.text>
            </g>
          ),
        )}
      </g>

      {/* Bottom label with flourishes */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 1.1 }}
      >
        <text
          x="400"
          y="726"
          textAnchor="middle"
          fontFamily={DISPLAY_FONT}
          fontSize="60"
          fill={ART.pine}
          letterSpacing="3"
          className="grunge"
        >
          NODE.JS DEVELOPER
        </text>
        <g
          stroke={ART.mustardDeep}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M160 688 l30 6 M156 702 l34 0 M160 716 l30 -6" />
          <path d="M640 688 l-30 6 M644 702 l-34 0 M640 716 l-30 -6" />
        </g>
        <g fill={ART.orange}>
          <circle cx="132" cy="702" r="5" />
          <circle cx="114" cy="702" r="3.5" />
          <circle cx="668" cy="702" r="5" />
          <circle cx="686" cy="702" r="3.5" />
        </g>
      </motion.g>
    </svg>
  );
}
