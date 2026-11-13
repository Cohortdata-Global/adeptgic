import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, CheckCircle2, FileSearch, Inbox, ScanText, ShieldCheck, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const TYPES = {
  Invoices: { prefix: "INV", fields: "vendor · amount · PO", system: "ERP" },
  Claims: { prefix: "CLM", fields: "member · CPT · payer", system: "Claims system" },
  Applications: { prefix: "APP", fields: "name · ID · income", system: "CRM" },
} as const;
type T = keyof typeof TYPES;

const STAGES = [
  { label: "Intake", icon: Inbox },
  { label: "Classify", icon: FileSearch },
  { label: "Extract", icon: ScanText },
  { label: "Validate", icon: ShieldCheck },
  { label: "Update", icon: CheckCircle2 },
];
const X = [8, 29, 50, 71, 92];
type Doc = { id: number; stage: number; review: boolean; low: boolean };

/** IPA hero demo: documents flow through intake → classify → extract → validate → system update;
 *  low-confidence ones detour to a person and rejoin. */
export function WorkflowDemo() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [type, setType] = useState<T>("Invoices");
  const [docs, setDocs] = useState<Doc[]>([]);
  const [done, setDone] = useState({ auto: 0, people: 0 });
  const next = useRef(1041);
  const tick = useRef(0);
  const docsRef = useRef<Doc[]>([]);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const id = window.setInterval(() => {
      tick.current += 1;
      const moved: Doc[] = [];
      let auto = 0;
      let people = 0;
      for (const d of docsRef.current) {
        if (d.stage === 3 && d.low && !d.review) moved.push({ ...d, review: true });
        else if (d.stage === 4) {
          if (d.low) people += 1;
          else auto += 1;
        }
        else moved.push({ ...d, stage: d.stage + 1, review: false });
      }
      if (tick.current % 2 === 0) {
        next.current += 1;
        moved.push({ id: next.current, stage: 0, review: false, low: next.current % 4 === 0 });
      }
      docsRef.current = moved;
      setDocs(moved);
      if (auto || people) setDone((c) => ({ auto: c.auto + auto, people: c.people + people }));
    }, 800);
    return () => window.clearInterval(id);
  }, [reduced, inView]);

  const t = TYPES[type];

  return (
    <div ref={ref} className="flex flex-col gap-4 p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(TYPES) as T[]).map((k) => (
          <button key={k} type="button" onClick={() => setType(k)} aria-pressed={k === type} className={cn("rounded-full border px-3 py-1 text-[12.5px] transition-colors", k === type ? "border-white bg-white text-black" : "border-white/15 text-zinc-400 hover:text-white")}>
            {k}
          </button>
        ))}
        <span className="ml-auto font-mono text-[11px] text-zinc-500">extract: {t.fields}</span>
      </div>

      <div className="relative h-[260px] overflow-hidden rounded-xl border border-white/[0.08] bg-[radial-gradient(80%_60%_at_50%_30%,rgba(255,117,0,0.06),transparent)]">
        {/* rails */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
          <line x1="8" y1="38" x2="92" y2="38" stroke="rgba(255,255,255,0.12)" strokeWidth="0.4" strokeDasharray="1 1.2" />
          <path d="M71 38 C71 60, 71 70, 71 78 M71 78 C80 78, 92 70, 92 38" fill="none" stroke="rgba(255,117,0,0.35)" strokeWidth="0.4" strokeDasharray="1 1.2" />
        </svg>
        {STAGES.map((s, i) => (
          <div key={s.label} className="absolute top-[38%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5" style={{ left: `${X[i]}%` }}>
            <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-[#141416]">
              {i === 0 || i === 4 ? <s.icon className="size-4 text-zinc-300" /> : <Bot className="size-4 text-brand" />}
            </span>
            <span className="text-[11px] text-zinc-400">{i === 4 ? t.system : s.label}</span>
          </div>
        ))}
        <div className="absolute left-[71%] top-[78%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-brand/40 bg-brand/10 px-2.5 py-1.5">
          <UserRound className="size-3.5 text-brand" />
          <span className="text-[11px] text-brand">Human review</span>
        </div>
        <AnimatePresence>
          {docs.map((d) => (
            <motion.span
              key={d.id}
              initial={{ opacity: 0, scale: 0.6, left: `${X[0]}%`, top: "16%" }}
              animate={{ opacity: 1, scale: 1, left: d.review ? "71%" : `${X[d.stage]}%`, top: d.review ? "60%" : "16%" }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              className={cn("absolute -translate-x-1/2 rounded-md border px-1.5 py-0.5 font-mono text-[10px]", d.low ? "border-brand/50 bg-brand/15 text-brand" : "border-white/15 bg-[#1a1a1d] text-zinc-200")}
            >
              {t.prefix}-{d.id}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          ["Straight through", done.auto, "text-white"],
          ["Checked by a person", done.people, "text-brand"],
          ["In the pipeline", docs.length, "text-zinc-300"],
        ].map(([l, v, c]) => (
          <div key={l as string} className="rounded-xl border border-white/[0.08] px-2 py-2.5">
            <span className={cn("block text-2xl font-medium tracking-[-0.03em] [font-variant-numeric:tabular-nums]", c as string)}>{v as number}</span>
            <span className="text-[11px] text-zinc-500">{l as string}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
