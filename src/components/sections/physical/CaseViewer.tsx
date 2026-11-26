import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { SectionHead } from "@/components/sections/heroes/parts";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { CASES, NDA_NOTE } from "@/data/physicalAi";
import { cn } from "@/lib/utils";

/** Four anonymised engagements: pick one to read the challenge, what we did and the outcome. */
export function CaseViewer() {
  const [i, setI] = useState(0);
  const c = CASES[i];
  return (
    <section id="pai-cases" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="pai-cases-title">
      <SectionHead id="pai-cases-title" eyebrow="Robotics & Physical AI engagements" lines={["Representative engagements,", "real outcomes."]} />
      <p className="mb-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-[13.5px] leading-relaxed text-zinc-400">
        <Lock className="mt-0.5 size-4 shrink-0 text-brand" />
        {NDA_NOTE}
      </p>
      <div role="tablist" aria-label="Engagements" className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:px-0">
        {CASES.map((x, n) => (
          <button key={x.title} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)} className={cn("flex min-w-[230px] flex-col gap-2 rounded-2xl border p-4 text-left transition-colors md:min-w-0", n === i ? "border-brand/50 bg-brand/[0.07]" : "border-white/[0.08] hover:border-white/20")}>
            <span className={cn("font-mono text-[11px]", n === i ? "text-brand" : "text-zinc-600")}>{String(n + 1).padStart(2, "0")}</span>
            <span className={cn("text-[14.5px] leading-snug", n === i ? "text-white" : "text-zinc-400")}>{x.title}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.article key={i} role="tabpanel" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
          <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="relative min-h-[240px]">
              <LoopVideo src={c.media.video} poster={c.media.image} label={c.title} className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">Challenge</span>
                <p className="mt-2 text-[16px] leading-relaxed text-zinc-100">{c.challenge}</p>
              </div>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:p-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">Solution</span>
                <p className="mt-2 text-[14px] text-zinc-400">{c.solutionLead}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {c.solution.map((s, n) => (
                    <motion.li key={s} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + n * 0.05 }} className="flex items-start gap-2.5 text-[14.5px] text-zinc-200">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-brand" />
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <ArrowRight className="hidden size-5 self-center text-zinc-600 md:block" />
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-emerald-300">Outcome</span>
                <ul className="mt-3 flex flex-col gap-2">
                  {c.outcome.map((s, n) => (
                    <motion.li key={s} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + n * 0.06 }} className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] px-3 py-2 text-[14px] text-emerald-50">
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-5 md:col-span-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[12px] text-zinc-500">Key capabilities</span>
                  {c.caps.map((t) => (
                    <span key={t} className="rounded-full border border-brand/30 bg-brand/[0.08] px-2.5 py-1 text-[12px] text-brand">{t}</span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[12px] text-zinc-500">Representative use cases</span>
                  {c.uses.map((t) => (
                    <span key={t} className="rounded-full border border-white/12 px-2.5 py-1 text-[12px] text-zinc-300">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
