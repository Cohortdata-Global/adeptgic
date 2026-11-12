import { motion } from "framer-motion";
import type { Point } from "@/data/pages";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Numbered cards for a page's key points; they rise in one after another. */
export function PointsGrid({ points }: { points: Point[] }) {
  return (
    <div className={`grid gap-3 ${points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {points.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-white/20"
        >
          <span aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-10 text-xl font-medium tracking-[-0.025em]">{p.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{p.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
