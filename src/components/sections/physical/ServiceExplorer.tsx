import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHead } from "@/components/sections/heroes/parts";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { PAI_SERVICES } from "@/data/physicalAi";
import { cn } from "@/lib/utils";

const CYCLE_MS = 9000;

/** The eight services: a numbered list on the left, the selected service with its clip and capabilities on the right. Auto-advances while in view; a click restarts the timer. */
export function ServiceExplorer() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const s = PAI_SERVICES[i];

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const id = window.setTimeout(() => setI((x) => (x + 1) % PAI_SERVICES.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [i, inView, reduced, run]);

  const pick = (n: number) => {
    setI(n);
    setRun((r) => r + 1);
  };

  return (
    <section ref={ref} id="pai-services" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="pai-services-title">
      <SectionHead id="pai-services-title" eyebrow="Our services" lines={["Eight services across", "the robot data stack."]} side="Pick a service to see what it covers. Use one, or combine them into a single managed programme." />
      <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* list: chips on phones, a vertical list on desktop */}
        <div role="tablist" aria-label="Physical AI services" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
          {PAI_SERVICES.map((x, n) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={n === i}
              onClick={() => pick(n)}
              className={cn(
                "relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors lg:py-3.5",
                n === i ? "border-brand/40 bg-brand/[0.07]" : "border-white/[0.07] hover:border-white/20",
              )}
            >
              <span className={cn("font-mono text-[11px]", n === i ? "text-brand" : "text-zinc-600")}>{String(n + 1).padStart(2, "0")}</span>
              <span className="flex flex-col">
                <span className={cn("whitespace-nowrap text-[14px] lg:whitespace-normal", n === i ? "text-white" : "text-zinc-300")}>{x.name}</span>
                <span className="hidden text-[12px] text-zinc-500 lg:block">{x.short}</span>
              </span>
              {n === i && !reduced && (
                <motion.span key={`${i}-${run}`} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand" initial={{ scaleX: 0 }} animate={{ scaleX: inView ? 1 : 0 }} transition={{ duration: CYCLE_MS / 1000, ease: "linear" }} />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={s.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          >
            <div className="relative min-h-[240px] md:min-h-[460px]">
              <LoopVideo src={s.media.video} poster={s.media.image} label={s.name} className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-black/40" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-200 backdrop-blur">{s.short}</span>
            </div>
            <div className="flex flex-col p-6 md:p-8">
              <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.08] tracking-[-0.035em]">{s.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{s.text}</p>
              <span className="mt-7 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">Capabilities</span>
              <ul className="mt-3 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                {s.caps.map((cap, n) => (
                  <motion.li key={cap} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + n * 0.04 }} className="flex items-start gap-2.5 text-[14px] text-zinc-200">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                    {cap}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
