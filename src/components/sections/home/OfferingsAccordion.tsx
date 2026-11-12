import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { OFFERINGS } from "@/data/offerings";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

const CYCLE_MS = 6000;

/** Our Offerings: an accordion that opens the next pillar every 6 seconds. Hover or the 01/02/03 buttons take over. */
export function OfferingsAccordion() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || !inView || reduced) return undefined;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % OFFERINGS.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, inView, reduced]);

  return (
    <section ref={ref} id="offerings" className="scroll-mt-24 px-4 py-24 md:px-10 md:py-36" aria-labelledby="offerings-title">
      <div className="mx-auto mb-8 flex max-w-[1360px] items-end justify-between gap-6 md:mb-10 md:px-10">
        <h2 id="offerings-title" className="text-[clamp(2.75rem,6vw,4.75rem)] font-medium leading-[0.95] tracking-[-0.055em]">
          Our <span className="font-mono font-normal tracking-[-0.07em] text-brand">offerings.</span>
        </h2>
        <div className="hidden gap-2 md:flex" role="tablist" aria-label="Offerings">
          {OFFERINGS.map((o, i) => (
            <button
              key={o.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={o.label}
              onClick={() => setActive(i)}
              className={cn(
                "size-11 rounded-full font-mono text-xs transition-colors",
                i === active ? "bg-brand text-black" : "border border-white/20 text-zinc-400 hover:text-white",
              )}
            >
              {o.number}
            </button>
          ))}
        </div>
      </div>

      <div
        className="mx-auto flex max-w-[1360px] flex-col gap-3 md:h-[660px] md:flex-row"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {OFFERINGS.map((o, i) => {
          const on = i === active;
          return (
            <motion.article
              key={o.id}
              layout
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              transition={{ layout: { duration: 0.8, ease: [0.7, 0, 0.2, 1] } }}
              className={cn(
                "relative min-w-0 cursor-pointer overflow-hidden rounded-3xl",
                on ? "h-[560px] md:h-auto md:flex-[5]" : "h-28 md:h-auto md:flex-1",
              )}
            >
              <LoopVideo
                src={o.video}
                poster={o.poster}
                className={cn("absolute inset-0 transition-[filter] duration-700", !on && "brightness-50 grayscale-[0.7]")}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/10" />

              <AnimatePresence mode="wait">
                {on ? (
                  <motion.div
                    key="open"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                    className="absolute inset-6 flex max-w-[520px] flex-col gap-4 md:inset-11"
                  >
                    <span className="font-mono text-xs text-brand">
                      {o.number} · {o.label}
                    </span>
                    <h3 className="text-balance text-3xl font-medium leading-none tracking-[-0.045em] md:text-5xl">{o.title}</h3>
                    <p className="text-[15px] leading-relaxed text-zinc-300 md:text-base">{o.text}</p>
                    <ul className="mt-auto grid grid-cols-2 gap-x-5 gap-y-2 text-[13px] md:text-sm">
                      {o.services.map((s, k) => (
                        <motion.li
                          key={s}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.45 + k * 0.06 }}
                          className="border-t border-white/20 pt-2"
                        >
                          {s}
                        </motion.li>
                      ))}
                    </ul>
                    <Link to={o.cta.href} className="group flex w-fit items-center gap-2 text-[15px] text-brand" onClick={(e) => e.stopPropagation()}>
                      {o.cta.label}
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                    <div className="h-0.5 overflow-hidden bg-white/15">
                      <motion.div
                        key={`${active}-${paused}`}
                        className="h-full origin-left bg-brand"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused || reduced ? 0 : 1 }}
                        transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                    <span className="absolute left-6 top-6 font-mono text-xs text-zinc-300">{o.number}</span>
                    <span className="absolute bottom-6 left-14 whitespace-nowrap text-2xl font-medium tracking-[-0.035em] md:bottom-8 md:left-6 md:rotate-180 md:text-[40px] md:[writing-mode:vertical-rl]">
                      {o.label}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
