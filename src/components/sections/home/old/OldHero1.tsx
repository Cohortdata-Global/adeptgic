// Previous homepage hero (3D Adept mark + vaporizing headline). Kept for reference; not used on any page.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AdeptMark } from "@/components/three/AdeptMark";
import { RotatingBadge } from "@/components/motion/RotatingBadge";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { OFFERINGS } from "@/data/offerings";
import { OFFICES } from "@/data/offices";
import { useLocalTime } from "@/hooks/useLocalTime";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;

// Both lines show together and dissolve and re-form at the same moment.
const LINE_ONE = ["Local innovation."];
const LINE_TWO = ["Global impact."];
const TIMING = { vaporizeDuration: 2, fadeInDuration: 1.2, waitDuration: 3 };

/** Headline size follows the screen width: 36px on phones up to 84px on large screens. */
function useHeadlineSize() {
  const get = () => Math.round(Math.min(84, Math.max(36, window.innerWidth * 0.058)));
  const [size, setSize] = useState(get);
  useEffect(() => {
    const onResize = () => setSize(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

function CityTime({ city, tz }: { city: string; tz: string }) {
  const { time, onShift } = useLocalTime(tz);
  return (
    <li className="flex items-center justify-end gap-3">
      <span className="text-zinc-500">{city}</span>
      <span className={cn("tabular-nums", onShift ? "text-brand" : "text-zinc-300")}>{time}</span>
      <span className={cn("size-1.5 rounded-full", onShift ? "animate-pulse-dot bg-brand" : "bg-zinc-700")} />
    </li>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
});

export function OldHero1() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const size = useHeadlineSize();
  // Stable font object: the effect rebuilds its particles whenever this changes.
  const font = useMemo(() => ({ fontFamily: '"Geist Variable", system-ui, sans-serif', fontSize: `${size}px`, fontWeight: 300 }), [size]);
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${sx}% ${sy}%, rgba(255,117,0,0.10), transparent 60%)`;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width) * 100);
      my.set(((e.clientY - r.top) / r.height) * 100);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [mx, my, reduced]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      {/* atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(70%_60%_at_50%_30%,#17120d_0%,#060607_72%)]" />
      <motion.div aria-hidden className="absolute inset-0 -z-20" style={{ background: glow }} />
      <div aria-hidden className="absolute inset-0 -z-10 hidden md:block">
        <div className="container grid h-full grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn("border-l border-white/[0.035]", i === 3 && "border-r")} />
          ))}
        </div>
      </div>
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1.6, ease: EASE }}
      >
        <AdeptMark />
      </motion.div>
      <div aria-hidden className="grain pointer-events-none absolute inset-0 z-10" />

      {/* top meta row */}
      <div className="container relative z-20 hidden justify-between pt-28 font-mono text-[11px] uppercase tracking-[0.14em] md:flex">
        <motion.ol {...fade(1.1)} className="flex flex-col gap-1.5">
          {OFFERINGS.map((o) => (
            <li key={o.id}>
              <Link to={o.cta.href} className="group flex items-center gap-3 text-zinc-400 transition-colors hover:text-white">
                <span className="text-zinc-600 group-hover:text-brand">{o.number}</span>
                {o.label}
              </Link>
            </li>
          ))}
        </motion.ol>
        <motion.ul {...fade(1.2)} className="flex flex-col gap-1.5">
          <CityTime city="Irving" tz={OFFICES[0].timeZone} />
          <CityTime city="Mississauga" tz={OFFICES[1].timeZone} />
          <CityTime city="Vijayawada" tz={OFFICES[2].timeZone} />
          <CityTime city="Hyderabad" tz={OFFICES[3].timeZone} />
        </motion.ul>
      </div>

      {/* headline */}
      <div className="container relative z-20 mt-auto pb-6 pt-[46svh] md:pt-0">
        <h1 id="hero-title" className="sr-only">
          Local innovation. Global impact.
        </h1>
        {reduced ? (
          <p aria-hidden className="text-silver text-center font-light leading-[1.05] tracking-[-0.05em]" style={{ fontSize: size }}>
            Local innovation.
            <br />
            Global impact.
          </p>
        ) : (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="flex w-full flex-col"
          >
            <div style={{ height: Math.round(size * 1.08) }}>
              <VaporizeTextCycle
                texts={LINE_ONE}
                font={font}
                color="rgb(240, 240, 243)"
                spread={5}
                density={6}
                animation={TIMING}
                direction="left-to-right"
                alignment="center"
                tag={Tag.P}
              />
            </div>
            <div style={{ height: Math.round(size * 1.08) }}>
              <VaporizeTextCycle
                texts={LINE_TWO}
                font={font}
                color="rgb(186, 186, 194)"
                spread={5}
                density={6}
                animation={TIMING}
                direction="left-to-right"
                alignment="center"
                tag={Tag.P}
              />
            </div>
          </motion.div>
        )}
        <motion.p {...fade(0.9)} className="mt-3 text-center font-mono text-[9.5px] uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-[0.22em] md:text-xs">
          <ShimmerText className="hidden sm:inline">AI &amp; Data Services · GCC Services · BPO &amp; Managed Operations</ShimmerText>
          <ShimmerText className="sm:hidden">AI &amp; Data · GCC · BPO</ShimmerText>
        </motion.p>

        <div className="mt-8 grid items-end gap-8 border-t border-white/10 pt-6 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto_auto]">
          <motion.p {...fade(1.3)} className="max-w-md text-[15px] leading-relaxed text-zinc-400">
            AI and data services, GCC delivery, and managed operations. Adept GIC prepares data for AI, builds and runs centres in India, and operates customer and back-office workflows.
          </motion.p>
          <motion.div {...fade(1.4)} className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group flex h-12 items-center gap-2 rounded-full bg-zinc-100 pl-5 pr-1.5 text-[15px] font-medium text-black transition-colors hover:bg-white"
            >
              Talk to an Expert
              <span className="grid size-9 place-items-center rounded-full bg-brand transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
            <a href="#offerings" className="flex h-12 items-center rounded-full border border-white/15 px-5 text-[15px] transition-colors hover:bg-white/5">
              Explore Our Offerings
            </a>
          </motion.div>
          <motion.div {...fade(1.5)} className="hidden md:block">
            <RotatingBadge text="Scroll to explore · Adept GIC · " href="#offerings" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
