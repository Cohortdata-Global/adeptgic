import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Inbox, MessageSquare } from "lucide-react";
import { useStepper } from "./useStepper";
import { cn } from "@/lib/utils";

const ROLE = { title: "Senior Data Engineer", place: "Hyderabad · Hybrid", must: ["Python", "Spark", "AWS", "SQL", "Airflow"] };
// Fictional candidates for the demo.
const CANDIDATES = [
  { name: "Ananya R.", years: "7 yrs", from: "Careers page", skills: ["Python", "Spark", "AWS", "SQL", "Kafka", "Airflow"], match: 94, outcome: { icon: CalendarCheck, label: "Interview booked", note: "Thu 11:00 with the hiring manager. Invite and reminder sent." } },
  { name: "Marco D.", years: "5 yrs", from: "Rediscovered in your ATS", skills: ["Python", "SQL", "GCP", "dbt", "Airflow"], match: 72, outcome: { icon: MessageSquare, label: "Screening questions sent", note: "Asked about Spark and AWS experience before booking." } },
  { name: "Priyanka S.", years: "2 yrs", from: "Job board", skills: ["Python", "Pandas", "Tableau"], match: 38, outcome: { icon: Inbox, label: "Kept in talent pool", note: "Tagged for junior analytics roles. Polite update sent." } },
];

/** HR hero demo: a résumé is parsed, skills matched against the role, and the next step taken. */
export function TalentDemo() {
  const { item, step, go } = useStepper(CANDIDATES.length, 8, 600, 3000);
  const c = CANDIDATES[item];
  const shownSkills = c.skills.slice(0, Math.max(0, step - 1));
  const matched = (s: string) => ROLE.must.includes(s);
  const ring = step >= 6 ? c.match : 0;

  return (
    <div className="grid gap-4 p-4 md:grid-cols-[minmax(0,1fr)_200px] md:p-5">
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-white/[0.08] p-3.5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">Open role</span>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-[15px] font-medium">{ROLE.title}</span>
            <span className="text-[12px] text-zinc-500">{ROLE.place}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {ROLE.must.map((s) => (
              <span key={s} className={cn("rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors duration-500", shownSkills.includes(s) ? "border-brand/50 bg-brand/15 text-brand" : "border-white/12 text-zinc-500")}>
                {s}
              </span>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={item} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-white/10 text-[13px] font-medium">{c.name.split(" ").map((p) => p[0]).join("")}</span>
              <span className="flex flex-col">
                <span className="text-[14px] font-medium">{c.name}</span>
                <span className="text-[12px] text-zinc-500">
                  {c.years} · {c.from}
                </span>
              </span>
              <span className="ml-auto font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-500">{step < 2 ? "Parsing…" : "Parsed"}</span>
            </div>
            <div className="mt-3 flex min-h-[28px] flex-wrap gap-1.5">
              {shownSkills.map((s) => (
                <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className={cn("rounded-md px-2 py-0.5 font-mono text-[11px]", matched(s) ? "bg-brand text-black" : "bg-white/10 text-zinc-300")}>
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {step >= 8 ? (
            <motion.div key={`o-${item}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07] p-3">
              <c.outcome.icon className="mt-0.5 size-4 text-emerald-300" />
              <span className="flex flex-col">
                <span className="text-[13.5px] font-medium text-emerald-200">{c.outcome.label}</span>
                <span className="text-[12px] text-zinc-400">{c.outcome.note}</span>
              </span>
            </motion.div>
          ) : (
            <motion.div key="w" className="rounded-xl border border-dashed border-white/12 p-3 text-[12.5px] text-zinc-500">
              Matching against the role…
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-white/[0.08] p-4">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">Match</span>
        <div className="relative grid size-32 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round"
              stroke={c.match > 80 ? "#ff7500" : c.match > 60 ? "#facc15" : "#71717a"}
              strokeDasharray={264}
              animate={{ strokeDashoffset: 264 - (264 * ring) / 100 }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </svg>
          <span className="text-3xl font-medium tracking-[-0.04em] [font-variant-numeric:tabular-nums]">{ring}%</span>
        </div>
        <div className="flex w-full flex-col gap-1.5">
          {CANDIDATES.map((x, i) => (
            <button key={x.name} type="button" onClick={() => go(i)} aria-pressed={i === item} className={cn("rounded-lg border px-2 py-1.5 text-[12px] transition-colors", i === item ? "border-brand/50 bg-brand/10 text-brand" : "border-white/10 text-zinc-500 hover:text-white")}>
              {x.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
