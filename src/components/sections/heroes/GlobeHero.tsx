import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { OFFICES } from "@/data/offices";
import { BlurWords, Eyebrow, HeroCtas, rise, EASE } from "./parts";

type Props = { eyebrow: string; title: string; text: string; ctas: { label: string; href: string }[] };

// Office pins (lat, lon) in the same order as OFFICES.
const PINS: [number, number][] = [
  [32.81, -96.95], // Irving, TX
  [43.59, -79.64], // Mississauga, ON
  [16.48, 80.69], // Vijayawada
  [17.43, 78.4], // Hyderabad
];

/** Dotted globe on a canvas: spins slowly, with office pins and arcs between North America and India. */
function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let raf = 0;
    let visible = true;
    const resize = () => {
      w = canvas.clientWidth;
      canvas.width = w * dpr;
      canvas.height = w * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    // Fibonacci sphere of dots.
    const N = 1800;
    const pts: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    const ll = (lat: number, lon: number): [number, number, number] => {
      const p = (lat * Math.PI) / 180;
      const l = (lon * Math.PI) / 180;
      return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
    };
    const pins = PINS.map(([a, b]) => ll(a, b));
    const tilt = 0.38;
    let rot = -0.9;

    const project = ([x, y, z]: [number, number, number]) => {
      const cr = Math.cos(rot), sr = Math.sin(rot);
      const x1 = x * cr + z * sr;
      const z1 = -x * sr + z * cr;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const y2 = y * ct - z1 * st;
      const z2 = y * st + z1 * ct;
      const R = w * 0.44;
      return { x: w / 2 + x1 * R, y: w / 2 - y2 * R, z: z2 };
    };

    const slerp = (a: number[], b: number[], t: number): [number, number, number] => {
      const d = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
      const s = Math.sin(d) || 1;
      const k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s;
      const lift = 1 + Math.sin(Math.PI * t) * 0.18;
      return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
    };

    let t0 = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const dt = now - t0;
      t0 = now;
      if (!reduced) rot += dt * 0.00009;
      ctx.clearRect(0, 0, w, w);
      // glow
      const g = ctx.createRadialGradient(w / 2, w / 2, w * 0.3, w / 2, w / 2, w * 0.5);
      g.addColorStop(0, "rgba(255,117,0,0.0)");
      g.addColorStop(1, "rgba(255,117,0,0.10)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(w / 2, w / 2, w * 0.47, 0, Math.PI * 2);
      ctx.fill();
      for (const p of pts) {
        const q = project(p);
        if (q.z < -0.05) continue;
        ctx.fillStyle = `rgba(255,255,255,${0.14 + q.z * 0.6})`;
        const d = 1.2 + q.z * 1.1;
        ctx.fillRect(q.x - d / 2, q.y - d / 2, d, d);
      }
      // arcs from each North America office to each India office
      const phase = (now / 2600) % 1;
      for (const a of [0, 1]) for (const b of [2, 3]) {
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 60; s++) {
          const q = project(slerp(pins[a], pins[b], s / 60));
          if (q.z < -0.1) { started = false; continue; }
          if (!started) { ctx.moveTo(q.x, q.y); started = true; } else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = "rgba(255,138,38,0.35)";
        ctx.lineWidth = 1;
        ctx.stroke();
        const m = project(slerp(pins[a], pins[b], (phase + a * 0.3 + b * 0.17) % 1));
        if (m.z > -0.1) {
          ctx.fillStyle = "#ffb066";
          ctx.beginPath();
          ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (const p of pins) {
        const q = project(p);
        if (q.z < 0) continue;
        ctx.fillStyle = "#ff7500";
        ctx.beginPath();
        ctx.arc(q.x, q.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(255,117,0,${0.5 - ((now / 1500) % 1) * 0.5})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 4 + ((now / 1500) % 1) * 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden className="aspect-square w-full" />;
}

function useClock(tz: string) {
  const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 15000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tz]);
  return t;
}

function Clock({ office }: { office: (typeof OFFICES)[number] }) {
  const t = useClock(office.timeZone);
  return (
    <div className="flex flex-col gap-1 border-t border-white/10 pt-3">
      <span className="font-mono text-2xl tracking-[-0.02em] [font-variant-numeric:tabular-nums]">{t}</span>
      <span className="text-[13px] text-zinc-400">{office.city}</span>
    </div>
  );
}

/** "Follow the sun" hero: a spinning dotted globe with the offices pinned, and their local times. */
export function GlobeHero({ eyebrow, title, text, ctas }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-16 pt-32 md:pt-36" aria-labelledby="page-title">
      <div className="container grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <motion.div {...rise(0)}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </motion.div>
          <h1 id="page-title" className="mt-5 text-[clamp(2.8rem,6.4vw,6rem)] font-medium leading-[0.96] tracking-[-0.055em]">
            <BlurWords text={title} />
          </h1>
          <motion.p {...rise(0.6)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
            {text}
          </motion.p>
          <motion.div {...rise(0.75)}>
            <HeroCtas ctas={ctas} className="mt-8" />
          </motion.div>
          <motion.div {...rise(0.9)} className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {OFFICES.map((o) => (
              <Clock key={o.id} office={o} />
            ))}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 1.4, ease: EASE }} className="mx-auto w-full max-w-[620px]">
          <Globe />
        </motion.div>
      </div>
    </section>
  );
}
