import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const HEADLINES: [string, string][] = [
  ["The delivery team behind", "enterprise AI and operations."],
  ["The data team turning robot video", "and sensor recordings into training data."],
  ["The delivery team that helps you", "build and run global operations."],
  ["We label the moves", "robots learn from."],
  ["Human judgement in the", "data your AI learns from."],
];

const INTERVAL = 5000;
const EASE = [0.2, 0.8, 0.2, 1] as const;

/** A line whose letters roll up into place on a 3D axis, one after another; on exit they roll away upward. */
function RollLine({ text, offset, className, letterClass }: { text: string; offset: number; className?: string; letterClass?: string }) {
  let n = offset;
  return (
    <span className={cn("block", className)}>
      {text.split(" ").map((word, w, words) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {[...word].map((ch, c) => {
            const i = n++;
            return (
              <motion.span
                key={c}
                className={cn("inline-block origin-[50%_100%] pb-[0.08em] [backface-visibility:hidden]", letterClass)}
                variants={{
                  hidden: { opacity: 0, rotateX: -95, y: "0.35em" },
                  show: { opacity: 1, rotateX: 0, y: "0em", transition: { delay: i * 0.018, duration: 0.7, ease: EASE } },
                  exit: { opacity: 0, rotateX: 95, y: "-0.35em", transition: { delay: i * 0.008, duration: 0.4, ease: [0.6, 0, 0.8, 0.2] } },
                }}
              >
                {ch}
              </motion.span>
            );
          })}
          {w < words.length - 1 && " "}
        </span>
      ))}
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
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const tick = () => {
      if (document.visibilityState === "visible") setI((x) => (x + 1) % HEADLINES.length);
    };
    const id = window.setInterval(tick, INTERVAL);
    return () => window.clearInterval(id);
  }, [reduced, inView, run]);

  const [one, two] = HEADLINES[i];

  return (
    <div ref={ref} className="flex flex-col items-center">
      <h1 id="hero-title" className="mt-8 text-[clamp(1.85rem,5.2vw,4.8rem)] font-medium leading-[1.04] tracking-[-0.045em]">
        <span className="sr-only">
          {HEADLINES[0][0]} {HEADLINES[0][1]}
        </span>
        <span aria-hidden className="grid [perspective:900px]">
          {HEADLINES.map(([a, b]) => (
            <span key={a} className="invisible col-start-1 row-start-1 select-none">
              {[a, b].map((line) => (
                <span key={line} className="block">
                  {line
                    .split(" ")
                    .map((word, w) => (
                      <span key={w} className="inline-block whitespace-nowrap pb-[0.08em]">
                        {word}
                      </span>
                    ))
                    .flatMap((el, w) => (w ? [" ", el] : [el]))}
                </span>
              ))}
            </span>
          ))}
          <span className="col-start-1 row-start-1">
            <AnimatePresence mode="wait" initial={!reduced}>
              <motion.span key={i} className="block [transform-style:preserve-3d]" initial={reduced ? false : "hidden"} animate="show" exit={reduced ? undefined : "exit"}>
                <RollLine text={one} offset={0} className="text-white" />
                <RollLine text={two} offset={one.length} letterClass="text-fade" />
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
      </h1>
      {!reduced && (
        <div className="mt-5 flex items-center gap-1.5" role="group" aria-label="Headlines">
          {HEADLINES.map((h, n) => (
            <button
              key={h[0]}
              type="button"
              onClick={() => {
                setI(n);
                setRun((r) => r + 1);
              }}
              aria-label={`Show headline ${n + 1}`}
              aria-current={n === i}
              className="relative h-3 w-8"
            >
              <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-colors hover:bg-white/30">
                {n === i && (
                  <motion.span
                    key={`${i}-${run}`}
                    className="absolute inset-0 origin-left rounded-full bg-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: inView ? 1 : 0 }}
                    transition={{ duration: INTERVAL / 1000, ease: "linear" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
