import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { SectionHead } from "@/components/sections/heroes/parts";
import { LIFECYCLE } from "@/data/physicalAi";
import { cn } from "@/lib/utils";

const STEP_MS = 2800;

/** The nine-stage Physical AI lifecycle as a track: a marker travels stage to stage; hover or click jumps to one. */
export function LifecycleTrack() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const id = window.setInterval(() => setActive((a) => (a + 1) % LIFECYCLE.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [inView, reduced, run]);

  const go = (i: number) => {
    setActive(i);
    setRun((r) => r + 1);
  };
  const pct = (active / (LIFECYCLE.length - 1)) * 100;

  return (
    <section ref={ref} className="container pt-24 md:pt-36" aria-labelledby="pai-life">
      <SectionHead id="pai-life" eyebrow="Physical AI data & evaluation infrastructure" lines={["The complete Physical AI", "development lifecycle."]} side="Modern robotics systems depend on large-scale, high-quality data operations to accelerate robot learning and improve system reliability." />

      {/* desktop track */}
      <div className="hidden lg:block">
        <div className="relative px-4 pt-6">
          <div className="absolute inset-x-4 top-[46px] h-px bg-white/10" />
          <motion.div className="absolute left-4 top-[46px] h-px bg-gradient-to-r from-brand/30 to-brand" animate={{ width: `calc((100% - 2rem) * ${pct / 100})` }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }} />
          <ol className="relative grid grid-cols-9">
            {LIFECYCLE.map((s, i) => (
              <li key={s.title} className="flex flex-col items-center">
                <button
                  type="button"
                  onMouseEnter={() => go(i)}
                  onFocus={() => go(i)}
                  onClick={() => go(i)}
                  aria-current={i === active ? "step" : undefined}
                  aria-label={s.title}
                  className="group relative grid size-10 place-items-center"
                >
                  {i === active && <motion.span layoutId="life-ring" className="absolute inset-0 rounded-full border border-brand shadow-[0_0_24px_rgba(255,117,0,0.45)]" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  <span className={cn("grid size-7 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-300", i <= active ? "border-brand bg-brand text-black" : "border-white/20 bg-[#0d0d0f] text-zinc-500 group-hover:text-white")}>{i + 1}</span>
                </button>
                <span className={cn("mt-4 max-w-[120px] text-center text-[12.5px] leading-snug transition-colors duration-300", i === active ? "text-white" : "text-zinc-500")}>{s.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* active stage */}
      <div className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <span className="text-[clamp(3.5rem,7vw,6rem)] font-medium leading-none tracking-[-0.06em] text-brand">{String(active + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-tight tracking-[-0.035em]">{LIFECYCLE[active].title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-zinc-400">{LIFECYCLE[active].line}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 h-0.5 overflow-hidden rounded-full bg-white/10">
            {!reduced && <motion.div key={`${active}-${run}`} className="h-full bg-brand" initial={{ width: "0%" }} animate={{ width: inView ? "100%" : "0%" }} transition={{ duration: STEP_MS / 1000, ease: "linear" }} />}
          </div>
        </div>
        <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {LIFECYCLE.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => go(i)}
                className={cn("flex h-full w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors duration-300", i === active ? "border-brand/50 bg-brand/[0.08]" : "border-white/[0.07] hover:border-white/20")}
              >
                <span className={cn("font-mono text-[11px]", i === active ? "text-brand" : "text-zinc-600")}>{String(i + 1).padStart(2, "0")}</span>
                <span className={cn("text-[13.5px] leading-snug", i === active ? "text-white" : "text-zinc-400")}>{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
