import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { BlurWords, Eyebrow, HeroCtas, rise, EASE } from "./parts";
import { cn } from "@/lib/utils";

type Chapter = { title: string; text: string; video: string; poster: string };
type Props = { eyebrow: string; title: string; text: string; ctas: { label: string; href: string }[]; chapters: Chapter[] };

const CHAPTER_MS = 6500;

/**
 * "Cinema" hero: the page opens on a film player. The scrubber is split into chapters; each plays its own clip
 * with a caption that types in, and the player moves on by itself. Click a chapter to jump to it.
 */
export function CinemaHero({ eyebrow, title, text, ctas, chapters }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(true);
  const live = playing && inView && !reduced;

  useEffect(() => {
    if (!live) return undefined;
    const id = window.setTimeout(() => setI((n) => (n + 1) % chapters.length), CHAPTER_MS);
    return () => window.clearTimeout(id);
  }, [i, run, live, chapters.length]);

  const ch = chapters[i];

  return (
    <section className="relative isolate overflow-hidden bg-black pb-10 pt-32 md:pt-36" aria-labelledby="page-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[40%] -z-10 mx-auto h-[420px] max-w-[1200px] bg-[radial-gradient(50%_60%_at_50%_50%,rgba(255,117,0,0.16),transparent_70%)]" />
      <div className="container">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <motion.div {...rise(0)}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </motion.div>
            <h1 id="page-title" className="mt-5 text-[clamp(2.4rem,5.2vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.05em]">
              <BlurWords text={title} />
            </h1>
          </div>
          <div>
            <motion.p {...rise(0.6)} className="text-base leading-relaxed text-zinc-400 md:text-[17px]">
              {text}
            </motion.p>
            <motion.div {...rise(0.75)}>
              <HeroCtas ctas={ctas} className="mt-7" />
            </motion.div>
          </div>
        </div>

        {/* the player */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.1, ease: EASE }}
          className="relative mt-12 aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0e] sm:aspect-[16/9] md:aspect-[21/9]"
        >
          <AnimatePresence mode="sync">
            <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 0.9 }, scale: { duration: CHAPTER_MS / 1000, ease: "linear" } }}>
              <LoopVideo src={ch.video} poster={ch.poster} className="absolute inset-0" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
          {/* letterbox bars */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-6 bg-black/60 md:h-8" />

          <span className="absolute left-5 top-10 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400 md:left-7 md:top-12">
            Chapter {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
          </span>

          <div className="absolute inset-x-5 bottom-20 max-w-xl md:inset-x-8 md:bottom-24">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, ease: EASE }}>
                <h2 className="text-2xl font-medium tracking-[-0.03em] md:text-4xl">{ch.title}</h2>
                <p className="mt-2 hidden text-[14.5px] leading-relaxed text-zinc-300 sm:block md:text-base">{ch.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 md:inset-x-8 md:bottom-7">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause chapters" : "Play chapters"}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-black transition-transform hover:scale-105"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
            </button>
            <div className="flex flex-1 gap-2">
              {chapters.map((c, n) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => {
                    setI(n);
                    setRun((r) => r + 1);
                  }}
                  aria-label={`Chapter ${n + 1}: ${c.title}`}
                  aria-current={n === i}
                  className="group flex flex-1 flex-col gap-2 text-left"
                >
                  <span className="relative h-1 overflow-hidden rounded-full bg-white/20">
                    {n < i && <span className="absolute inset-0 bg-white/70" />}
                    {n === i && (
                      <motion.span
                        key={`${i}-${run}-${live}`}
                        className="absolute inset-y-0 left-0 bg-brand"
                        initial={{ width: live ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: live ? CHAPTER_MS / 1000 : 0, ease: "linear" }}
                      />
                    )}
                  </span>
                  <span className={cn("hidden truncate text-[12.5px] transition-colors md:block", n === i ? "text-white" : "text-zinc-500 group-hover:text-zinc-300")}>{c.title}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
