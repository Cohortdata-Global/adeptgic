import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Pause, Play } from "lucide-react";
import { EPISODES } from "@/data/physicalAi";
import { cn } from "@/lib/utils";

/**
 * Hero demo: an episode review console. The clip plays with its action timeline underneath;
 * segments light up as they play, QA checks tick off, and the reviewer can scrub or switch episodes.
 * Each episode plays once, then the next one loads.
 */
export function EpisodeDemo() {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.25 });
  const [ep, setEp] = useState(0);
  const [t, setT] = useState(0);
  const [paused, setPaused] = useState(false);
  const e = EPISODES[ep];
  const dur = e.segments[e.segments.length - 1].to;
  const p = Math.min(1, t / dur);
  const seg = Math.max(0, e.segments.findIndex((s) => t >= s.from && t < s.to));
  const done = Math.floor(p * e.checks.length + 0.001);

  // Follow the clip's time smoothly, only while on screen.
  useEffect(() => {
    if (!inView) return undefined;
    let raf = 0;
    const loop = () => {
      const v = video.current;
      if (v) setT(v.currentTime);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  // Play only while visible and not paused by the reviewer.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView && !paused && !reduced) v.play().catch(() => undefined);
    else v.pause();
  }, [inView, paused, reduced, ep]);

  const seek = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    const v = video.current;
    if (!r || !v) return;
    v.currentTime = Math.max(0, Math.min(dur - 0.05, ((clientX - r.left) / r.width) * dur));
  };

  const fmt = (s: number) => `00:${String(Math.floor(s)).padStart(2, "0")}.${String(Math.floor((s % 1) * 10))}`;

  return (
    <div ref={wrap} className="flex flex-col gap-3 p-3 md:p-4">
      {/* episode tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Episodes">
        {EPISODES.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === ep}
            onClick={() => {
              setEp(i);
              setPaused(false);
            }}
            className={cn("rounded-full border px-3 py-1 text-[12.5px] transition-colors", i === ep ? "border-white bg-white text-black" : "border-white/15 text-zinc-400 hover:text-white")}
          >
            {x.label}
          </button>
        ))}
      </div>

      {/* viewer */}
      <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
        <video
          key={e.id}
          ref={video}
          src={e.media.video}
          poster={e.media.image}
          muted
          playsInline
          preload="metadata"
          onEnded={() => setEp((i) => (i + 1) % EPISODES.length)}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label={`${e.label} episode`}
        />
        {/* HUD */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute left-2 top-2 size-4 border-l border-t border-brand/80" />
          <span className="absolute right-2 top-2 size-4 border-r border-t border-brand/80" />
          <span className="absolute bottom-2 left-2 size-4 border-b border-l border-brand/80" />
          <span className="absolute bottom-2 right-2 size-4 border-b border-r border-brand/80" />
          <span className="absolute left-4 top-3 flex max-w-[calc(100%-6.5rem)] items-center gap-1.5 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-200">
            <span className={cn("size-1.5 shrink-0 rounded-full", paused ? "bg-zinc-500" : "animate-pulse bg-red-500")} />
            <span className="truncate">
              EP-{String(4120 + ep).padStart(5, "0")} · {e.kind}
            </span>
          </span>
          <span className="absolute right-4 top-3 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 [font-variant-numeric:tabular-nums]">{fmt(t)}</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={`${e.id}-${seg}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="absolute bottom-4 left-4 rounded-md border border-brand/50 bg-black/70 px-2 py-1 font-mono text-[11px] text-brand backdrop-blur"
            >
              action: {e.segments[seg].label.toLowerCase()}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* timeline */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setPaused((x) => !x)}
          aria-label={paused ? "Play episode" : "Pause episode"}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-black transition-transform hover:scale-105"
        >
          {paused ? <Play className="size-3.5 translate-x-px" /> : <Pause className="size-3.5" />}
        </button>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Episode timeline"
          aria-valuemin={0}
          aria-valuemax={Math.round(dur)}
          aria-valuenow={Math.round(t)}
          onPointerDown={(ev) => {
            ev.currentTarget.setPointerCapture(ev.pointerId);
            seek(ev.clientX);
          }}
          onPointerMove={(ev) => ev.buttons === 1 && seek(ev.clientX)}
          onKeyDown={(ev) => {
            const v = video.current;
            if (!v) return;
            if (ev.key === "ArrowRight") v.currentTime = Math.min(dur - 0.05, v.currentTime + 0.5);
            if (ev.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 0.5);
          }}
          className="relative flex h-9 flex-1 cursor-pointer touch-none gap-[3px] rounded-lg"
        >
          {e.segments.map((s, i) => (
            <span
              key={s.label}
              className={cn(
                "relative flex items-center justify-center overflow-hidden rounded-md border text-[10.5px] transition-colors duration-300",
                i === seg ? "border-brand/60 bg-brand/15 text-brand" : t >= s.to ? "border-white/10 bg-white/[0.06] text-zinc-300" : "border-white/[0.07] text-zinc-600",
              )}
              style={{ flexGrow: s.to - s.from, flexBasis: 0 }}
            >
              <span className="truncate px-1">{s.label}</span>
            </span>
          ))}
          <span aria-hidden className="pointer-events-none absolute inset-y-[-3px] w-0.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" style={{ left: `${p * 100}%` }} />
        </div>
      </div>

      {/* QA checks */}
      <ul className="grid grid-cols-2 gap-1.5">
        {e.checks.map((c, i) => (
          <li key={c} className={cn("flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] transition-colors duration-300", i < done ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-100" : "border-white/[0.07] text-zinc-500")}>
            <span className={cn("grid size-4 shrink-0 place-items-center rounded-full border", i < done ? "border-emerald-400 bg-emerald-400 text-black" : "border-white/20")}>
              {i < done && <Check className="size-2.5" strokeWidth={3} />}
            </span>
            <span className="truncate">{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
