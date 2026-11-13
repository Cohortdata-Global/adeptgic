import { PerspectiveHero } from "@/components/sections/heroes/PerspectiveHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { INDUSTRIES } from "@/data/industries";
import { INDUSTRIES_HUB, INDUSTRY_DETAIL } from "@/data/pages";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { HUB_EXTRAS } from "@/data/pageExtras";
import { usePageTitle } from "@/hooks/usePageTitle";

// Tiles for the tilted wall: industry photos mixed with live clips.
const TILES = [
  ...INDUSTRIES.map((i) => ({ image: i.image, label: i.name })),
  { image: "/media/ai-data/ego-sink.jpg", video: "/media/ai-data/ego-sink.mp4", label: "Egocentric data" },
  { image: "/media/gcc/floor.jpg", video: "/media/gcc/floor.mp4", label: "GCC delivery" },
  { image: "/media/bpo/floor.jpg", video: "/media/bpo/floor.mp4", label: "Managed operations" },
  { image: "/media/ai/seg-crossing.jpg", video: "/media/ai/seg-crossing.mp4", label: "Mobility" },
  { image: "/media/ai/waveform.jpg", label: "Speech data" },
];

export default function IndustriesPage() {
  usePageTitle("Industries");
  const items = INDUSTRIES.map((i) => ({ href: i.href, name: i.name, line: INDUSTRY_DETAIL[i.href]?.focus.join(", ") ?? i.line, media: { poster: i.image }, tags: [i.tag] }));
  return (
    <>
      <PerspectiveHero eyebrow={INDUSTRIES_HUB.eyebrow} title={INDUSTRIES_HUB.title} text={INDUSTRIES_HUB.text} tiles={TILES} />
      <section id="industry-list" className="container scroll-mt-28 pt-20 md:pt-28" aria-labelledby="ind-list">
        <SectionHead id="ind-list" eyebrow={`${INDUSTRIES.length} industries`} lines={["Find the work", "closest to yours."]} side="Each page connects the problems teams in that industry bring us to the services that address them." />
        <ServiceIndex items={items} />
      </section>
      <PageExtras x={HUB_EXTRAS.industries} id="ind-hub" />
      <ClientLogosSection />
      <CtaSection />
    </>
  );
}
