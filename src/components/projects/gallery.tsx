import { useState } from "react";
import Image from "next/image";

import { AnimatePresence, motion, wrap } from "framer-motion";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { EASE_OUT_EXPO } from "@/animation/motion";
import { classNames } from "@/utility/classNames";

const SWIPE = 8000;

/** Swipeable screenshot gallery with a clip-wipe between slides. */
export default function Gallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [[page, direction], setPage] = useState([0, 0]);
  const index = wrap(0, images.length, page);
  const multiple = images.length > 1;

  const paginate = (dir: number) => setPage([page + dir, dir]);

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] bg-muted">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          className="absolute inset-0"
          initial={{
            clipPath:
              direction > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)",
            scale: 1.1,
          }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          exit={{ opacity: 0.4, zIndex: 0 }}
          style={{ zIndex: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          drag={multiple ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          onDragEnd={(_, { offset, velocity }) => {
            const power = Math.abs(offset.x) * velocity.x;
            if (power < -SWIPE) paginate(1);
            else if (power > SWIPE) paginate(-1);
          }}
        >
          <Image
            src={images[index]}
            alt={`${name} screenshot ${index + 1} of ${images.length}`}
            fill
            draggable={false}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-left-top"
          />
        </motion.div>
      </AnimatePresence>

      {multiple && (
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-full bg-background/[0.85] px-3 py-2 backdrop-blur">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                onClick={() => setPage([i, i > index ? 1 : -1])}
                className={classNames(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === index ? "w-6 bg-accent" : "w-1.5 bg-foreground/30",
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() => paginate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background/[0.85] backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => paginate(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background/[0.85] backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
