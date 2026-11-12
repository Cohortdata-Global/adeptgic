import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BentoTile } from "./BentoTile";
import { RubricCard } from "./RubricCard";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { HERO_CLIENTS } from "@/data/clients";
import { cn } from "@/lib/utils";
import { bpoClip } from "@/data/bpoClips";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const TICKETS = [
  { id: "#48213", title: "Refund request", state: "Resolved" },
  { id: "#48219", title: "Order status", state: "Resolved" },
  { id: "#48224", title: "Billing dispute", state: "Escalated" },
  { id: "#48231", title: "Address change", state: "Resolved" },
  { id: "#48236", title: "Damaged item", state: "In progress" },
];

const stateTone: Record<string, string> = { Resolved: "text-emerald-400", Escalated: "text-brand", "In progress": "text-sky-400" };

/** Support queue that keeps moving: a new ticket slides in every few seconds. */
function SupportQueue() {
  const reduced = useReducedMotion();
  const [start, setStart] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setStart((s) => (s + 1) % TICKETS.length), 2800);
    return () => window.clearInterval(id);
  }, [reduced]);
  const rows = [0, 1, 2].map((k) => TICKETS[(start + k) % TICKETS.length]);
  return (
    <ul className="relative flex flex-col gap-2 text-sm">
      <AnimatePresence initial={false} mode="popLayout">
        {rows.map((t) => (
          <motion.li
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex justify-between rounded-lg bg-white/[0.04] px-3 py-2.5"
          >
            <span>
              <span className="text-zinc-500">{t.id}</span> {t.title}
            </span>
            <span className={stateTone[t.state]}>{t.state}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function Tag({ children, brand }: { children: React.ReactNode; brand?: boolean }) {
  return (
    <span className={cn("rounded-md px-2 py-1 font-mono text-[11px] uppercase", brand ? "bg-brand text-black" : "bg-black/60 text-zinc-200 backdrop-blur")}>
      {children}
    </span>
  );
}

const LINE_ONE = "The delivery team behind";
const LINE_TWO = "enterprise AI and operations.";

/** One headline line whose words rise out of a blur one after another. */
function BlurLine({ text, start, className }: { text: string; start: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className="block">
      {text.split(" ").map((word, i, all) => (
        <motion.span
          key={i}
          className={cn("inline-block pb-[0.08em]", className)}
          initial={reduced ? false : { opacity: 0, y: "35%", filter: "blur(14px)" }}
          animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
          transition={{ delay: start + i * 0.07, duration: 0.9, ease: EASE }}
        >
          {word}
          {i < all.length - 1 && "\u00a0"}
        </motion.span>
      ))}
    </span>
  );
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
});

/** Homepage hero: announcement pill, two-line headline, one bright button, and the bento rising out of an orange horizon. */
export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-20 pt-24 md:pt-24" aria-labelledby="hero-title">
      <div className="container flex min-h-[calc(100svh-12rem)] flex-col items-center justify-center pb-14 text-center md:min-h-[calc(100svh-19rem)]">
        <motion.div {...rise(0)}>
          <Link
            to="/ai-data-services"
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0b0f17] py-1.5 pl-1.5 pr-4 text-[13px] text-zinc-300 transition-colors hover:border-white/25 md:text-sm"
          >
            <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-[12px] font-medium text-brand">New</span>
            <ShimmerText>AI &amp; Data, GCC and BPO from one partner</ShimmerText>
            <ArrowUpRight className="size-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <h1 id="hero-title" className="mt-8 text-[clamp(2.4rem,5.4vw,5rem)] font-medium leading-[1.04] tracking-[-0.045em]">
          <span className="sr-only">
            {LINE_ONE} {LINE_TWO}
          </span>
          <span aria-hidden>
            <BlurLine text={LINE_ONE} start={0.1} className="text-white" />
            <BlurLine text={LINE_TWO} start={0.32} className="text-fade" />
          </span>
        </h1>

        <motion.p {...rise(0.7)} className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-zinc-400 md:text-lg">
          AI and data services, Global Capability Centres in India, and managed BPO. One partner, with quality measures agreed before the first task.
        </motion.p>

        <motion.div {...rise(0.85)} className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <Link
            to="/contact"
            className="flex h-14 items-center rounded-xl bg-gradient-to-b from-white to-zinc-300 px-8 text-base font-medium text-black shadow-[0_8px_30px_rgba(255,255,255,0.12),inset_0_-2px_0_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-0.5"
          >
            Talk to an Expert
          </Link>
          <a href="#offerings" className="group flex items-center gap-1.5 text-[15px] text-zinc-300 transition-colors hover:text-white">
            Explore Our Offerings
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </div>

      {/* bento, rising out of an orange horizon */}
      <div className="relative">
        {/* glow comes in only after the headline has landed, then breathes */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-[260px] -z-10 mx-auto h-[260px] max-w-[1260px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 1.6, ease: "easeOut" }}
        >
          <motion.div
            className="h-full w-full bg-[radial-gradient(50%_100%_at_50%_100%,rgba(255,138,38,0.3),rgba(255,117,0,0.08)_45%,transparent_72%)]"
            animate={{ opacity: [1, 0.75, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.7 }}
          />
        </motion.div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-[900px] bg-gradient-to-r from-transparent via-[#ffb066]/70 to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.05, duration: 1.2, ease: EASE }}
        />
      <div className="container grid max-w-[1300px] auto-rows-[200px] gap-3 md:grid-cols-12 md:auto-rows-[200px]">
        <BentoTile index={0} className="row-span-2 md:col-span-7">
          <LoopVideo src="/media/ai-data/ego-sink.mp4" poster="/media/ai-data/ego-sink.jpg" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute left-5 top-5 flex gap-2">
            <Tag brand>AI &amp; Data</Tag>
            <Tag>Egocentric video</Tag>
          </div>
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            <h3 className="max-w-[420px] text-2xl font-medium leading-tight tracking-[-0.03em] md:text-[30px]">Training data for AI models</h3>
            <Link to="/ai-data-services" className="flex shrink-0 items-center gap-1 rounded-lg bg-black/60 px-3 py-2 text-sm backdrop-blur hover:bg-black/80">
              Scope a pilot <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </BentoTile>

        <BentoTile index={1} className="md:col-span-5">
          <LoopVideo src="/media/ai/waveform.mp4" poster="/media/ai/waveform.jpg" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
            <h3 className="text-xl font-medium">Audio &amp; Speech Data</h3>
            <Tag>SPK_01 · 00:14.2</Tag>
          </div>
        </BentoTile>

        <BentoTile index={2} className="md:col-span-5">
          <RubricCard />
        </BentoTile>

        <BentoTile index={3} className="md:col-span-4">
          <LoopVideo src="/media/gcc/floor.mp4" poster="/media/gcc/floor.jpg" className="absolute inset-0 transition-transform duration-700 group-hover/tile:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-4 left-4 flex flex-col items-start gap-2">
            <Tag>GCC</Tag>
            <h3 className="text-xl font-medium">Your centre in Vijayawada or Hyderabad</h3>
          </div>
        </BentoTile>

        <BentoTile index={4} className="md:col-span-4">
          <LoopVideo src={bpoClip("hero").video} poster={bpoClip("hero").poster} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-4 left-4 flex flex-col items-start gap-2">
            <Tag>BPO</Tag>
            <h3 className="text-xl font-medium">Chat, email and ticket queues</h3>
          </div>
        </BentoTile>

        <BentoTile index={5} className="flex flex-col gap-3 p-5 md:col-span-4">
          <span className="flex items-center justify-between font-mono text-xs uppercase text-zinc-500">
            Support queue · today
            <span className="flex items-center gap-1.5 text-brand">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-brand" /> Live
            </span>
          </span>
          <SupportQueue />
        </BentoTile>
      </div>

      </div>

      {/* clients */}
      <motion.div {...rise(1.7)} className="container mt-14 flex flex-col items-center gap-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-600">AI &amp; data teams we work with</span>
        <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-6 md:gap-x-20">
          {HERO_CLIENTS.map((c) => (
            <li key={c.name}>
              {/* always in colour; the -dark file is the transparent version made to read on black */}
              <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} website (opens in a new tab)`} className="block">
                <img src={c.src.replace(/\.(png|svg)$/, "-dark.$1")} alt={c.name} style={{ height: c.h }} className="w-auto max-w-[220px] object-contain" />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
