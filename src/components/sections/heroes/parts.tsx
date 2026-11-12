/* eslint-disable react-refresh/only-export-components -- small shared helpers live beside the components that use them */
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Headline whose words rise out of a blur one after another (same motion as the homepage hero). */
export function BlurWords({ text, start = 0.1, className, step = 0.06 }: { text: string; start?: number; className?: string; step?: number }) {
  const reduced = useReducedMotion();
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i, all) => (
          <motion.span
            key={i}
            className={cn("inline-block pb-[0.08em]", className)}
            initial={reduced ? false : { opacity: 0, y: "35%", filter: "blur(12px)" }}
            animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
            transition={{ delay: start + i * step, duration: 0.85, ease: EASE }}
          >
            {w}
            {i < all.length - 1 && " "}
          </motion.span>
        ))}
      </span>
    </>
  );
}

export const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: EASE },
});

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[12px] uppercase tracking-[0.08em] text-brand", className)}>{children}</span>;
}

/** Primary white button plus an optional text link, as on the homepage. */
export function HeroCtas({ ctas, className }: { ctas: { label: string; href: string }[]; className?: string }) {
  const [primary, secondary] = ctas;
  const isHash = (h: string) => h.startsWith("#");
  return (
    <div className={cn("flex flex-wrap items-center gap-5", className)}>
      <Link
        to={primary.href}
        className="flex h-13 items-center rounded-xl bg-gradient-to-b from-white to-zinc-300 px-7 py-3.5 text-[15px] font-medium text-black shadow-[0_8px_30px_rgba(255,255,255,0.12),inset_0_-2px_0_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-0.5"
      >
        {primary.label}
      </Link>
      {secondary &&
        (isHash(secondary.href) ? (
          <a href={secondary.href} className="group flex items-center gap-1.5 text-[15px] text-zinc-300 hover:text-white">
            {secondary.label} <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        ) : (
          <Link to={secondary.href} className="group flex items-center gap-1.5 text-[15px] text-zinc-300 hover:text-white">
            {secondary.label} <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ))}
    </div>
  );
}

/** Section heading used across inner pages: label + big two-tone heading + optional side text. */
export function SectionHead({ eyebrow, lines, side, id }: { eyebrow: string; lines: [string, string]; side?: string; id?: string }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[0.96] tracking-[-0.055em]">
          {lines[0]}
          <br />
          <span className="text-zinc-600">{lines[1]}</span>
        </h2>
      </div>
      {side && <p className="max-w-[420px] leading-relaxed text-zinc-500">{side}</p>}
    </div>
  );
}
