import { SectionHead } from "@/components/sections/heroes/parts";
import { HeroShell } from "@/components/sections/heroes/live/HeroShell";
import { TicketDemo } from "@/components/sections/heroes/live/TicketDemo";
import { SpotlightGrid } from "@/components/sections/service/SpotlightGrid";
import { RowList } from "@/components/sections/service/RowList";
import { TierLadder } from "@/components/sections/service/TierLadder";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { ITHD } from "@/data/services2027";
import { MosaicSection } from "@/components/sections/service/MosaicSection";
import { MediaStory } from "@/components/sections/service/MediaStory";
import { ProcessRail } from "@/components/sections/service/ProcessRail";
import { IT_MOSAIC, IT_RAIL, IT_STORY, IT_TOOLS } from "@/data/servicesStories";
import { SpotlightCard } from "@/components/sections/service/SpotlightGrid";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function ItHelpDeskPage() {
  usePageTitle("IT Help Desk & Technical Support");
  return (
    <>
      <HeroShell
        crumbs={[{ label: "Industries", href: "/industries" }, { label: "IT Help Desk & Tech Support" }]}
        eyebrow={ITHD.eyebrow}
        title={ITHD.title}
        text={ITHD.text}
        ctas={[{ label: "Discuss Help Desk Coverage", href: "/contact" }, { label: "See the support model", href: "#it-tiers" }]}
        windowTitle="Service desk · ticket queue"
      >
        <TicketDemo />
      </HeroShell>
      <section className="container pt-20 md:pt-28" aria-labelledby="it-who">
        <SectionHead id="it-who" eyebrow="Who we support" lines={["From a 20-person office", "to an MSP’s whole client base."]} />
        <RowList rows={ITHD.segments} />
      </section>
      <MediaStory id="it-model" {...IT_STORY} />
      <section className="container pt-24 md:pt-36" aria-labelledby="it-services">
        <SectionHead id="it-services" eyebrow="Services" lines={["Six kinds of support,", "one accountable desk."]} />
        <SpotlightGrid items={ITHD.services} />
      </section>
      <MosaicSection id="it-beyond" {...IT_MOSAIC} />
      <section id="it-tiers" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="it-tiers-title">
        <SectionHead id="it-tiers-title" eyebrow="Hybrid support model" lines={["Every ticket starts with AI,", "and climbs only as far as it needs."]} side="Routine requests are resolved by automation; people take over the moment a ticket needs judgment." />
        <TierLadder tiers={ITHD.tiers} />
      </section>
      <section className="container pt-24 md:pt-36" aria-labelledby="it-cover">
        <SectionHead id="it-cover" eyebrow="Coverage" lines={["The hours and team shape", "that fit your users."]} />
        <RowList rows={ITHD.coverage} />
      </section>
      <ProcessRail id="it-start" {...IT_RAIL} />
      <section className="container pt-24 md:pt-36" aria-labelledby="it-tools">
        <SectionHead id="it-tools" eyebrow="ITSM tools" lines={["Working in your", "ticketing system."]} side="We adapt to the tool you run today. Where you don’t have one yet, we recommend the right fit for your size." />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          {IT_TOOLS.map((t, i) => (
            <SpotlightCard key={t.name} index={i} className="flex flex-col p-6">
              <span className="w-fit rounded-full border border-brand/40 bg-brand/10 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-brand">{t.fit}</span>
              <h3 className="mt-10 text-[20px] font-medium tracking-[-0.025em]">{t.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{t.use}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
