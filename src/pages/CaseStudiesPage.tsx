import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IndexHero } from "@/components/sections/heroes/IndexHero";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { CASES_HUB, PILLAR_HREF, PILLAR_LABEL } from "@/data/pages";
import { usePageTitle } from "@/hooks/usePageTitle";

// Each published story will have four blocks: challenge, the work Adept owned, the verified result, and the service.
const BLOCKS = ["The challenge", "The work Adept owned", "The verified result", "The service to explore"];
const PILLARS = [null, "ai", "gcc", "bpo"] as const;

export default function CaseStudiesPage() {
  usePageTitle("Case Studies");
  const [f, setF] = useState(0);
  const pillar = PILLARS[f];

  return (
    <>
      <IndexHero eyebrow={CASES_HUB.eyebrow} word="Work" title={CASES_HUB.title} text={CASES_HUB.text} filters={CASES_HUB.filters} active={f} onFilter={setF} />
      <section className="container pt-10" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={f}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
          >
            <div className="flex flex-col justify-between gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <div>
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-brand">{pillar ? PILLAR_LABEL[pillar] : "All work"}</span>
                <h2 className="mt-4 text-3xl font-medium tracking-[-0.035em] md:text-4xl">The first stories are being written up.</h2>
                <p className="mt-4 max-w-lg leading-relaxed text-zinc-400">
                  We only publish a case once the client has approved it and the result can be verified. Until then, the service pages show how each kind of engagement runs.
                </p>
              </div>
              <Link to={pillar ? PILLAR_HREF[pillar] : "/contact"} className="group flex w-fit items-center gap-1.5 text-sm text-zinc-200 hover:text-white">
                {pillar ? `Explore ${PILLAR_LABEL[pillar]}` : "Ask us for a reference"}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ol className="grid grid-cols-2 gap-3">
              {BLOCKS.map((b, i) => (
                <li key={b} className="flex aspect-square flex-col justify-between rounded-3xl border border-dashed border-white/12 p-5">
                  <span className="font-mono text-[12px] text-zinc-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] text-zinc-400">{b}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </section>
      <ClientLogosSection />
      <CtaSection />
    </>
  );
}
