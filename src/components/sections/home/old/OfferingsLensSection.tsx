import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { OFFERINGS } from "@/data/offerings";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const CYCLE_MS = 6000;

/** What the round lens shows for each pillar. */
const LENS = [
  { video: "/media/ai/pointcloud-person.mp4", poster: "/media/ai/pointcloud-person.jpg", fig: "Fig. 01 · Point cloud, human-labelled" },
  { video: "/media/gcc/rows.mp4", poster: "/media/gcc/rows.jpg", fig: "Fig. 02 · A dedicated delivery floor" },
  { video: "/media/company/bpo-floor.mp4", poster: "/media/company/bpo-floor.jpg", fig: "Fig. 03 · Chat, email and ticket queues" },
];

/** Offerings as a list beside a round video lens: the lens opens as you scroll in and changes with the active pillar. */
export function OfferingsLensSection() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Lens opens from a small circle to full size as the section scrolls into view.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "center center"] });
  const radius = useTransform(scrollYProgress, [0, 1], [18, 46]);
  const clipPath = useTransform(radius, (r) => `circle(${reduced ? 46 : r}% at 50% 50%)`);

  useEffect(() => {
    if (reduced || paused || !inView) return undefined;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % OFFERINGS.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, inView, reduced]);

  return (
    <section ref={sectionRef} className="container pb-10 pt-4 md:pb-16" aria-labelledby="lens-title">
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
        {/* lens */}
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e10] md:aspect-auto md:h-[640px]">
          <motion.div className="absolute inset-0" style={{ clipPath }}>
            {LENS.map((l, i) => (
              <motion.div
                key={l.video}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.08 }}
                transition={{ duration: 1, ease: EASE }}
              >
                <LoopVideo src={l.video} poster={l.poster} className="absolute inset-0" />
              </motion.div>
            ))}
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="absolute left-5 top-5 z-10 font-mono text-[12px] uppercase text-zinc-500"
            >
              {LENS[active].fig}
            </motion.span>
          </AnimatePresence>
          <span className="absolute bottom-5 right-5 z-10 font-mono text-[12px] text-zinc-600">
            0{active + 1} / 0{OFFERINGS.length}
          </span>
        </div>

        {/* list */}
        <div className="flex flex-col" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <span id="lens-title" className="mb-5 font-mono text-[12px] uppercase text-zinc-500">
            Our offerings
          </span>
          {OFFERINGS.map((o, i) => {
            const on = i === active;
            return (
              <div
                key={o.id}
                className={cn("relative border-t border-white/15 py-6 md:py-7", i === OFFERINGS.length - 1 && "border-b")}
                onMouseEnter={() => setActive(i)}
              >
                {/* progress line along the top border */}
                {on && !reduced && (
                  <motion.span
                    key={`${active}-${paused}`}
                    aria-hidden
                    className="absolute left-0 top-[-1px] h-px origin-left bg-brand"
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : CYCLE_MS / 1000, ease: "linear" }}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={on}
                  className="flex w-full items-baseline justify-between gap-6 text-left"
                >
                  <h3
                    className={cn(
                      "text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.045em] transition-colors duration-500",
                      on ? "text-white" : "text-zinc-600 hover:text-zinc-400",
                    )}
                  >
                    {o.label.replace("Operations", "Ops")}
                  </h3>
                  <span className={cn("font-mono text-sm transition-colors", on ? "text-brand" : "text-zinc-600")}>{o.number}</span>
                </button>

                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">{o.text}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {o.services.map((s, k) => (
                          <motion.span
                            key={s}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + k * 0.05, duration: 0.4 }}
                            className="rounded-full border border-white/20 px-3 py-1.5 text-[13px] text-zinc-200"
                          >
                            {s}
                          </motion.span>
                        ))}
                      </div>
                      <Link to={o.cta.href} className="group mt-6 inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white">
                        {o.cta.label}
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
