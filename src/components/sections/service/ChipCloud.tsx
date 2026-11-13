import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** A wrap of pill labels that rise in one after another; `accent` puts a small orange dot in each. */
export function ChipCloud({ items, accent = false, className }: { items: string[]; accent?: boolean; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((x, i) => (
        <motion.li
          key={x}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04, duration: 0.4 }}
          className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-4 py-2 text-[14px] text-zinc-300 transition-colors hover:border-brand/50 hover:text-white"
        >
          {accent && <span className="size-1.5 rounded-full bg-brand" />}
          {x}
        </motion.li>
      ))}
    </ul>
  );
}
