import { useEffect, useRef, useState } from "react";

import { classNames } from "@/utility/classNames";

type Variant = "default" | "link" | "label" | "text";

/**
 * Two-part cursor for mouse users:
 * - a dot that sits exactly on the pointer (no lag at all)
 * - a ring that trails it very slightly, grows over links, and turns
 *   into a labelled bubble over anything with `data-cursor="Label"`.
 * Positions are written straight to the DOM, so moving the mouse never
 * re-renders React.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const mouse = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf = 0;

    // Ring follows with a short, snappy lerp (≈ 2–3 frames behind)
    const loop = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.35;
      ringPos.y += (mouse.y - ringPos.y) * 0.35;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const move = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest) return;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "");
        setVariant("label");
      } else if (target.closest("input, textarea, select")) {
        setVariant("text");
      } else if (
        target.closest(
          "a, button, [role='button'], [role='option'], [role='tab']",
        )
      ) {
        setVariant("link");
      } else {
        setVariant("default");
      }
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize =
    variant === "label"
      ? 88
      : variant === "link"
      ? 52
      : variant === "text"
      ? 0
      : 34;

  return (
    <div
      aria-hidden
      className={classNames(
        "pointer-events-none fixed inset-0 z-[10000] transition-opacity duration-200",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      {/* Ring */}
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className={classNames(
            "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out",
            variant === "label"
              ? "border-accent bg-accent text-accent-foreground"
              : variant === "link"
              ? "border-accent bg-accent/10"
              : "border-foreground/40",
          )}
          style={{
            width: ringSize,
            height: ringSize,
            scale: pressed ? "0.85" : "1",
          }}
        >
          {variant === "label" && (
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Dot — locked to the pointer */}
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div
          className={classNames(
            "-translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-[width,height,opacity] duration-150",
            variant === "label" || variant === "text"
              ? "h-0 w-0 opacity-0"
              : "h-1.5 w-1.5 opacity-100",
          )}
        />
      </div>
    </div>
  );
}
