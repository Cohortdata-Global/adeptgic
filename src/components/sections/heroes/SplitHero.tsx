import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { BlurWords, Eyebrow, HeroCtas, rise, EASE } from "./parts";

type Props = {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
  media: { video?: string; poster: string };
  tags: string[];
};

/**
 * Detail-page hero: copy on the left, a framed clip on the right with a scan line sweeping over it
 * and the service's focus areas ticking through as a live readout.
 */
export function SplitHero({ crumbs, eyebrow, title, text, cta, media, tags }: Props) {
  const reduced = useReducedMotion();
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setK((n) => (n + 1) % tags.length), 1700);
    return () => window.clearInterval(id);
  }, [tags.length, reduced]);

  return (
    <section className="relative isolate overflow-hidden bg-black pb-16 pt-32 md:pb-24 md:pt-40" aria-labelledby="page-title">
      <div aria-hidden className="pointer-events-none absolute right-0 top-24 -z-10 h-[520px] w-[60%] bg-[radial-gradient(50%_50%_at_60%_50%,rgba(255,117,0,0.13),transparent_70%)]" />
      <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <motion.nav {...rise(0)} aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-[13px] text-zinc-500">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1">
                {c.href ? (
                  <Link to={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-zinc-300">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="size-3.5" />}
              </span>
            ))}
          </motion.nav>
          <motion.div {...rise(0.05)}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </motion.div>
          <h1 id="page-title" className="mt-5 text-[clamp(2.3rem,4.6vw,4.2rem)] font-medium leading-[1] tracking-[-0.05em]">
            <BlurWords text={title} />
          </h1>
          <motion.p {...rise(0.6)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-[17px]">
            {text}
          </motion.p>
          <motion.div {...rise(0.75)}>
            <HeroCtas ctas={[cta]} className="mt-8" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30, rotate: 1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 0.35, duration: 1.1, ease: EASE }}
          className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0e]"
        >
          {media.video ? <LoopVideo src={media.video} poster={media.poster} className="absolute inset-0" /> : <img src={media.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
          {!reduced && (
            <motion.span
              aria-hidden
              className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-brand/20 to-transparent"
              animate={{ top: ["-20%", "110%"] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
            />
          )}
          {["left-4 top-4 border-l border-t", "right-4 top-4 border-r border-t", "left-4 bottom-4 border-b border-l", "right-4 bottom-4 border-b border-r"].map((c) => (
            <span key={c} aria-hidden className={`absolute size-6 border-white/60 ${c}`} />
          ))}
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.span
                key={tags[k]}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-md bg-black/70 px-2.5 py-1 font-mono text-[12px] text-zinc-100"
              >
                <span className="mr-2 text-brand">▸</span>
                {tags[k]}
              </motion.span>
            </AnimatePresence>
            <span className="flex gap-1">
              {tags.map((t, i) => (
                <span key={t} className={`h-1 w-4 rounded-full transition-colors ${i === k ? "bg-brand" : "bg-white/25"}`} />
              ))}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
