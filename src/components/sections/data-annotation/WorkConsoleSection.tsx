import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { WORK_STEPS, type ConsoleRow } from "@/data/home";
import { cn } from "@/lib/utils";

const STEP_MS = 3600;
const toneText: Record<ConsoleRow["tone"], string> = { good: "text-emerald-400", warn: "text-brand", muted: "text-zinc-500" };

/** Work you can see: four steps advance on their own; the console shows what each step looks like in practice. */
export function WorkConsoleSection() {
  const [step, setStep] = useState(1);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduced = useReducedMotion();
  const c = WORK_STEPS[step].console;

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % WORK_STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [step, inView, reduced]);

  return (
    <section ref={ref} className="relative overflow-hidden px-4 pt-24 md:px-20 md:pt-40" aria-labelledby="work-title">
      <motion.div aria-hidden className="absolute left-[88%] top-32 hidden size-[22px] bg-brand/50 md:block" animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="absolute left-[48%] top-24 hidden size-[22px] bg-zinc-800 md:block" animate={{ y: [0, -14, 0] }} transition={{ duration: 6, delay: 2, repeat: Infinity, ease: "easeInOut" }} />

      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="work-title" className="text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
            Work you can <span className="font-mono font-normal tracking-[-0.07em]">see.</span>
          </h2>
          <p className="max-w-[440px] leading-relaxed text-zinc-500">
            We start with the work you need done. Together, we agree on the scope, quality standards, and who owns decisions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4" role="tablist" aria-label="How we work">
          {WORK_STEPS.map((s, i) => {
            const on = i === step;
            return (
              <button
                key={s.number}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setStep(i)}
                className={cn(
                  "relative flex flex-col gap-2.5 overflow-hidden rounded-[14px] border p-5 text-left transition-colors duration-500 md:p-[22px]",
                  on ? "border-brand/50 bg-[#121214]" : "border-white/[0.08] hover:border-white/20",
                )}
              >
                <span className="flex justify-between font-mono text-xs">
                  <span className={on ? "text-brand" : "text-zinc-600"}>{s.number}</span>
                  {on && <span className="animate-pulse-dot text-brand">● LIVE</span>}
                </span>
                <span className="text-[22px] font-medium tracking-[-0.02em]">{s.title}</span>
                <span className="text-[13px] leading-normal text-zinc-500">{s.text}</span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/[0.08]">
                  {on && (
                    <motion.span
                      key={step}
                      className="block h-full origin-left bg-brand"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: reduced ? 0 : STEP_MS / 1000, ease: "linear" }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* console */}
        <div className="mt-4 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f] shadow-[0_40px_120px_rgba(0,0,0,0.7)] md:h-[600px]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3 text-xs text-zinc-500">
            <span className="size-2.5 rounded-full bg-zinc-800" />
            <span className="size-2.5 rounded-full bg-zinc-800" />
            <span className="size-2.5 rounded-full bg-zinc-800" />
            <span className="ml-4 truncate rounded-md bg-white/5 px-2.5 py-1 text-zinc-300">{c.tab}</span>
            <span className="ml-auto hidden font-mono text-brand sm:inline">
              <span className="animate-pulse-dot">●</span> {c.status}
            </span>
          </div>
          <div className="grid min-h-0 flex-1 md:grid-cols-[260px_minmax(0,1fr)_300px]">
            <div className="flex flex-col gap-1.5 border-b border-white/[0.07] p-[18px] text-[13px] text-zinc-500 md:border-b-0 md:border-r">
              <span className="mb-2 font-mono text-[11px] text-zinc-600">{c.listTitle}</span>
              <AnimatePresence mode="popLayout">
                {c.rows.map((r, i) => (
                  <motion.span
                    key={`${step}-${r.label}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                    className="flex justify-between rounded-[7px] bg-white/[0.03] px-2.5 py-2"
                  >
                    {r.label} <span className={toneText[r.tone]}>{r.state}</span>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <div className="relative min-h-[280px] min-w-0 overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={c.image}
                  src={c.image}
                  alt=""
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <motion.div
                aria-hidden
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-brand to-transparent shadow-[0_0_18px_#ff7500]"
                animate={reduced ? undefined : { top: ["0%", "100%"] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={c.note}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-x-[18px] bottom-[18px] flex items-center gap-3 rounded-xl border border-white/10 bg-[#0d0d0f]/90 px-4 py-3.5 text-sm"
                >
                  <span className="grid size-7 flex-none place-items-center rounded-full bg-brand font-semibold text-black">A</span>
                  <span className="text-zinc-300">{c.note}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/[0.07] p-[18px] text-[13px] md:border-l md:border-t-0">
              <span className="font-mono text-[11px] text-zinc-600">{c.metricsTitle}</span>
              {c.metrics.map((m) => (
                <span key={m.label} className="flex flex-col gap-[7px]">
                  {m.label}
                  <span className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                    <motion.span
                      key={`${step}-${m.label}`}
                      className={cn("block h-full rounded-full", m.tone === "good" ? "bg-emerald-400" : "bg-brand")}
                      initial={{ width: 0 }}
                      animate={{ width: `${m.value}%` }}
                      transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">{m.note}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
