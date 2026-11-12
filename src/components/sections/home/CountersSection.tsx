import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { COUNTERS } from "@/data/home";
import { cn } from "@/lib/utils";

function Counter({ value, suffix, run }: { value: number; suffix: string; run: boolean }) {
  const [n, setN] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!run) return undefined;
    if (reduced) {
      setN(value);
      return undefined;
    }
    const controls = animate(0, value, { duration: 1.6, ease: [0.2, 0.8, 0.2, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [run, value, reduced]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

/** Ways to start, plus three numbers that count up when they scroll into view. */
export function CountersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <section className="container py-16 md:py-20">
      <div ref={ref} className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] lg:gap-8">
        <p className="text-2xl leading-snug tracking-[-0.02em] text-zinc-400 md:text-[26px]">
          Start with a <span className="text-zinc-100">defined project</span>, a <span className="text-zinc-100">dedicated team</span>, or a{" "}
          <span className="text-zinc-100">managed process</span>, with measures for quality and delivery agreed up front.
        </p>
        {COUNTERS.map((c) => (
          <div key={c.label} className="flex flex-col gap-1.5 border-l border-white/12 pl-5">
            <b className={cn("font-mono text-6xl font-normal leading-none tracking-[-0.04em]", c.accent && "text-brand")}>
              <Counter value={c.value} suffix={c.suffix} run={inView} />
            </b>
            <span className="text-sm text-zinc-500">{c.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
