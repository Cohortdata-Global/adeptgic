import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHead } from "@/components/sections/heroes/parts";
import { cn } from "@/lib/utils";

export type Step = { title: string; text: string; image: string; detail?: string[] };

/** Scroll story: steps scroll on the right while the matching photo stays pinned on the left. */
export function ProcessRail({ id, eyebrow, lines, side, steps }: { id: string; eyebrow: string; lines: [string, string]; side?: string; steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="container pt-24 md:pt-36" aria-labelledby={id}>
      <SectionHead id={id} eyebrow={eyebrow} lines={lines} side={side} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-[28px] border border-white/10 bg-zinc-900">
            <AnimatePresence initial={false}>
              <motion.img
                key={active}
                src={steps[active].image}
                alt=""
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <span className="text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.06em] text-brand">{String(active + 1).padStart(2, "0")}</span>
              <span className="flex gap-1.5 pb-3">
                {steps.map((_, i) => (
                  <span key={i} className={cn("h-1 rounded-full transition-all duration-500", i === active ? "w-8 bg-brand" : "w-3 bg-white/25")} />
                ))}
              </span>
            </div>
          </div>
        </div>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={cn("flex flex-col justify-center border-t border-white/10 py-10 transition-opacity duration-500 lg:min-h-[56vh]", i === active ? "lg:opacity-100" : "lg:opacity-35")}
            >
              <img src={s.image} alt="" loading="lazy" className="mb-6 aspect-[16/10] w-full rounded-2xl border border-white/10 object-cover lg:hidden" />
              <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-brand">Step {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.05] tracking-[-0.04em]">{s.title}</h3>
              <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-zinc-400">{s.text}</p>
              {s.detail && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.detail.map((d) => (
                    <li key={d} className="rounded-full border border-white/12 px-3 py-1.5 text-[13px] text-zinc-300">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
