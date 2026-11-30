import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const HEADLINES: [string, string][] = [
  ["The delivery team behind", "enterprise AI and operations."],
  ["The data team turning robot video", "and sensor recordings into training data."],
  ["The delivery team that helps you", "build and run global operations."],
  ["We label the moves", "robots learn from."],
  ["Human judgement in the", "data your AI learns from."],
];

const INTERVAL = 5000;
const STAGGER = 0.022;
const SPRING = { type: "spring", damping: 30, stiffness: 300 } as const;

/*
 * Letter cubes, after Magic UI's Text3DFlip (credit @AayushBharti): each letter is a cube that pivots
 * around its centre. The front face shows the letter; the top face shows it again in orange.
 * Headlines roll in and out on the X axis, staggered from the centre of each line; hovering flips
 * every cube to its orange face and back.
 */
const CUBE = (deg: number) => `translateZ(-0.5lh) rotateX(${deg}deg)`;

function CubeLine({ text, total, start, faceClass }: { text: string; total: number; start: number; faceClass?: string }) {
  const center = total / 2;
  let n = start;
  return (
    <span className="block">
      {text
        .split(" ")
        .map((word, w) => (
          <span key={w} className="inline-flex whitespace-nowrap">
            {[...word].map((ch, c) => {
              const i = n++;
              const delay = Math.abs(center - i) * STAGGER;
              return (
                <motion.span
                  key={c}
                  className="hl-cube inline-block [transform-style:preserve-3d]"
                  variants={{
                    hidden: { transform: CUBE(-90), opacity: 0 },
                    show: { transform: CUBE(0), opacity: 1, transition: { ...SPRING, delay, opacity: { duration: 0.2, delay } } },
                    exit: { transform: CUBE(90), opacity: 0, transition: { duration: 0.35, delay: delay * 0.5, ease: [0.6, 0, 0.8, 0.2] } },
                  }}
                >
                  <span className={cn("relative block h-[1lh] [backface-visibility:hidden]", faceClass)} style={{ transform: "translateZ(0.5lh)" }}>
                    {ch}
                  </span>
                  <span aria-hidden className="absolute left-0 top-0 block h-[1lh] text-brand [backface-visibility:hidden]" style={{ transform: "rotateX(-90deg) translateZ(0.5lh)" }}>
                    {ch}
                  </span>
                </motion.span>
              );
            })}
          </span>
        ))
        .flatMap((el, w) => (w ? [" ", el] : [el]))}
    </span>
  );
}

/**
 * Homepage headline that rotates through several two-line statements every few seconds.
 * All headlines are stacked invisibly in one grid cell so the block keeps the height of the tallest one.
 */
export function RotatingHeadline() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [i, setI] = useState(0);
  const [scope, animate] = useAnimate();
  const flipping = useRef(false);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible" && !flipping.current) setI((x) => (x + 1) % HEADLINES.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [reduced, inView]);

  // Hover: flip every cube to its orange face, staggered from the centre, then snap back (as in Text3DFlip).
  const onHover = useCallback(async () => {
    if (reduced || flipping.current || !scope.current) return;
    const cubes = (scope.current as HTMLElement).querySelectorAll<HTMLElement>(".hl-cube");
    if (!cubes.length) return;
    flipping.current = true;
    const center = cubes.length / 2;
    try {
      await animate(cubes, { transform: CUBE(90) }, { ...SPRING, delay: (k: number) => Math.abs(center - k) * STAGGER });
      await animate(cubes, { transform: CUBE(0) }, { duration: 0 });
    } finally {
      flipping.current = false;
    }
  }, [animate, reduced, scope]);

  const [one, two] = HEADLINES[i];
  const total = one.replace(/ /g, "").length + two.replace(/ /g, "").length;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <h1 id="hero-title" className="mt-8 text-[clamp(1.85rem,5.2vw,4.8rem)] font-medium leading-[1.04] tracking-[-0.045em]">
        <span className="sr-only">
          {HEADLINES[0][0]} {HEADLINES[0][1]}
        </span>
        <span aria-hidden className="grid [perspective:1000px]">
          {HEADLINES.map(([a, b]) => (
            <span key={a} className="invisible col-start-1 row-start-1 select-none">
              {[a, b].map((line) => (
                <span key={line} className="block">
                  {line
                    .split(" ")
                    .map((word, w) => (
                      <span key={w} className="inline-flex whitespace-nowrap">
                        {word}
                      </span>
                    ))
                    .flatMap((el, w) => (w ? [" ", el] : [el]))}
                </span>
              ))}
            </span>
          ))}
          <span ref={scope} onMouseEnter={onHover} className="col-start-1 row-start-1 [transform-style:preserve-3d]">
            <AnimatePresence mode="wait" initial={!reduced}>
              <motion.span key={i} className="block [transform-style:preserve-3d]" initial={reduced ? false : "hidden"} animate="show" exit={reduced ? undefined : "exit"}>
                <CubeLine text={one} total={total} start={0} faceClass="text-white" />
                <CubeLine text={two} total={total} start={one.replace(/ /g, "").length} faceClass="text-fade" />
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
      </h1>
    </div>
  );
}
