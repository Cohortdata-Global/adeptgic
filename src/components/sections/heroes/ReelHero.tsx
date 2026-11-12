import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { Eyebrow, HeroCtas, rise, EASE } from "./parts";

type Pill = { video: string; poster: string };
type Props = {
  eyebrow: string;
  /** Statement split into parts; a pill is placed after each part except the last. */
  parts: string[];
  pills: Pill[];
  text: string;
  ctas: { label: string; href: string }[];
};

/** A rounded video chip that sits inside the headline and widens as the page scrolls. */
function VideoPill({ pill, grow, delay }: { pill: Pill; grow: MotionValue<number>; delay: number }) {
  const width = useTransform(grow, [0, 1], ["1.6em", "3.6em"]);
  return (
    <motion.span
      className="relative mx-[0.12em] inline-block h-[0.82em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline"
      style={{ width }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: EASE }}
    >
      <LoopVideo src={pill.video} poster={pill.poster} className="absolute inset-0" />
    </motion.span>
  );
}

/**
 * "Reel" hero: a big statement with video pills set inside the words. The pills open up as you scroll,
 * and the words fade up line by line on load.
 */
export function ReelHero({ eyebrow, parts, pills, text, ctas }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const grow = useTransform(scrollYProgress, [0, 0.5], reduced ? [1, 1] : [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-black pb-24 pt-36 md:pb-32 md:pt-44" aria-labelledby="page-title">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 -z-10 size-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,117,0,0.14),transparent_65%)]" />
      <div className="container">
        <motion.div {...rise(0)}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1 id="page-title" style={{ y }} className="mt-6 text-[clamp(2.6rem,7.4vw,7.4rem)] font-medium leading-[1] tracking-[-0.055em]">
          {parts.map((p, i) => (
            <span key={i}>
              <motion.span className="inline" initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.1 + i * 0.18, duration: 0.9, ease: EASE }}>
                {p}
              </motion.span>
              {i < parts.length - 1 && pills[i] && <VideoPill pill={pills[i]} grow={grow} delay={0.35 + i * 0.18} />}{" "}
            </span>
          ))}
        </motion.h1>
        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <motion.p {...rise(0.8)} className="max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            {text}
          </motion.p>
          <motion.div {...rise(0.95)}>
            <HeroCtas ctas={ctas} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
