import { motion } from "framer-motion";

type Tier = { name: string; use: string; who: string };

/** Support tiers as a rising staircase: each step is taller and further in than the last. */
export function TierLadder({ tiers }: { tiers: Tier[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-4 md:items-end">
      {tiers.map((t, i) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ delay: i * 0.12, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-brand/40"
          style={{ minHeight: `${200 + i * 60}px` }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand/[0.08] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="text-[clamp(2.6rem,5vw,4rem)] font-medium leading-none tracking-[-0.05em] text-brand">{t.name}</span>
          <div className="relative">
            <h3 className="text-[18px] font-medium leading-snug tracking-[-0.02em]">{t.use}</h3>
            <p className="mt-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-zinc-500">{t.who}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
