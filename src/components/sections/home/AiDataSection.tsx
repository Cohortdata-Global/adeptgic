import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, AudioLines, Check, Glasses, ScanFace, Video } from "lucide-react";
import { AI_DATA_TABS, type AiDataTab } from "@/data/aiData";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { FaceLandmarkerDemo } from "./FaceLandmarkerDemo";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const ICONS = { face: ScanFace, voice: AudioLines, ego: Glasses, tasks: Video } as const;

/** Labels that appear over a clip one after another, like a live readout. */
function Cues({ cues }: { cues: string[] }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? cues.length : 1);
  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setN((k) => (k >= cues.length ? 1 : k + 1)), 1600);
    return () => window.clearInterval(id);
  }, [cues.length, reduced]);
  return (
    <div className="absolute bottom-4 left-4 flex max-w-[85%] flex-col items-start gap-1.5">
      <AnimatePresence initial={false}>
        {cues.slice(0, n).map((c) => (
          <motion.span
            key={c}
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="rounded-md bg-black/70 px-2.5 py-1 font-mono text-[12px] text-zinc-100"
          >
            <span className="mr-2 text-brand">▸</span>
            {c}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

/** A dataset tab: the clip with a live readout, and what we collect and deliver. */
function DatasetPanel({ t }: { t: AiDataTab }) {
  if (!t.video) return null;
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10]">
        <LoopVideo src={t.video.src} poster={t.video.poster} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[12px] text-zinc-300">{t.video.fig}</span>
        {t.cues && <Cues key={t.id} cues={t.cues} />}
      </div>
      <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.02] p-5">
        <div>
          <span className="text-[15px] font-medium">{t.title}</span>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-500">{t.text}</p>
        </div>
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">What we collect</span>
          <ul className="mt-3 flex flex-col gap-2.5 text-[14px] text-zinc-200">
            {t.collect?.map((c, i) => (
              <motion.li key={c} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                {c}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="mt-auto border-t border-white/[0.08] pt-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Delivered with</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.delivered?.map((d) => (
              <span key={d} className="rounded-full border border-white/15 px-3 py-1.5 text-[12.5px] text-zinc-300">
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** AI training data: four kinds of data we collect, starting with a live face landmarker demo. */
/** How long each tab stays up before moving on. The face demo gets longer. */
const TAB_MS = [11000, 7000, 7000, 7000];

export function AiDataSection() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState(0);
  // Bumped on click so the chosen tab restarts its timer, like the GCC stages.
  const [run, setRun] = useState(0);
  // The cycle holds while someone is using their own camera.
  const [live, setLive] = useState(false);
  const onLiveChange = useCallback((v: boolean) => setLive(v), []);
  const t = AI_DATA_TABS[active];
  const cycling = !reduced && inView && !live;

  useEffect(() => {
    if (!cycling) return undefined;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % AI_DATA_TABS.length), TAB_MS[active]);
    return () => window.clearTimeout(id);
  }, [active, run, cycling]);

  return (
    <section ref={ref} className="container pt-24 md:pt-40" aria-labelledby="aidata-title">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[12px] uppercase text-brand">AI &amp; Data Services</span>
          <h2 id="aidata-title" className="mt-4 text-[clamp(2.6rem,5.6vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.055em]">
            Training data,
            <br />
            <span className="text-zinc-600">collected for your models.</span>
          </h2>
        </div>
        <p className="max-w-[420px] leading-relaxed text-zinc-500">
          Face, first-person video, task demonstrations and voice, collected with consent and prepared to your specification. Try the face model below, on our clip or your own camera.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Kinds of training data">
        {AI_DATA_TABS.map((tab, i) => {
          const Icon = ICONS[tab.id];
          const on = i === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setActive(i);
                setRun((r) => r + 1);
              }}
              className={cn("relative flex items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-[14px] transition-colors", on ? "text-black" : "text-zinc-400 hover:text-white")}
            >
              {on && <motion.span layoutId="aidata-tab" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <Icon className="relative size-4" />
              <span className="relative">{tab.tab}</span>
              {on && cycling && (
                <motion.span
                  key={`${active}-${run}`}
                  aria-hidden
                  className="absolute bottom-0 left-0 h-[3px] bg-brand"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: TAB_MS[active] / 1000, ease: "linear" }}
                />
              )}
            </button>
          );
        })}
        <Link to="/ai-data-services" className="group ml-auto hidden items-center gap-1.5 self-center text-sm text-zinc-300 hover:text-white md:inline-flex">
          Explore AI &amp; Data Services
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={t.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE }}>
          {t.id === "face" ? <FaceLandmarkerDemo onLiveChange={onLiveChange} /> : <DatasetPanel t={t} />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
