import { type SVGProps } from "react";

import { ART, DISPLAY_FONT } from "@/components/art/palette";
import { type Doodle, type ServiceIcon } from "@/data/content";

const line = {
  stroke: ART.ink,
  strokeWidth: 3.5,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

/** Project illustrations in the same four-ink poster style. */
export function ProjectIcon({
  kind,
  ...props
}: { kind: Doodle } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden {...props}>
      <g {...line}>
        {kind === "coin" && (
          <>
            {[70, 61, 52].map((t) => (
              <g key={t}>
                <path
                  d={`M18 ${t} v8 a28 9 0 0 0 56 0 v-8`}
                  fill={ART.mustardDeep}
                />
                <ellipse cx="46" cy={t} rx="28" ry="9" fill={ART.mustard} />
              </g>
            ))}
            <circle cx="84" cy="42" r="25" fill={ART.mustard} />
            <circle cx="84" cy="42" r="17" fill="none" strokeWidth="2.5" />
            <text
              x="84"
              y="52"
              textAnchor="middle"
              fontFamily={DISPLAY_FONT}
              fontSize="28"
              fill={ART.ink}
              stroke="none"
            >
              ₹
            </text>
            <path d="M104 14 l3 -7 M110 22 l7 -3" stroke={ART.orange} />
          </>
        )}
        {kind === "car" && (
          <>
            <path d="M2 42 h12 M0 52 h9" />
            <path
              d="M12 66 V55 Q12 48 19 47 L32 45 L44 31 Q47 28 51 28 H76 Q80 28 83 31 L95 45 H102 Q110 45 110 53 V66 Z"
              fill={ART.orange}
            />
            <path d="M48 34 H62 V45 H38 Z" fill={ART.cream} />
            <path d="M66 34 H78 L88 45 H66 Z" fill={ART.cream} />
            <circle cx="34" cy="66" r="11" fill={ART.ink} />
            <circle cx="34" cy="66" r="4.5" fill={ART.cream} stroke="none" />
            <circle cx="88" cy="66" r="11" fill={ART.ink} />
            <circle cx="88" cy="66" r="4.5" fill={ART.cream} stroke="none" />
            <circle cx="105" cy="53" r="3" fill={ART.mustard} strokeWidth="2" />
            <path d="M8 84 H114" strokeDasharray="2 9" />
          </>
        )}
        {kind === "receipt" && (
          <>
            <path
              d="M30 10 H82 V86 L75 81 L68 86 L61 81 L54 86 L47 81 L40 86 L33 81 L30 84 Z"
              fill={ART.cream}
            />
            <path d="M40 26 H72 M40 36 H72 M40 46 H62" />
            <path d="M40 62 H56 M64 62 H72" stroke={ART.orange} />
            <g transform="rotate(-15 90 64)">
              <circle
                cx="90"
                cy="64"
                r="17"
                fill="none"
                stroke={ART.orangeDeep}
                strokeWidth="3"
              />
              <text
                x="90"
                y="69"
                textAnchor="middle"
                fontFamily={DISPLAY_FONT}
                fontSize="15"
                fill={ART.orangeDeep}
                stroke="none"
              >
                PAID
              </text>
            </g>
            <path
              d="M10 40 l6 6 l13 -15"
              stroke={ART.pine}
              strokeWidth="4.5"
              fill="none"
            />
          </>
        )}
        {kind === "chat" && (
          <>
            <path
              d="M20 16 H70 Q78 16 78 24 V46 Q78 54 70 54 H38 L26 66 V54 H20 Q12 54 12 46 V24 Q12 16 20 16 Z"
              fill={ART.orange}
            />
            <g fill={ART.cream} stroke="none">
              <circle cx="32" cy="35" r="3.8" />
              <circle cx="45" cy="35" r="3.8" />
              <circle cx="58" cy="35" r="3.8" />
            </g>
            <path
              d="M56 44 H100 Q108 44 108 52 V70 Q108 78 100 78 H98 V88 L88 78 H56 Q48 78 48 70 V52 Q48 44 56 44 Z"
              fill={ART.pine}
            />
            <path
              d="M78 70 C69 64 69 56 73.5 55 C76 54.5 78 56 78 58.5 C78 56 80 54.5 82.5 55 C87 56 87 64 78 70 Z"
              fill={ART.cream}
              stroke="none"
            />
          </>
        )}
        {kind === "jar" && (
          <>
            <path
              d="M42 22 H78 Q92 28 92 44 V78 Q92 90 80 90 H40 Q28 90 28 78 V44 Q28 28 42 22 Z"
              fill={ART.cream}
            />
            <path
              d="M31 52 H89 V78 Q89 87 80 87 H40 Q31 87 31 78 Z"
              fill={ART.orange}
              stroke="none"
            />
            <g stroke="none">
              <circle cx="44" cy="70" r="4.5" fill={ART.orangeDeep} />
              <circle cx="60" cy="78" r="5" fill={ART.mustard} />
              <circle cx="76" cy="68" r="4.5" fill={ART.orangeDeep} />
            </g>
            <path
              d="M42 22 H78 Q92 28 92 44 V78 Q92 90 80 90 H40 Q28 90 28 78 V44 Q28 28 42 22 Z"
              fill="none"
            />
            <rect x="38" y="9" width="44" height="13" rx="3" fill={ART.pine} />
            <path d="M47 9 v13 M56 9 v13 M65 9 v13 M74 9 v13" strokeWidth="2" />
            <rect
              x="38"
              y="36"
              width="44"
              height="19"
              rx="3"
              fill={ART.mustard}
            />
            <text
              x="60"
              y="50.5"
              textAnchor="middle"
              fontFamily={DISPLAY_FONT}
              fontSize="14"
              fill={ART.ink}
              stroke="none"
              letterSpacing="1"
            >
              PICKLE
            </text>
          </>
        )}
        {kind === "film" && (
          <>
            <rect
              x="22"
              y="40"
              width="76"
              height="48"
              rx="4"
              fill={ART.orange}
            />
            <rect x="22" y="40" width="76" height="12" fill={ART.ink} />
            <g fill={ART.cream} stroke="none">
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M${30 + i * 18} 40 h8 l-6 12 h-8 Z`} />
              ))}
            </g>
            <g transform="rotate(-14 22 38)">
              <rect
                x="22"
                y="25"
                width="76"
                height="13"
                rx="2"
                fill={ART.ink}
              />
              <g fill={ART.cream} stroke="none">
                {[0, 1, 2, 3].map((i) => (
                  <path key={i} d={`M${30 + i * 18} 25 h8 l-6 13 h-8 Z`} />
                ))}
              </g>
            </g>
            <path d="M32 64 H88" stroke={ART.cream} strokeWidth="2.5" />
            <text
              x="60"
              y="82"
              textAnchor="middle"
              fontFamily={DISPLAY_FONT}
              fontSize="16"
              fill={ART.cream}
              stroke="none"
              letterSpacing="2"
            >
              TAKE 1
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

/** Small service icons (48×48). */
export function ServiceGlyph({
  kind,
  ...props
}: { kind: ServiceIcon } & SVGProps<SVGSVGElement>) {
  const l = { ...line, strokeWidth: 2.6 };
  return (
    <svg viewBox="0 0 48 48" aria-hidden {...props}>
      <g {...l}>
        {kind === "rocket" && (
          <>
            <path d="M19 32 Q24 46 29 32 Z" fill={ART.mustard} />
            <path
              d="M16 26 L9 35 L16 34 Z M32 26 L39 35 L32 34 Z"
              fill={ART.orange}
            />
            <path
              d="M24 5 C33 12 35 22 32 33 H16 C13 22 15 12 24 5 Z"
              fill={ART.cream}
            />
            <circle cx="24" cy="19" r="4.5" fill={ART.pine} />
          </>
        )}
        {kind === "api" && (
          <>
            <rect x="5" y="9" width="38" height="30" rx="5" fill={ART.cream} />
            <path
              d="M18 18 l-6 6 l6 6 M30 18 l6 6 l-6 6"
              stroke={ART.orange}
              strokeWidth="3.2"
              fill="none"
            />
            <path d="M26.5 16 l-5 16" stroke={ART.pine} strokeWidth="3.2" />
          </>
        )}
        {kind === "card" && (
          <>
            <rect
              x="4"
              y="11"
              width="38"
              height="26"
              rx="4"
              fill={ART.mustard}
            />
            <rect
              x="4"
              y="17"
              width="38"
              height="5"
              fill={ART.ink}
              strokeWidth="0"
            />
            <rect
              x="9"
              y="27"
              width="9"
              height="6"
              rx="1.5"
              fill={ART.cream}
              strokeWidth="2"
            />
            <circle cx="38" cy="36" r="7.5" fill={ART.orange} />
          </>
        )}
        {kind === "bolt" && (
          <path d="M27 4 L10 27 H22 L19 44 L38 19 H26 Z" fill={ART.mustard} />
        )}
        {kind === "dash" && (
          <>
            <rect x="5" y="7" width="38" height="30" rx="4" fill={ART.cream} />
            <path d="M5 14 H43" />
            <rect
              x="11"
              y="25"
              width="5.5"
              height="7"
              fill={ART.orange}
              strokeWidth="2"
            />
            <rect
              x="20"
              y="20"
              width="5.5"
              height="12"
              fill={ART.pine}
              strokeWidth="2"
            />
            <rect
              x="29"
              y="23"
              width="5.5"
              height="9"
              fill={ART.mustard}
              strokeWidth="2"
            />
            <path d="M18 43 h12 M24 37 v6" />
          </>
        )}
        {kind === "wrench" && (
          <path
            d="M31 6 a10 10 0 0 0 -9.5 13.5 L7 34 a4.5 4.5 0 0 0 6.5 6.5 L28 26 a10 10 0 0 0 13.5 -9.5 l-6 6 l-6 -1.5 l-1.5 -6 Z"
            fill={ART.pine}
          />
        )}
      </g>
    </svg>
  );
}
