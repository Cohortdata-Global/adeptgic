import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { BlurWords, Eyebrow, rise, EASE } from "./parts";

type Tile = { image: string; video?: string; label: string };
type Props = { eyebrow: string; title: string; text: string; tiles: Tile[] };

/**
 * "Perspective" hero: a wall of clips and photos tilted in 3D. The wall leans toward the cursor,
 * and its columns drift up and down at different speeds.
 */
export function PerspectiveHero({ eyebrow, title, text, tiles }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const rx = useMotionValue(22);
  const ry = useMotionValue(-18);
  const srx = useSpring(rx, { stiffness: 60, damping: 18 });
  const sry = useSpring(ry, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      ry.set(-18 + x * 16);
      rx.set(22 - y * 12);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [rx, ry, reduced]);

  // Three columns, each a repeated strip so the drift loops.
  const cols = [0, 1, 2, 3].map((c) => tiles.filter((_, i) => i % 4 === c));

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-black" aria-labelledby="page-title">
      {/* the wall */}
      <div className="pointer-events-none absolute inset-0 -z-10 [perspective:1400px]">
        <motion.div
          className="absolute left-[38%] top-[-20%] grid w-[95vw] grid-cols-4 gap-4 md:left-[34%] md:w-[70vw]"
          style={{ rotateX: srx, rotateY: sry, rotateZ: -8, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          {cols.map((col, c) => (
            <div key={c} className="flex flex-col gap-4" style={{ animation: reduced ? undefined : `wall-drift ${28 + c * 6}s linear infinite ${c % 2 ? "reverse" : ""}` }}>
              {[...col, ...col].map((t, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                  {t.video ? <LoopVideo src={t.video} poster={t.image} className="absolute inset-0" /> : <img src={t.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300">{t.label}</span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="container flex min-h-[100svh] flex-col justify-center pb-20 pt-36">
        <motion.div {...rise(0)}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <h1 id="page-title" className="mt-5 max-w-3xl text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.05em]">
          <BlurWords text={title} />
        </h1>
        <motion.p {...rise(0.7)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
          {text}
        </motion.p>
        <motion.a {...rise(0.85)} href="#industry-list" className="group mt-9 flex w-fit items-center gap-2 text-[15px] text-zinc-300 hover:text-white">
          See all industries <span className="transition-transform group-hover:translate-y-0.5">↓</span>
        </motion.a>
      </div>
    </section>
  );
}
