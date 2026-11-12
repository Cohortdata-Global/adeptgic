import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { BlurWords, Eyebrow, HeroCtas, rise, EASE } from "./parts";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  ctas: { label: string; href: string }[];
  video: string;
  poster: string;
  /** Labels the readout cycles through, like a live model. */
  classes: { label: string; conf: number }[];
};

/**
 * "Sensor" hero: full-bleed footage under a HUD. Corner brackets frame the screen, a crosshair and readout
 * follow the cursor, and the readout cycles through detected classes.
 */
export function SensorHero({ eyebrow, title, text, ctas, video, poster, classes }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.62);
  const my = useMotionValue(0.42);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const left = useTransform(sx, (v) => `${v * 100}%`);
  const top = useTransform(sy, (v) => `${v * 100}%`);
  const [k, setK] = useState(0);
  const [pos, setPos] = useState({ x: 0.62, y: 0.42 });

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setK((n) => (n + 1) % classes.length), 1800);
    return () => window.clearInterval(id);
  }, [classes.length, reduced]);

  // Idle drift when the cursor is elsewhere, so the HUD never looks frozen.
  useEffect(() => {
    if (reduced) return undefined;
    let t = 0;
    let raf = 0;
    let idle = true;
    const el = ref.current;
    const onMove = (e: PointerEvent) => {
      const r = el!.getBoundingClientRect();
      idle = false;
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      mx.set(x);
      my.set(y);
      setPos({ x, y });
    };
    const onLeave = () => (idle = true);
    const loop = () => {
      t += 0.006;
      if (idle) {
        mx.set(0.62 + Math.sin(t) * 0.12);
        my.set(0.42 + Math.cos(t * 1.3) * 0.08);
      }
      raf = requestAnimationFrame(loop);
    };
    el?.addEventListener("pointermove", onMove);
    el?.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      el?.removeEventListener("pointermove", onMove);
      el?.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, reduced]);

  const c = classes[k];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-black" aria-labelledby="page-title">
      <LoopVideo src={video} poster={poster} className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_60%_40%,transparent,rgba(0,0,0,0.75))]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/40 to-black/30" />

      {/* corner brackets */}
      {["left-5 top-24 border-l border-t", "right-5 top-24 border-r border-t", "left-5 bottom-5 border-b border-l", "right-5 bottom-5 border-b border-r"].map((c2) => (
        <motion.span key={c2} aria-hidden className={`pointer-events-none absolute size-8 border-white/50 md:size-10 ${c2}`} initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8, ease: EASE }} />
      ))}

      {/* crosshair + readout */}
      <motion.div aria-hidden className="pointer-events-none absolute hidden md:block" style={{ left, top }}>
        <span className="absolute -left-[50vw] top-0 h-px w-[100vw] bg-white/10" />
        <span className="absolute -top-[50vh] left-0 h-[100vh] w-px bg-white/10" />
        <span className="absolute -left-10 -top-10 size-20 rounded-sm border border-brand/80">
          <span className="absolute -left-px -top-px size-2 bg-brand" />
          <span className="absolute -bottom-px -right-px size-2 bg-brand" />
        </span>
        <div className="absolute left-14 top-[-40px] min-w-[190px] rounded-md border border-white/15 bg-black/70 px-3 py-2 font-mono text-[11px] leading-5 text-zinc-300 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.span key={c.label} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }} className="block">
              <span className="text-brand">class</span> {c.label} <span className="text-zinc-500">· {c.conf.toFixed(2)}</span>
            </motion.span>
          </AnimatePresence>
          <span className="block text-zinc-500">
            x {pos.x.toFixed(3)} · y {pos.y.toFixed(3)}
          </span>
        </div>
      </motion.div>

      {/* top-right status */}
      <motion.div {...rise(0.6)} className="absolute right-6 top-28 hidden flex-col items-end gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-400 md:flex">
        <span className="flex items-center gap-2 text-zinc-200">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-red-500" /> Rec · reviewer view
        </span>
        <span>Batch 0427 · calibrated</span>
      </motion.div>

      <div className="container relative pb-16 pt-40 md:pb-20">
        <motion.div {...rise(0)}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <h1 id="page-title" className="mt-5 max-w-5xl text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.05em]">
          <BlurWords text={title} start={0.1} />
        </h1>
        <motion.p {...rise(0.75)} className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
          {text}
        </motion.p>
        <motion.div {...rise(0.9)}>
          <HeroCtas ctas={ctas} className="mt-9" />
        </motion.div>
      </div>
    </section>
  );
}
