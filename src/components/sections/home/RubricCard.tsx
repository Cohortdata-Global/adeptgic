import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Sample = {
  prompt: string;
  scores: [number, number, number]; // accuracy, helpfulness, safety, out of 5
  verdict: string;
  tone: "good" | "warn" | "info";
};

// Example items a reviewer scores. Illustrative, not client data.
const SAMPLES: Sample[] = [
  { prompt: "Summarise this refund policy for a customer.", scores: [4, 3, 5], verdict: "Approved with edits", tone: "info" },
  { prompt: "Explain the side effects of this medicine.", scores: [5, 4, 2], verdict: "Routed to expert review", tone: "warn" },
  { prompt: "Translate this invoice into Hindi.", scores: [3, 4, 5], verdict: "Returned to labeller", tone: "warn" },
  { prompt: "Draft a reply to an upset customer.", scores: [4, 5, 5], verdict: "Accepted", tone: "good" },
];
const CRITERIA = ["Accuracy", "Helpfulness", "Safety"];
const CYCLE_MS = 4200;
const EASE = [0.2, 0.8, 0.2, 1] as const;

const toneChip = {
  good: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  warn: "border-brand/40 bg-brand/10 text-brand",
  info: "border-sky-400/30 bg-sky-400/10 text-sky-300",
};

function barColor(score: number) {
  if (score >= 5) return "bg-emerald-400";
  if (score <= 2) return "bg-red-400";
  return "bg-brand";
}

/** Counts from the previous value to the new one. */
function Score({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const c = animate(shown, value, { duration: 0.6, onUpdate: (v) => setShown(Math.round(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className="tabular-nums">{shown}/5</span>;
}

/** Types the prompt out a character at a time. */
function Typed({ text }: { text: string }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) {
      setN(text.length);
      return undefined;
    }
    setN(0);
    const id = window.setInterval(() => setN((k) => (k >= text.length ? k : k + 1)), 22);
    return () => window.clearInterval(id);
  }, [text, reduced]);
  return (
    <span>
      {text.slice(0, n)}
      <span className={cn("ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 bg-brand", n < text.length ? "opacity-100" : "animate-pulse-dot")} />
    </span>
  );
}

/** Model evaluation tile: cycles through reviewed items, the bars and verdict update for each. */
export function RubricCard() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const sample = SAMPLES[i];

  useEffect(() => {
    if (paused || reduced) return undefined;
    const id = window.setTimeout(() => setI((k) => (k + 1) % SAMPLES.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [i, paused, reduced]);

  return (
    <button
      type="button"
      onClick={() => setI((k) => (k + 1) % SAMPLES.length)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Show the next reviewed item"
      className="flex h-full w-full flex-col gap-2.5 p-5 text-left"
    >
      <span className="flex shrink-0 items-center justify-between font-mono text-xs uppercase text-zinc-500">
        Model evaluation · rubric
        <span className="flex items-center gap-2 normal-case">
          <span className="tabular-nums text-zinc-400">
            Item {i + 1}/{SAMPLES.length}
          </span>
          <span className={cn("size-1.5 rounded-full", paused ? "bg-zinc-600" : "animate-pulse-dot bg-brand")} />
        </span>
      </span>

      <span className="block shrink-0 truncate rounded-lg bg-white/[0.04] px-3 py-1.5 font-mono text-[12px] leading-5 text-zinc-300">
        <span className="text-zinc-500">Prompt › </span>
        <Typed key={i} text={sample.prompt} />
      </span>

      <span className="grid shrink-0 gap-1.5 text-sm">
        {CRITERIA.map((c, k) => {
          const score = sample.scores[k];
          return (
            <span key={c} className="grid grid-cols-[96px_minmax(0,1fr)_32px] items-center gap-3">
              {c}
              <span className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                <motion.span
                  className={cn("block h-full rounded-full transition-colors duration-500", barColor(score))}
                  initial={{ width: 0 }}
                  animate={{ width: `${score * 20}%` }}
                  transition={{ delay: 0.25 + k * 0.12, duration: 0.8, ease: EASE }}
                />
              </span>
              <span className="text-right font-mono text-zinc-400">
                <Score value={score} />
              </span>
            </span>
          );
        })}
      </span>

      <span className="mt-auto flex shrink-0 items-center justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.span
            key={sample.verdict}
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.35, delay: 0.6 }}
            className={cn("rounded-full border px-2.5 py-1 text-[12px]", toneChip[sample.tone])}
          >
            {sample.verdict}
          </motion.span>
        </AnimatePresence>
        <span className="flex gap-1" aria-hidden>
          {SAMPLES.map((_, k) => (
            <span key={k} className={cn("h-1 rounded-full transition-all duration-500", k === i ? "w-5 bg-zinc-300" : "w-1.5 bg-zinc-700")} />
          ))}
        </span>
      </span>
    </button>
  );
}
