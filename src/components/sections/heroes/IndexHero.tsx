import { motion } from "framer-motion";
import { Eyebrow, rise, EASE } from "./parts";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  word: string;
  title: string;
  text: string;
  filters: string[];
  active: number;
  onFilter: (i: number) => void;
};

/**
 * "Index" hero: one oversized outlined word that fills in letter by letter, with the page's filters
 * set right under it like a table of contents.
 */
export function IndexHero({ eyebrow, word, title, text, filters, active, onFilter }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-10 pt-32 md:pt-40" aria-labelledby="page-title">
      <div className="container">
        <motion.div {...rise(0)} className="flex items-center justify-between">
          <Eyebrow>{eyebrow}</Eyebrow>
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-zinc-600">Index · {filters.length - 1} areas</span>
        </motion.div>
        <h1 id="page-title" className="sr-only">
          {title}
        </h1>
        <div aria-hidden className="mt-6 flex overflow-hidden text-[clamp(4rem,15vw,15rem)] font-semibold leading-[0.85] tracking-[-0.07em]">
          {word.split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
              initial={{ y: "100%" }}
              animate={{ y: "0%", color: ["rgba(255,255,255,0)", "rgba(255,255,255,0)", "rgba(255,255,255,1)"] }}
              transition={{ y: { delay: 0.05 * i, duration: 0.9, ease: EASE }, color: { delay: 0.8 + 0.05 * i, duration: 0.8 } }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </div>
        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <motion.p {...rise(0.5)} className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">
              {title}
            </motion.p>
            <motion.p {...rise(0.6)} className="mt-3 max-w-2xl leading-relaxed text-zinc-400">
              {text}
            </motion.p>
          </div>
          <motion.div {...rise(0.75)} className="flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies">
            {filters.map((f, i) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => onFilter(i)}
                className={cn("relative rounded-full px-4 py-2 text-[14px] transition-colors", i === active ? "text-black" : "text-zinc-400 hover:text-white")}
              >
                {i === active && <motion.span layoutId="case-filter" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
