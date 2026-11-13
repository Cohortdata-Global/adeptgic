import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GlobeHero } from "@/components/sections/heroes/GlobeHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { PointsGrid } from "@/components/sections/shared/PointsGrid";
import { OfficesSection } from "@/components/sections/home/OfficesSection";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { HUB_EXTRAS } from "@/data/pageExtras";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { COMPANY } from "@/data/pages";
import { usePageTitle } from "@/hooks/usePageTitle";

const WHY = [
  { title: "Agreed before we start", text: "Responsibilities, escalation paths, and measures of quality are set out before delivery begins." },
  { title: "Reviewed together", text: "We look at the work with your team on an agreed schedule, using the same measures." },
  { title: "Improved as scope grows", text: "Findings from each review feed back into the process as the work expands." },
];

/** About, Why Adept GIC, Locations and Careers on one page; the sub-routes scroll to their section. */
export default function CompanyPage({ anchor }: { anchor?: "why" | "locations" | "careers" }) {
  usePageTitle(anchor === "careers" ? "Careers" : anchor === "locations" ? "Locations" : anchor === "why" ? "Why Adept GIC" : "About Adept GIC");
  useEffect(() => {
    if (!anchor) return undefined;
    // Wait for the layout's scroll-to-top and for deferred sections to lay out.
    const id = window.setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
    return () => window.clearTimeout(id);
  }, [anchor]);

  return (
    <>
      <GlobeHero eyebrow={COMPANY.eyebrow} title={COMPANY.title} text={COMPANY.text} ctas={[{ label: "Talk to an Expert", href: "/contact" }, { label: "See our locations", href: "#locations" }]} />

      <section className="container pt-16 md:pt-28" aria-label="What we bring together">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { k: "AI & Data", t: "Teams that prepare training data, review model outputs, and automate workflows.", v: "/media/ai-data/ego-sink.mp4", p: "/media/ai-data/ego-sink.jpg", h: "/ai-data-services" },
            { k: "GCC", t: "India-based delivery centres built around the work they need to own.", v: "/media/gcc/floor.mp4", p: "/media/gcc/floor.jpg", h: "/gcc-services" },
            { k: "BPO", t: "Managed operations with trained teams and documented procedures.", v: "/media/bpo/floor.mp4", p: "/media/bpo/floor.jpg", h: "/bpo-managed-operations" },
          ].map((c, i) => (
            <motion.div key={c.k} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
              <Link to={c.h} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
                <LoopVideo src={c.v} poster={c.p} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute inset-x-6 bottom-6">
                  <span className="flex items-center justify-between text-2xl font-medium tracking-[-0.03em]">
                    {c.k} <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-300">{c.t}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="why" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="why-title">
        <SectionHead id="why-title" eyebrow="Why Adept GIC" lines={["How we work", "with every client."]} side={COMPANY.why} />
        <PointsGrid points={WHY} />
      </section>
      <PageExtras x={HUB_EXTRAS.company} id="co-hub" />

      <div id="locations" className="scroll-mt-20">
        <OfficesSection />
      </div>

      <section id="careers" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="careers-title">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 p-8 md:p-14">
          <LoopVideo src="/media/gcc/rows.mp4" poster="/media/gcc/rows.jpg" className="absolute inset-0 opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
          <div className="relative max-w-xl">
            <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-brand">Careers</span>
            <h2 id="careers-title" className="mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1] tracking-[-0.05em]">
              Work on enterprise data, technology and operations.
            </h2>
            <p className="mt-5 leading-relaxed text-zinc-400">{COMPANY.careers}</p>
            <Link to="/contact" className="group mt-8 inline-flex items-center gap-1.5 rounded-xl bg-white px-6 py-3 text-[15px] font-medium text-black transition-transform hover:-translate-y-0.5">
              Get in touch about roles <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <ClientLogosSection />
      <CtaSection />
    </>
  );
}
