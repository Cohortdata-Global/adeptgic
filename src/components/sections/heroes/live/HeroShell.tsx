import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { BlurWords, Eyebrow, HeroCtas, rise, EASE } from "../parts";

type Props = {
  crumbs?: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  text: string;
  ctas: { label: string; href: string }[];
  /** The live demo window on the right. */
  children: React.ReactNode;
  windowTitle: string;
};

/** Hero for the service pages: copy on the left, a live "app window" on the right. */
export function HeroShell({ crumbs, eyebrow, title, text, ctas, children, windowTitle }: Props) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40" aria-labelledby="page-title">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-20 -z-10 h-[620px] w-[70%] bg-[radial-gradient(50%_50%_at_55%_50%,rgba(255,117,0,0.14),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.25] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_60%_at_70%_40%,#000,transparent)]" />
      <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div>
          {crumbs && (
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
          )}
          <motion.div {...rise(0.05)}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </motion.div>
          <h1 id="page-title" className="mt-5 text-[clamp(2.3rem,4.6vw,4.3rem)] font-medium leading-[1] tracking-[-0.05em]">
            <BlurWords text={title} />
          </h1>
          <motion.p {...rise(0.6)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-[17px]">
            {text}
          </motion.p>
          <motion.div {...rise(0.75)}>
            <HeroCtas ctas={ctas} className="mt-8" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.4, duration: 1.1, ease: EASE }}
          className="relative [perspective:1200px]"
        >
          <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#0c0c0e] shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-2.5 rounded-full bg-white/15" />
                ))}
              </span>
              <span className="text-[13px] text-zinc-400">{windowTitle}</span>
              <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-400" /> Live demo
              </span>
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
