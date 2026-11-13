import { SectionHead } from "@/components/sections/heroes/parts";
import { HeroShell } from "@/components/sections/heroes/live/HeroShell";
import { TalentDemo } from "@/components/sections/heroes/live/TalentDemo";
import { TransformExplorer } from "@/components/sections/service/TransformExplorer";
import { SpotlightGrid } from "@/components/sections/service/SpotlightGrid";
import { PlatformMarquee } from "@/components/sections/service/PlatformMarquee";
import { NoteBand } from "@/components/sections/service/RowList";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { HR } from "@/data/services2027";
import { MosaicSection } from "@/components/sections/service/MosaicSection";
import { MediaStory } from "@/components/sections/service/MediaStory";
import { ProcessRail } from "@/components/sections/service/ProcessRail";
import { HR_AI, HR_MOSAIC, HR_RAIL } from "@/data/servicesStories";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function HrServicesPage() {
  usePageTitle("HR Global Services");
  return (
    <>
      <HeroShell
        crumbs={[{ label: "BPO & Managed Operations", href: "/bpo-managed-operations" }, { label: "HR Global Services" }]}
        eyebrow={HR.eyebrow}
        title={HR.title}
        text={HR.text}
        ctas={[{ label: "Discuss HR Support", href: "/contact" }, { label: "Explore the services", href: "#hr-areas" }]}
        windowTitle="Talent match · open requisition"
      >
        <TalentDemo />
      </HeroShell>
      <TransformExplorer id="hr-areas" areas={HR.areas} eyebrow="Four service areas" lines={["The whole people lifecycle,", "with AI in every step."]} side="From the first résumé to payroll and HR systems: see what changes in each area." />
      <MosaicSection id="hr-recruit" {...HR_MOSAIC} />
      <MediaStory id="hr-ai" {...HR_AI} reverse />
      <section className="container pt-24 md:pt-36" aria-labelledby="hr-extra">
        <SectionHead id="hr-extra" eyebrow="Also available" lines={["More ways we support", "your people team."]} />
        <SpotlightGrid items={HR.extra} featureFirst />
      </section>
      <ProcessRail id="hr-hris" {...HR_RAIL} />
      <NoteBand label="Scope" text={HR.note} />
      <PlatformMarquee eyebrow="HR technology" title="Working inside your HR systems." platforms={HR.platforms} />
      <CtaSection />
    </>
  );
}
