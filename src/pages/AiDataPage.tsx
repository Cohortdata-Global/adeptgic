import { SensorHero } from "@/components/sections/heroes/SensorHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { PointsGrid } from "@/components/sections/shared/PointsGrid";
import { AiDataSection } from "@/components/sections/home/AiDataSection";
import { DataCatalog } from "@/components/sections/catalog/DataCatalog";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { AI_HUB, servicesFor } from "@/data/pages";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { HUB_EXTRAS } from "@/data/pageExtras";
import { usePageTitle } from "@/hooks/usePageTitle";

const CLASSES = [
  { label: "pedestrian", conf: 0.94 },
  { label: "vehicle · sedan", conf: 0.91 },
  { label: "cyclist", conf: 0.88 },
  { label: "traffic light", conf: 0.97 },
  { label: "crosswalk", conf: 0.86 },
];

export default function AiDataPage() {
  usePageTitle("AI & Data Services");
  const items = servicesFor("ai").map((s) => ({ href: s.slug, name: s.name, line: s.title, media: s.media, tags: s.tags }));
  return (
    <>
      <SensorHero
        eyebrow={AI_HUB.eyebrow}
        title={AI_HUB.title}
        text={AI_HUB.text}
        ctas={AI_HUB.ctas}
        video="/media/ai/seg-crossing.mp4"
        poster="/media/ai/seg-crossing.jpg"
        classes={CLASSES}
      />
      <section className="container pt-24 md:pt-36" aria-labelledby="ai-services">
        <SectionHead id="ai-services" eyebrow="Services" lines={[`${items.length} ways to work`, "with our AI teams."]} side="Start with the data your models learn from, the review of what they produce, or the workflows you want AI to take on." />
        <ServiceIndex items={items} />
      </section>
      <AiDataSection />
      <section id="data-catalog" className="container scroll-mt-28 pt-24 md:pt-36" aria-label="Data catalogue">
        <DataCatalog />
      </section>
      <section className="container pt-24 md:pt-36" aria-labelledby="ai-ops">
        <SectionHead id="ai-ops" eyebrow="AI Data Operations" lines={["A repeatable operation", "for every batch."]} side="We define the data requirements, prepare instructions for reviewers, and agree on the checks each batch must pass." />
        <PointsGrid points={AI_HUB.operations} />
      </section>
      <PageExtras x={HUB_EXTRAS.ai} id="ai-hub" />
      <ClientLogosSection />
      <CtaSection />
    </>
  );
}
