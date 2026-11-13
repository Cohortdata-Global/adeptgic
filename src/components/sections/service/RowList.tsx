import { motion } from "framer-motion";
import type { Platform } from "@/data/services2027";

/** Two-column rows (name on the left, detail on the right) that light up on hover. */
export function RowList({ rows, numbered = true }: { rows: Platform[]; numbered?: boolean }) {
  return (
    <ul className="border-t border-white/12">
      {rows.map((r, i) => (
        <motion.li
          key={r.name}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, duration: 0.45 }}
          className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-5 gap-y-1 border-b border-white/12 py-5 transition-colors hover:bg-white/[0.02] md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] md:px-2"
        >
          <span className="w-8 font-mono text-[12px] text-zinc-600 group-hover:text-brand">{numbered ? String(i + 1).padStart(2, "0") : "·"}</span>
          <span className="text-[clamp(1.2rem,2vw,1.6rem)] font-medium tracking-[-0.03em]">{r.name}</span>
          <span className="col-start-2 text-[15px] text-zinc-500 md:col-start-3 md:text-right">{r.use}</span>
        </motion.li>
      ))}
    </ul>
  );
}

/** A highlighted note with an orange rule, for scope and responsibility statements. */
export function NoteBand({ label, text }: { label: string; text: string }) {
  return (
    <div className="container pt-16">
      <div className="flex flex-col gap-2 rounded-2xl border border-white/10 border-l-brand bg-white/[0.02] px-6 py-5 md:flex-row md:items-center md:gap-6 [border-left-width:3px]">
        <span className="shrink-0 font-mono text-[12px] uppercase tracking-[0.1em] text-brand">{label}</span>
        <p className="text-[15px] leading-relaxed text-zinc-300">{text}</p>
      </div>
    </div>
  );
}
