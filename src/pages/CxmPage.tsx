import { SectionHead } from "@/components/sections/heroes/parts";
import { HeroShell } from "@/components/sections/heroes/live/HeroShell";
import { OmniDemo } from "@/components/sections/heroes/live/OmniDemo";
import { SpotlightGrid } from "@/components/sections/service/SpotlightGrid";
import { RowList } from "@/components/sections/service/RowList";
import { ChipCloud } from "@/components/sections/service/ChipCloud";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { CXM } from "@/data/services2027";
import { MosaicSection } from "@/components/sections/service/MosaicSection";
import { MediaStory } from "@/components/sections/service/MediaStory";
import { ProcessRail } from "@/components/sections/service/ProcessRail";
import { CX_MOSAIC, CX_RAIL, CX_STORY } from "@/data/servicesStories";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function CxmPage() {
  usePageTitle("AI-enabled Customer Experience");
  return (
    <>
      <HeroShell
        crumbs={[{ label: "BPO & Managed Operations", href: "/bpo-managed-operations" }, { label: "Customer Experience" }]}
        eyebrow={CXM.eyebrow}
        title={CXM.title}
        text={CXM.text}
        ctas={[{ label: "Discuss a CX Programme", href: "/contact" }, { label: "See the services", href: "#cx-lines" }]}
        windowTitle="Omnichannel inbox · agent view"
      >
        <OmniDemo />
      </HeroShell>
      <section className="container pt-20 md:pt-28" aria-labelledby="cx-pillars">
        <SectionHead id="cx-pillars" eyebrow="Three pillars" lines={["Support, experience,", "and the AI under both."]} />
        <SpotlightGrid items={CXM.pillars} />
      </section>
      <MediaStory id="cx-omni" {...CX_STORY} />
      <section id="cx-lines" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="cx-lines-title">
        <SectionHead id="cx-lines-title" eyebrow="Service lines" lines={["Six ways we look", "after your customers."]} />
        <RowList rows={CXM.lines} />
        <ChipCloud items={CXM.extra} className="mt-10" />
      </section>
      <MosaicSection id="cx-people" {...CX_MOSAIC} />
      <ProcessRail id="cx-life" {...CX_RAIL} />
      <section className="container pt-24 md:pt-36" aria-labelledby="cx-ai">
        <SectionHead id="cx-ai" eyebrow="AI in every interaction" lines={["AI assists the agent.", "The agent owns the answer."]} side="Where agreed, AI transcribes, tags, routes and drafts; agents review, decide and resolve." />
        <ChipCloud items={CXM.ai} accent />
      </section>
      <section className="container pt-24 md:pt-36" aria-labelledby="cx-ind">
        <SectionHead id="cx-ind" eyebrow="Industries" lines={["Built for the sectors", "we already serve."]} />
        <RowList rows={CXM.industries} numbered={false} />
      </section>
      <CtaSection />
    </>
  );
}
