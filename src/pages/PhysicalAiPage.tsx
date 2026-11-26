import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { SectionHead } from "@/components/sections/heroes/parts";
import { HeroShell } from "@/components/sections/heroes/live/HeroShell";
import { EpisodeDemo } from "@/components/sections/physical/EpisodeDemo";
import { LifecycleTrack } from "@/components/sections/physical/LifecycleTrack";
import { ServiceExplorer } from "@/components/sections/physical/ServiceExplorer";
import { ReviewerConsole } from "@/components/sections/physical/ReviewerConsole";
import { TrustPanel } from "@/components/sections/physical/TrustPanel";
import { CaseViewer } from "@/components/sections/physical/CaseViewer";
import { SpotlightGrid } from "@/components/sections/service/SpotlightGrid";
import { ClipMosaic } from "@/components/sections/service/ClipMosaic";
import { ChipCloud } from "@/components/sections/service/ChipCloud";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { INDUSTRY_TILES, PAI, PAI_INDUSTRIES, PARTNER, WHY } from "@/data/physicalAi";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function PhysicalAiPage() {
  usePageTitle("Physical AI & Humanoid Robotics");
  return (
    <>
      <HeroShell
        crumbs={[{ label: "AI & Data Services", href: "/ai-data-services" }, { label: "Physical AI & Humanoid Robotics" }]}
        eyebrow={PAI.eyebrow}
        title={PAI.title}
        text={PAI.text}
        ctas={[{ label: "Book a Discovery Workshop", href: "/contact" }, { label: "Explore the services", href: "#pai-services" }]}
        windowTitle="Episode review · robot learning data"
      >
        <EpisodeDemo />
      </HeroShell>

      <section className="container" aria-label="What we do">
        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-4xl text-[clamp(1.35rem,2.4vw,2.1rem)] font-medium leading-[1.25] tracking-[-0.03em] text-zinc-300">
          {PAI.sub}
        </motion.p>
      </section>

      <LifecycleTrack />
      <ServiceExplorer />
      <ReviewerConsole />

      <section className="container pt-24 md:pt-36" aria-labelledby="pai-ind">
        <SectionHead id="pai-ind" eyebrow="Industries we support" lines={["From the factory floor", "to humanoid labs."]} />
        <ClipMosaic tiles={INDUSTRY_TILES} />
        <ChipCloud items={PAI_INDUSTRIES} accent className="mt-8" />
      </section>

      <section className="container pt-24 md:pt-36" aria-labelledby="pai-why">
        <SectionHead id="pai-why" eyebrow="Why robotics companies choose Adept GIC" lines={["Specialised teams,", "enterprise-grade delivery."]} />
        <SpotlightGrid items={WHY} featureFirst />
      </section>

      <TrustPanel />
      <CaseViewer />

      <section className="container pt-24 md:pt-36" aria-labelledby="pai-partner">
        <SectionHead id="pai-partner" eyebrow={PARTNER.title} lines={["Four ways", "to start."]} side={PARTNER.text} />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {PARTNER.options.map((o, i) => (
            <motion.div key={o.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link to="/contact" className="group flex h-full flex-col justify-between gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-brand/50 hover:bg-brand/[0.05]">
                <span className="flex items-center justify-between font-mono text-[12px] text-zinc-600 group-hover:text-brand">
                  {String(i + 1).padStart(2, "0")}
                  <ArrowUpRight className="size-5 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span>
                  <span className="block text-[20px] font-medium leading-tight tracking-[-0.03em]">{o.title}</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-zinc-500">{o.text}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <Link to="/contact" className="group relative mt-3 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl border border-brand/40 bg-[linear-gradient(110deg,rgba(255,117,0,0.18),rgba(255,117,0,0.04)_60%)] p-6 md:flex-row md:items-center md:p-8">
          <span className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-black">
              <CalendarDays className="size-5" />
            </span>
            <span>
              <span className="block text-[clamp(1.2rem,2vw,1.6rem)] font-medium tracking-[-0.03em]">{PARTNER.summit}</span>
              <span className="mt-1 block text-[14px] text-zinc-400">{PARTNER.ask}</span>
            </span>
          </span>
          <span className="flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-black transition-transform group-hover:scale-[1.03]">
            Book a meeting <ArrowUpRight className="size-4" />
          </span>
        </Link>
      </section>

      <CtaSection />
    </>
  );
}
