import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FRAME_BOXES, FRAME_CALLOUTS } from "@/data/home";
import { cn } from "@/lib/utils";

const cornerClass = { tl: "left-11 top-11", tr: "right-11 top-11", bl: "bottom-11 left-11", br: "bottom-11 right-11" } as const;
const boxTone = { brand: "border-2 border-brand", blue: "border-2 border-[#5aa9ff]", flag: "border-2 border-dashed border-zinc-200" } as const;

/** What one labelled frame holds: boxes draw onto the aerial shot one by one, then the callouts rise in. */
export function LabelledFrameSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduced = useReducedMotion();
  const show = inView || !!reduced;

  return (
    <section className="px-4 pt-24 md:px-10 md:pt-40" aria-labelledby="frame-title">
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end md:px-10">
          <h2 id="frame-title" className="text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
            What one labelled
            <br />
            frame <span className="font-mono font-normal tracking-[-0.07em] text-brand">holds.</span>
          </h2>
          <p className="max-w-[420px] leading-relaxed text-zinc-500">
            Every object carries a class, attributes, a reviewer and a history. Boxes draw on as the frame is checked.
          </p>
        </div>

        <div ref={ref} className="relative h-[420px] overflow-hidden rounded-3xl md:h-[680px]">
          <img src="/media/ai/aerial-traffic.jpg" alt="Aerial view of a highway with every vehicle labelled" className="absolute inset-0 h-full w-full object-cover brightness-[0.8] saturate-[0.8]" />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-brand to-transparent shadow-[0_0_18px_#ff7500]"
            animate={reduced ? undefined : { top: ["0%", "100%"] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
          />
          {FRAME_BOXES.map((b, i) => (
            <motion.div
              key={i}
              aria-hidden
              className={cn("absolute", boxTone[b.tone])}
              style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%` }}
              initial={{ clipPath: "inset(0 100% 100% 0)" }}
              animate={show ? { clipPath: "inset(0 0% 0% 0)" } : undefined}
              transition={{ delay: 0.2 + i * 0.4, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
            />
          ))}
          {FRAME_CALLOUTS.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 40 }}
              animate={show ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.3 + i * 0.4, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              className={cn(
                "absolute hidden w-[250px] flex-col gap-1.5 rounded-xl border border-white/12 bg-[#060607]/80 px-4 py-3.5 text-[13px] backdrop-blur-md md:flex",
                cornerClass[c.corner],
              )}
            >
              <span className={cn("font-mono text-[11px] uppercase", c.corner === "br" ? "text-zinc-200" : "text-brand")}>{c.label}</span>
              {c.text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
