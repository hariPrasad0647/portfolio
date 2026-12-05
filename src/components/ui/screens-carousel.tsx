import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

import { ArrowIcon, CloseIcon } from "@/components/ui/icons";

const AUTOPLAY_MS = 3200;
const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * A sliding row of portrait app screenshots for a project card. The active
 * screen is centred; it advances on its own while visible, pauses on hover
 * or focus, can be swiped, and opens full size on click.
 */
export default function ScreensCarousel({
  name,
  screens,
}: {
  name: string;
  screens: string[];
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const inView = useInView(viewport, { margin: "-15% 0px" });
  const reduceMotion = useReducedMotion();
  const count = screens.length;
  // Each screenshot's real width/height ratio, so none of them get cropped.
  const [ratios, setRatios] = useState<number[]>(() => screens.map(() => 0.5));
  const setRatio = (i: number, r: number) =>
    setRatios((prev) =>
      prev[i] === r ? prev : prev.map((v, j) => (j === i ? r : v)),
    );

  const go = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );

  // Centre the active slide inside the viewport.
  const measure = useCallback(() => {
    const vp = viewport.current;
    const el = slides.current[index];
    if (!vp || !el) return;
    setOffset(vp.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2));
  }, [index, ratios]); // eslint-disable-line react-hooks/exhaustive-deps

  useIsoLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    if (!inView || paused || reduceMotion || open !== null) return;
    const t = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [inView, paused, reduceMotion, open, index, go]);

  return (
    <>
      <div
        ref={viewport}
        className="absolute inset-x-0 bottom-10 top-12 overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${name} screenshots`}
      >
        <motion.div
          className="flex h-full items-center gap-2 px-4"
          animate={{ x: offset }}
          transition={{ type: "spring", stiffness: 170, damping: 26 }}
          drag="x"
          dragConstraints={{ left: offset, right: offset }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -40) go(index + 1);
            else if (info.offset.x > 40) go(index - 1);
          }}
        >
          {screens.map((src, i) => {
            const active = i === index;
            return (
              <button
                key={src}
                ref={(el) => {
                  slides.current[i] = el;
                }}
                type="button"
                onClick={() => (active ? setOpen(i) : go(i))}
                aria-label={
                  active
                    ? `Open ${name} screenshot ${i + 1} of ${count} full size`
                    : `Show ${name} screenshot ${i + 1} of ${count}`
                }
                aria-current={active ? "true" : undefined}
                style={{ aspectRatio: ratios[i] }}
                className={`relative h-full flex-none overflow-hidden rounded-[14px] border-[2.5px] border-[#2A2522] bg-white transition duration-500 ${
                  active
                    ? "scale-100 shadow-[4px_4px_0_0_#2A2522]"
                    : "scale-[0.72] opacity-50 hover:opacity-80"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 260px, 200px"
                  draggable={false}
                  onLoadingComplete={(img) =>
                    setRatio(i, img.naturalWidth / img.naturalHeight)
                  }
                  className="pointer-events-none select-none object-cover object-top"
                />
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous screenshot"
          className="grid h-6 w-6 place-items-center rounded-full border-2 border-[#2A2522] bg-[#FCF3E2] text-[#2A2522] transition hover:bg-[#F0D896]"
        >
          <ArrowIcon className="h-3.5 w-3.5 rotate-180" />
        </button>
        <div className="flex items-center gap-1.5">
          {screens.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to screenshot ${i + 1}`}
              className={`h-2 rounded-full border border-[#2A2522] transition-all duration-300 ${
                i === index ? "w-5 bg-[#2A2522]" : "w-2 bg-[#FCF3E2]"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next screenshot"
          className="grid h-6 w-6 place-items-center rounded-full border-2 border-[#2A2522] bg-[#FCF3E2] text-[#2A2522] transition hover:bg-[#F0D896]"
        >
          <ArrowIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      <Lightbox
        name={name}
        screens={screens}
        ratios={ratios}
        index={open}
        onClose={() => setOpen(null)}
        onChange={(i) => {
          setOpen(i);
          go(i);
        }}
      />
    </>
  );
}

function Lightbox({
  name,
  screens,
  ratios,
  index,
  onClose,
  onChange,
}: {
  name: string;
  screens: string[];
  ratios: number[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void; // eslint-disable-line no-unused-vars
}) {
  const count = screens.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, count, onClose, onChange]);

  if (!mounted) return null;

  // Rendered at <body> level: project cards use transforms, which would
  // otherwise trap a fixed overlay inside the card.
  return createPortal(
    <AnimatePresence>
      {index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} screenshot ${index + 1} of ${count}`}
          className="bg-[#13272A]/85 fixed inset-0 z-[70] flex items-center justify-center p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            key={screens[index]}
            className="relative h-[min(86vh,820px)] w-auto"
            style={{ aspectRatio: ratios[index] }}
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[22px] border-[3px] border-[#2A2522] bg-white shadow-[8px_8px_0_0_#2A2522]">
              <Image
                src={screens[index]}
                alt={`${name} screenshot ${index + 1} of ${count}`}
                fill
                sizes="420px"
                className="object-contain"
              />
            </div>
          </motion.div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-[#2A2522] bg-[#FCF3E2] text-[#2A2522] shadow-[3px_3px_0_0_#2A2522]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + count) % count);
            }}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-[2.5px] border-[#2A2522] bg-[#FCF3E2] text-[#2A2522] shadow-[3px_3px_0_0_#2A2522] sm:left-8"
          >
            <ArrowIcon className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % count);
            }}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-[2.5px] border-[#2A2522] bg-[#FCF3E2] text-[#2A2522] shadow-[3px_3px_0_0_#2A2522] sm:right-8"
          >
            <ArrowIcon className="h-5 w-5" />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#FCF3E2] px-3 pb-0.5 pt-1 font-display text-lg tracking-wide text-[#2A2522]">
            {index + 1} / {count}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
