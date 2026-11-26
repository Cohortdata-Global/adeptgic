import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, ShieldAlert, ShieldCheck } from "lucide-react";
import { SectionHead } from "@/components/sections/heroes/parts";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { REVIEW } from "@/data/physicalAi";
import { cn } from "@/lib/utils";

type Outcome = (typeof REVIEW.outcomes)[number];
type Safety = (typeof REVIEW.safety)[number];
type Row = { ep: string; outcome: Outcome; failures: string[]; safety: Safety; example?: boolean };

// Illustrative rows so the board isn't empty; the visitor's own reviews are added on top.
const SEED: Row[] = [
  { ep: "EP-04108", outcome: "Success", failures: [], safety: "No safety concern", example: true },
  { ep: "EP-04109", outcome: "Partial", failures: ["Grasp slip"], safety: "No safety concern", example: true },
  { ep: "EP-04110", outcome: "Failure", failures: ["Collision risk"], safety: "Near-miss", example: true },
];

const tone: Record<Outcome, string> = {
  Success: "border-emerald-400/50 bg-emerald-400/15 text-emerald-200",
  Partial: "border-amber-300/50 bg-amber-300/15 text-amber-100",
  Failure: "border-red-400/50 bg-red-400/15 text-red-200",
};

/** "Try the reviewer's view": score an example robot episode with the same rubric our reviewers use, and watch the benchmark board update. */
export function ReviewerConsole() {
  const [outcome, setOutcome] = useState<Outcome>("Success");
  const [failures, setFailures] = useState<string[]>([]);
  const [safety, setSafety] = useState<Safety>("No safety concern");
  const [rows, setRows] = useState<Row[]>(SEED);
  const [n, setN] = useState(4111);

  const toggle = (f: string) => setFailures((x) => (x.includes(f) ? x.filter((y) => y !== f) : [...x, f]));
  const submit = () => {
    setRows((r) => [{ ep: `EP-0${n}`, outcome, failures: outcome === "Success" ? [] : failures, safety }, ...r].slice(0, 8));
    setN((x) => x + 1);
    setOutcome("Success");
    setFailures([]);
    setSafety("No safety concern");
  };

  const success = rows.filter((r) => r.outcome === "Success").length;
  const flagged = rows.filter((r) => r.safety !== "No safety concern").length;
  const counts = REVIEW.failures.map((f) => ({ f, n: rows.filter((r) => r.failures.includes(f)).length }));
  const maxCount = Math.max(1, ...counts.map((c) => c.n));

  return (
    <section className="container pt-24 md:pt-36" aria-labelledby="pai-review">
      <SectionHead id="pai-review" eyebrow="Human-in-the-loop evaluation & benchmarking" lines={["Try the reviewer’s view.", "Score an episode yourself."]} side="This is the kind of structured rubric our reviewers apply to every robot episode: task success, failure category and safety. Submit a review and watch the benchmark board update." />
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        {/* episode + rubric */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
          <div className="relative aspect-video">
            <LoopVideo src="/media/services/pa-glass.mp4" poster="/media/services/pa-glass.jpg" label="Robot arm holding a glass" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-3 right-3 top-3 flex flex-wrap items-start justify-between gap-2">
              <span className="rounded bg-black/60 px-2 py-1 font-mono text-[11px] text-zinc-200">EP-0{n} · Task: hold the glass level, no spill</span>
              <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400">Example episode</span>
            </span>
          </div>
          <div className="grid gap-5 p-5 md:p-6">
            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">1 · Task success</legend>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                {REVIEW.outcomes.map((o) => (
                  <button key={o} type="button" aria-pressed={outcome === o} onClick={() => setOutcome(o)} className={cn("rounded-xl border px-3 py-2.5 text-[14px] transition-colors", outcome === o ? tone[o] : "border-white/10 text-zinc-400 hover:text-white")}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset disabled={outcome === "Success"} className="transition-opacity disabled:opacity-35">
              <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">2 · Failure category {outcome === "Success" && "(not needed for a success)"}</legend>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {REVIEW.failures.map((f) => (
                  <button key={f} type="button" aria-pressed={failures.includes(f)} onClick={() => toggle(f)} className={cn("rounded-full border px-3 py-1.5 text-[13px] transition-colors", failures.includes(f) ? "border-brand/60 bg-brand/15 text-brand" : "border-white/12 text-zinc-400 hover:text-white")}>
                    {f}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">3 · Safety review</legend>
              <div className="mt-2.5 grid gap-1.5 sm:grid-cols-3">
                {REVIEW.safety.map((s) => (
                  <button key={s} type="button" aria-pressed={safety === s} onClick={() => setSafety(s)} className={cn("flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-[13.5px] transition-colors", safety === s ? (s === "No safety concern" ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200" : "border-red-400/50 bg-red-400/10 text-red-200") : "border-white/10 text-zinc-400 hover:text-white")}>
                    {s === "No safety concern" ? <ShieldCheck className="size-4" /> : <ShieldAlert className="size-4" />}
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
            <button type="button" onClick={submit} className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand text-[15px] font-medium text-black transition-transform hover:scale-[1.01]">
              <Send className="size-4" /> Submit review
            </button>
          </div>
        </div>

        {/* benchmark board */}
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Episodes reviewed", rows.length, "text-white"],
              ["Task success", `${Math.round((success / rows.length) * 100)}%`, "text-emerald-300"],
              ["Safety flags", flagged, "text-red-300"],
            ].map(([l, v, c]) => (
              <div key={l as string} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <motion.span key={String(v)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn("block text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium tracking-[-0.04em] [font-variant-numeric:tabular-nums]", c as string)}>
                  {v as string | number}
                </motion.span>
                <span className="text-[12px] text-zinc-500">{l as string}</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">Failure categories</span>
            <ul className="mt-3 flex flex-col gap-2">
              {counts.map(({ f, n: c }) => (
                <li key={f} className="grid grid-cols-[110px_minmax(0,1fr)_20px] items-center gap-3 text-[13px] text-zinc-300">
                  {f}
                  <span className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.span className="block h-full rounded-full bg-brand" animate={{ width: `${(c / maxCount) * 100}%` }} transition={{ duration: 0.5 }} />
                  </span>
                  <span className="text-right font-mono text-[12px] text-zinc-500">{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
            <div className="grid grid-cols-[90px_80px_minmax(0,1fr)] gap-3 border-b border-white/[0.07] px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-500">
              <span>Episode</span>
              <span>Result</span>
              <span>Notes</span>
            </div>
            <ul>
              <AnimatePresence initial={false}>
                {rows.map((r) => (
                  <motion.li key={r.ep} layout initial={{ opacity: 0, backgroundColor: "rgba(255,117,0,0.15)" }} animate={{ opacity: 1, backgroundColor: "rgba(255,117,0,0)" }} transition={{ duration: 0.8 }} className="grid grid-cols-[90px_80px_minmax(0,1fr)] items-center gap-3 border-b border-white/[0.05] px-5 py-2.5 text-[12.5px] last:border-0">
                    <span className="font-mono text-zinc-400">{r.ep}</span>
                    <span className={cn("w-fit rounded-full border px-2 py-0.5 text-[11px]", tone[r.outcome])}>{r.outcome}</span>
                    <span className="truncate text-zinc-500">
                      {[...r.failures, r.safety !== "No safety concern" ? r.safety : ""].filter(Boolean).join(" · ") || "—"}
                      {r.example && <span className="ml-1.5 text-zinc-600">(example)</span>}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
