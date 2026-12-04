import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { motion, useScroll, useTransform } from "framer-motion";

import { EASE_IN_OUT, EASE_OUT_EXPO, ENTER_DELAY } from "@/animation/motion";
import FitText from "@/components/ui/fit-text";
import SplitText from "@/components/ui/split-text";
import { useUI } from "@/context/ui-context";
import heroProfileImg from "@/public/images/heroProfile.png";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  transition: { duration: 1, delay, ease: EASE_OUT_EXPO },
});

export default function AboutHero() {
  const { ready } = useUI();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const shown = { opacity: ready ? 1 : 0, y: ready ? 0 : 24 };

  return (
    <section ref={ref} className="container-x pb-16 pt-32 sm:pt-40">
      <motion.span
        {...fade(ENTER_DELAY)}
        animate={shown}
        className="eyebrow block"
      >
        <span className="text-accent">(About)</span> — The person behind the
        code
      </motion.span>

      <h1 className="mt-6 font-display text-[10vw] font-extrabold uppercase leading-[0.85] tracking-[-0.045em]">
        <FitText max={220}>
          <SplitText text="Hi, I'm" play={ready} delay={ENTER_DELAY} />
          <br />
          <span className="text-accent">
            <SplitText text="Hari." play={ready} delay={ENTER_DELAY + 0.15} />
          </span>
        </FitText>
      </h1>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Portrait: poster-style cut-out on an accent panel, revealed by a clip wipe */}
        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{
            clipPath: ready ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          }}
          transition={{
            duration: 1.3,
            delay: ENTER_DELAY + 0.2,
            ease: EASE_IN_OUT,
          }}
          className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent lg:col-span-5"
          data-cursor="Hello!"
        >
          <span
            aria-hidden
            className="absolute -left-4 top-6 whitespace-nowrap font-display text-[7rem] font-extrabold uppercase leading-none tracking-tighter text-accent-foreground/10 sm:text-[9rem]"
          >
            Hari Prasad
          </span>
          <motion.div
            style={{ y: imgY }}
            className="absolute inset-x-0 bottom-0 top-[8%]"
          >
            <Image
              src={heroProfileImg}
              alt="Portrait of Hari Prasad"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain object-bottom grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </motion.div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full bg-background/[0.85] px-4 py-2.5 backdrop-blur-md">
            <span className="flex items-center gap-2 text-xs font-semibold">
              <Image
                src="https://flagcdn.com/in.svg"
                alt=""
                width={18}
                height={12}
                className="rounded-[2px]"
              />
              Hyderabad, India
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Since 2023
            </span>
          </div>
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="flex flex-col justify-end gap-8 lg:col-span-7"
        >
          <motion.p
            {...fade(ENTER_DELAY + 0.4)}
            animate={shown}
            className="font-display text-2xl font-semibold leading-snug tracking-tight sm:text-4xl"
          >
            I specialize in modern web applications with a strong focus on{" "}
            <span className="text-accent">secure payments</span>,{" "}
            <span className="text-accent">data-driven dashboards</span> and{" "}
            <span className="text-accent">role-based authentication</span>.
          </motion.p>
          <motion.div
            {...fade(ENTER_DELAY + 0.55)}
            animate={shown}
            className="grid gap-6 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2 sm:text-base"
          >
            <p>
              I care deeply about performance, maintainability and responsive
              design, and I mainly build using React, Next.js and JavaScript —
              with Node.js on the server.
            </p>
            <p>
              My path started in civil engineering and moved into software
              through structured, project-based learning. Explore my latest{" "}
              <Link
                href="/projects"
                scroll={false}
                className="text-foreground underline decoration-accent underline-offset-4"
              >
                projects
              </Link>{" "}
              to see what that looks like in practice.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
