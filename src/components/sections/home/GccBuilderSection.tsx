import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { GCC_CITIES, GCC_FUNCTIONS, GCC_GOVERNANCE, GCC_PODS, GCC_STAGE_MEDIA, GCC_STAGES, type GccCity, type GccFunctionId } from "@/data/gccBpo";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;
/** How long each stage stays up. Define gets longer so its video can play. */
const STAGE_MS = [9000, 5000, 5000, 5000];
const colorOf = (id: GccFunctionId) => GCC_FUNCTIONS.find((f) => f.id === id)!.color;
const labelOf = (id: GccFunctionId) => GCC_FUNCTIONS.find((f) => f.id === id)!.label;

/** One desk pod: four seats that light up in turn when the pod comes online. */
function Pod({ fn, on, dim, index }: { fn: GccFunctionId; on: boolean; dim: boolean; index: number }) {
  const color = colorOf(fn);
  return (
    <motion.div
      layout
      className="group/pod relative flex flex-col rounded-xl border p-2.5"
      animate={{
        opacity: on ? (dim ? 0.25 : 1) : 0.35,
        borderColor: on ? `${color}55` : "rgba(255,255,255,0.08)",
        backgroundColor: on ? `${color}12` : "rgba(255,255,255,0.015)",
      }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div className="grid flex-1 grid-cols-2 gap-1.5 sm:auto-rows-fr">
        {[0, 1, 2, 3].map((s) => (
          <motion.span
            key={s}
            className="aspect-[5/3] rounded-[5px] sm:aspect-auto sm:min-h-[44px]"
            animate={{ backgroundColor: on ? color : "rgba(255,255,255,0.06)", scale: on ? 1 : 0.86 }}
            transition={{ delay: on ? 0.08 * s + 0.03 * index : 0, duration: 0.45, ease: EASE }}
          />
        ))}
      </div>
      <span
        className={cn(
          "mt-2 block truncate font-mono text-[10px] uppercase tracking-[0.08em] transition-colors",
          on ? "text-zinc-300" : "text-zinc-700",
        )}
      >
        {on ? labelOf(fn) : "Open"}
      </span>
    </motion.div>
  );
}

/** GCC: pick a stage and watch an illustrative centre fill its floor, gain functions and governance. */
export function GccBuilderSection() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [stage, setStage] = useState(0);
  // Bumped on every click so the chosen stage restarts its timer and bar from zero, then the cycle carries on.
  const [run, setRun] = useState(0);
  const [city, setCity] = useState<GccCity>("Hyderabad");
  const [focus, setFocus] = useState<GccFunctionId | null>(null);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const id = window.setTimeout(() => setStage((s) => (s + 1) % GCC_STAGES.length), STAGE_MS[stage]);
    return () => window.clearTimeout(id);
  }, [stage, run, inView, reduced]);

  const live = GCC_PODS.filter((p) => p.stage <= stage);
  const liveFns = GCC_FUNCTIONS.filter((f) => live.some((p) => p.fn === f.id));
  const media = GCC_STAGE_MEDIA[stage];
  const define = stage === 0;

  return (
    <section ref={ref} className="container pt-24 md:pt-40" aria-labelledby="gcc-title">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[12px] uppercase text-brand">GCC Services</span>
          <h2 id="gcc-title" className="mt-4 text-[clamp(2.6rem,5.6vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.055em]">
            Your centre in India,
            <br />
            <span className="text-zinc-600">built in stages.</span>
          </h2>
        </div>
        <p className="max-w-[420px] leading-relaxed text-zinc-500">
          Define what the centre will own, build the team, and establish governance and reporting as operations scale. Pick a stage to see it grow.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
        {/* stages */}
        <ol className="flex flex-col gap-2">
          {GCC_STAGES.map((s, i) => {
            const on = i === stage;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => {
                    setStage(i);
                    setRun((r) => r + 1);
                  }}
                  aria-pressed={on}
                  className={cn(
                    "relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300",
                    on ? "border-white/15 bg-white/[0.05]" : "border-white/[0.06] hover:bg-white/[0.03]",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-7 place-items-center rounded-full border font-mono text-[11px] transition-colors",
                        i < stage ? "border-brand bg-brand text-black" : on ? "border-brand text-brand" : "border-white/15 text-zinc-500",
                      )}
                    >
                      {i < stage ? <Check className="size-3.5" /> : `0${i + 1}`}
                    </span>
                    <span className={cn("text-lg font-medium tracking-[-0.02em]", on ? "text-white" : "text-zinc-400")}>{s.title}</span>
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden pl-10 text-[14.5px] leading-relaxed text-zinc-400"
                      >
                        <span className="block pt-2">{s.text}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {on && !reduced && (
                    <motion.span
                      key={`${stage}-${run}-${inView}`}
                      aria-hidden
                      className="absolute bottom-0 left-0 h-0.5 bg-brand"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: STAGE_MS[stage] / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
          <Link to="/gcc-services" className="group mt-3 inline-flex items-center gap-1.5 px-1 text-sm text-zinc-300 hover:text-white">
            Explore GCC Services
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </ol>

        {/* the centre */}
        <div className="relative min-h-[620px] overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0e]">
          <AnimatePresence mode="sync">
            <motion.div
              key={stage}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: define ? 1.12 : 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.9 }, scale: { duration: STAGE_MS[stage] / 1000 + 1, ease: [0.25, 0.1, 0.25, 1] } }}
            >
              <LoopVideo src={media.video} poster={media.poster} className={cn("absolute inset-0 transition-opacity duration-700", define ? "opacity-100" : "opacity-45")} />
            </motion.div>
          </AnimatePresence>
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-[#0c0c0e]/55 via-[#0c0c0e]/75 to-[#0c0c0e]/95"
            animate={{ opacity: define ? 0 : 1 }}
            transition={{ duration: 0.7 }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
            animate={{ opacity: define ? 1 : 0 }}
            transition={{ duration: 0.7 }}
          />

          <motion.div
            className="relative flex h-full flex-col gap-6 p-5 md:p-7"
            animate={{ opacity: define ? 0 : 1, y: define ? 12 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ pointerEvents: define ? "none" : "auto" }}
            aria-hidden={define}
          >
            {/* top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex rounded-full border border-white/10 bg-black/60 p-1" role="group" aria-label="Choose a city">
                {GCC_CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCity(c)}
                    aria-pressed={city === c}
                    className={cn("relative rounded-full px-4 py-1.5 text-[13px] transition-colors", city === c ? "text-black" : "text-zinc-400 hover:text-white")}
                  >
                    {city === c && <motion.span layoutId="gcc-city" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                Floor plan · {city} · illustrative
              </span>
            </div>

            <div className="grid flex-1 gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
              {/* floor */}
              <div className="flex flex-col gap-4">
                <div className="grid flex-1 grid-cols-3 content-start gap-2.5 sm:auto-rows-fr sm:grid-cols-5 sm:content-stretch">
                  {GCC_PODS.map((p, i) => (
                    <Pod key={i} index={i} fn={p.fn} on={p.stage <= stage} dim={focus !== null && p.fn !== focus} />
                  ))}
                </div>
                {/* legend */}
                <div className="flex flex-wrap gap-2">
                  {GCC_FUNCTIONS.map((f) => {
                    const active = liveFns.some((l) => l.id === f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        disabled={!active}
                        onMouseEnter={() => setFocus(f.id)}
                        onMouseLeave={() => setFocus(null)}
                        onFocus={() => setFocus(f.id)}
                        onBlur={() => setFocus(null)}
                        className={cn(
                          "flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] transition-all",
                          active ? "border-white/15 text-zinc-200 hover:border-white/40" : "border-white/[0.05] text-zinc-700",
                        )}
                      >
                        <span className="size-2 rounded-full" style={{ backgroundColor: active ? f.color : "#3f3f46" }} />
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* what the centre owns + governance */}
              <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-black/60 p-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">The centre owns</span>
                  <ul className="mt-3 flex flex-col gap-2 text-[13.5px]">
                    <AnimatePresence initial={false}>
                      {liveFns.map((f) => (
                        <motion.li
                          key={f.id}
                          layout
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="flex items-center gap-2 text-zinc-200"
                        >
                          <span className="size-1.5 rounded-full" style={{ backgroundColor: f.color }} />
                          {f.label}
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
                <div className="border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Governance</span>
                  <ul className="mt-3 flex flex-col gap-2 text-[13.5px]">
                    {GCC_GOVERNANCE.map((g, i) => {
                      const on = stage >= 2 || (stage === 1 && i === 0);
                      return (
                        <li key={g} className={cn("flex items-center gap-2 transition-colors duration-500", on ? "text-zinc-200" : "text-zinc-700")}>
                          <motion.span
                            className="grid size-4 place-items-center rounded-full border"
                            animate={{ borderColor: on ? "#ff7500" : "rgba(255,255,255,0.1)", backgroundColor: on ? "#ff7500" : "rgba(0,0,0,0)" }}
                            transition={{ delay: on ? i * 0.12 : 0, duration: 0.35 }}
                          >
                            {on && <Check className="size-2.5 text-black" />}
                          </motion.span>
                          {g}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="mt-auto border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Pods live</span>
                  <div className="mt-2 flex items-baseline gap-1">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={live.length}
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -16, opacity: 0 }}
                        className="text-4xl font-medium tracking-[-0.04em]"
                      >
                        {live.length}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-zinc-500">/ {GCC_PODS.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Define: just the footage and a short line on what happens first */}
          <AnimatePresence>
            {define && (
              <motion.div
                key="define"
                className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:p-10"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: 0.25, duration: 0.7, ease: EASE }}
              >
                <span className="flex w-fit items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-brand">
                  <span className="size-1.5 animate-pulse-dot rounded-full bg-brand" /> Stage 01 · Define
                </span>
                <h3 className="max-w-xl text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.02] tracking-[-0.045em]">
                  Decide what the centre will own, before anyone is hired.
                </h3>
                <p className="max-w-lg text-[15px] leading-relaxed text-zinc-300">
                  We agree the functions, roles, reporting lines and how success is measured. Then the floor starts to fill.
                </p>
                <div className="flex flex-wrap gap-2 text-[12.5px]">
                  {["Functions in scope", "Roles and reporting", "Success measures"].map((t) => (
                    <span key={t} className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-zinc-200 backdrop-blur-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
