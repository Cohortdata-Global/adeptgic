import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Area } from "@/data/services2027";
import { SectionHead } from "@/components/sections/heroes/parts";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const MS = 9000;

/**
 * "Traditional → AI-enabled" explorer. A list of service areas on the left moves on by itself
 * (a click restarts that area's timer); the panel shows each traditional task turning into
 * Adept's AI-enabled version, the value to the client, and what else is included.
 */
export function TransformExplorer({ areas, eyebrow, lines, side, id }: { areas: Area[]; eyebrow: string; lines: [string, string]; side?: string; id?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const cycling = inView && !reduced;
  useEffect(() => {
    if (!cycling) return undefined;
    const t = window.setTimeout(() => setI((n) => (n + 1) % areas.length), MS);
    return () => window.clearTimeout(t);
  }, [i, run, cycling, areas.length]);
  const a = areas[i];
  const pick = (n: number) => {
    setI(n);
    setRun((r) => r + 1);
  };

  return (
    <section ref={ref} id={id} className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby={`${id ?? "areas"}-title`}>
      <SectionHead id={`${id ?? "areas"}-title`} eyebrow={eyebrow} lines={lines} side={side} />
      {/* phones: chips */}
      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden" role="tablist" aria-label="Service areas">
        {areas.map((x, n) => (
          <button key={x.id} type="button" role="tab" aria-selected={n === i} onClick={() => pick(n)} className={cn("shrink-0 rounded-full border px-4 py-2 text-[13.5px] transition-colors", n === i ? "border-white bg-white text-black" : "border-white/15 text-zinc-400")}>
            {x.short}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <ol className="hidden flex-col gap-1 lg:flex" role="tablist" aria-label="Service areas">
          {areas.map((x, n) => {
            const on = n === i;
            return (
              <li key={x.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(n)}
                  className={cn("relative flex w-full items-center gap-4 overflow-hidden rounded-xl px-4 py-3 text-left transition-colors", on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]")}
                >
                  <span className={cn("font-mono text-[11px]", on ? "text-brand" : "text-zinc-600")}>{String(n + 1).padStart(2, "0")}</span>
                  <span className={cn("text-[14.5px] leading-snug transition-colors", on ? "text-white" : "text-zinc-500")}>{x.name}</span>
                  {on && cycling && (
                    <motion.span key={`${i}-${run}`} aria-hidden className="absolute bottom-0 left-0 h-0.5 bg-brand" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: MS / 1000, ease: "linear" }} />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0e]">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand/10 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div key={a.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE }} className="relative flex flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">{a.sub}</span>
                  <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-tight tracking-[-0.035em]">{a.name}</h3>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[12px] text-brand">
                  <Sparkles className="size-3" /> AI-enabled by Adept
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                <div className="hidden grid-cols-[minmax(0,0.8fr)_28px_minmax(0,1.2fr)] gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500 md:grid">
                  <span>Traditional</span>
                  <span />
                  <span>With Adept</span>
                </div>
                {a.rows.map(([from, to], n) => (
                  <motion.div
                    key={from}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + n * 0.06, duration: 0.4, ease: EASE }}
                    className="grid grid-cols-1 gap-1 border-b border-white/[0.06] px-4 py-3 last:border-b-0 md:grid-cols-[minmax(0,0.8fr)_28px_minmax(0,1.2fr)] md:items-center md:gap-3"
                  >
                    <span className="text-[13.5px] text-zinc-500 line-through decoration-zinc-700">{from}</span>
                    <ArrowRight className="hidden size-4 text-brand md:block" />
                    <span className="text-[14.5px] text-zinc-100">{to}</span>
                  </motion.div>
                ))}
              </div>

              <p className="rounded-2xl border-l-2 border-brand bg-brand/[0.06] px-5 py-4 text-[15px] leading-relaxed text-zinc-200">
                <span className="font-medium text-white">For you: </span>
                {a.value}
              </p>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">Also included</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {a.extras.map((e, n) => (
                    <motion.span key={e} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + n * 0.03 }} className="rounded-full border border-white/12 px-3 py-1.5 text-[12.5px] text-zinc-300">
                      {e}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
