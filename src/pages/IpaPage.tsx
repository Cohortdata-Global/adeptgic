import { SectionHead } from "@/components/sections/heroes/parts";
import { HeroShell } from "@/components/sections/heroes/live/HeroShell";
import { WorkflowDemo } from "@/components/sections/heroes/live/WorkflowDemo";
import { SpotlightGrid } from "@/components/sections/service/SpotlightGrid";
import { PlatformMarquee } from "@/components/sections/service/PlatformMarquee";
import { NoteBand } from "@/components/sections/service/RowList";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { IPA } from "@/data/services2027";
import { MosaicSection } from "@/components/sections/service/MosaicSection";
import { MediaStory } from "@/components/sections/service/MediaStory";
import { ProcessRail } from "@/components/sections/service/ProcessRail";
import { IPA_MOSAIC, IPA_RAIL, IPA_STORY } from "@/data/servicesStories";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function IpaPage() {
  usePageTitle("Intelligent Process Automation");
  return (
    <>
      <HeroShell
        crumbs={[{ label: "AI & Data Services", href: "/ai-data-services" }, { label: "Intelligent Process Automation" }]}
        eyebrow={IPA.eyebrow}
        title={IPA.title}
        text={IPA.text}
        ctas={[{ label: "Assess a Workflow", href: "/contact" }, { label: "See the capabilities", href: "#ipa-caps" }]}
        windowTitle="Document pipeline · live run"
      >
        <WorkflowDemo />
      </HeroShell>
      <MediaStory id="ipa-combine" {...IPA_STORY} />
      <section id="ipa-caps" className="container scroll-mt-28 pt-20 md:pt-28" aria-labelledby="ipa-caps-title">
        <SectionHead id="ipa-caps-title" eyebrow="Six capabilities" lines={["From rule-based bots", "to AI agents."]} side="Each capability can run on its own or as one connected workflow, with people reviewing what automation shouldn’t decide." />
        <SpotlightGrid items={IPA.capabilities} />
      </section>
      <MosaicSection id="ipa-inside" {...IPA_MOSAIC} />
      <section className="container pt-24 md:pt-36" aria-labelledby="ipa-packs">
        <SectionHead id="ipa-packs" eyebrow="Industry automation packs" lines={["Ready-made workflows", "for three functions."]} side="Start from a pack and adapt it to your systems, rules and approvals." />
        <SpotlightGrid items={IPA.packs} />
      </section>
      <ProcessRail id="ipa-pilot" {...IPA_RAIL} />
      <NoteBand label="Human in the loop" text="Low-confidence extractions, exceptions and anything that needs judgment go to a trained reviewer before they reach your systems." />
      <PlatformMarquee eyebrow="Automation stack" title="Built on proven tools." platforms={IPA.stack} />
      <CtaSection />
    </>
  );
}
