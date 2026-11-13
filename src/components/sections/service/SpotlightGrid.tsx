import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Item = { title: string; text?: string; line?: string; items?: string[] };

/** One card with a cursor spotlight on its surface and border (the homepage bento effect). */
export function SpotlightCard({ children, className, index = 0 }: { children: React.ReactNode; className?: string; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ delay: (index % 3) * 0.07, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group/card relative overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e10]",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        "before:[background:radial-gradient(320px_circle_at_var(--mx)_var(--my),rgba(255,117,0,0.12),transparent_60%)]",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:p-px after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100",
        "after:[background:radial-gradient(240px_circle_at_var(--mx)_var(--my),rgba(255,117,0,0.85),transparent_70%)] after:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

/** Grid of spotlight cards: a number, a title, a line of text and optional item list. */
export function SpotlightGrid({ items, cols = 3, featureFirst = false }: { items: Item[]; cols?: 2 | 3; featureFirst?: boolean }) {
  return (
    <div className={cn("grid gap-3", cols === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((it, i) => (
        <SpotlightCard key={it.title} index={i} className={cn("flex flex-col p-7", featureFirst && i === 0 && "lg:col-span-2")}>
          <span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-8 text-[20px] font-medium leading-snug tracking-[-0.025em]">{it.title}</h3>
          {(it.text || it.line) && <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-400">{it.text ?? it.line}</p>}
          {it.items && (
            <ul className="mt-5 flex flex-col gap-2 border-t border-white/[0.07] pt-5">
              {it.items.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-[14px] text-zinc-300">
                  <span className="mt-[7px] size-1 shrink-0 rounded-full bg-brand" />
                  {x}
                </li>
              ))}
            </ul>
          )}
        </SpotlightCard>
      ))}
    </div>
  );
}
