import { SectionHead } from "@/components/sections/heroes/parts";
import { HeroShell } from "@/components/sections/heroes/live/HeroShell";
import { InvoiceDemo } from "@/components/sections/heroes/live/InvoiceDemo";
import { TransformExplorer } from "@/components/sections/service/TransformExplorer";
import { SpotlightGrid } from "@/components/sections/service/SpotlightGrid";
import { PlatformMarquee } from "@/components/sections/service/PlatformMarquee";
import { NoteBand } from "@/components/sections/service/RowList";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { FA } from "@/data/services2027";
import { MosaicSection } from "@/components/sections/service/MosaicSection";
import { MediaStory } from "@/components/sections/service/MediaStory";
import { ProcessRail } from "@/components/sections/service/ProcessRail";
import { FA_FOR, FA_MOSAIC, FA_RAIL } from "@/data/servicesStories";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function FinanceAccountingPage() {
  usePageTitle("Finance & Accounting BPO");
  return (
    <>
      <HeroShell
        crumbs={[{ label: "BPO & Managed Operations", href: "/bpo-managed-operations" }, { label: "Finance & Accounting" }]}
        eyebrow={FA.eyebrow}
        title={FA.title}
        text={FA.text}
        ctas={[{ label: "Discuss a Finance Workflow", href: "/contact" }, { label: "See the ten areas", href: "#fa-areas" }]}
        windowTitle="Accounts payable · invoice inbox"
      >
        <InvoiceDemo />
      </HeroShell>
      <TransformExplorer id="fa-areas" areas={FA.areas} eyebrow="Ten service areas" lines={["Traditional finance work,", "rebuilt with AI."]} side="Pick an area to see how each task changes, what it means for your business, and what else is included." />
      <MosaicSection id="fa-team" {...FA_MOSAIC} />
      <section className="container pt-24 md:pt-36" aria-labelledby="fa-ai">
        <SectionHead id="fa-ai" eyebrow="AI-native finance services" lines={["Beyond the books:", "finance intelligence."]} side="Services built on the data we already reconcile for you." />
        <SpotlightGrid items={FA.aiNative} />
      </section>
      <MediaStory id="fa-for" {...FA_FOR} reverse />
      <ProcessRail id="fa-start" {...FA_RAIL} />
      <NoteBand label="Your controls" text="Your finance team keeps approval authority for payments, adjustments and filings. We prepare, check and flag; you decide." />
      <PlatformMarquee eyebrow="Platforms" title="Fluent in your accounting stack." platforms={FA.platforms} />
      <CtaSection />
    </>
  );
}
