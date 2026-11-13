import { CinemaHero } from "@/components/sections/heroes/CinemaHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { GccBuilderSection } from "@/components/sections/home/GccBuilderSection";
import { OfficesSection } from "@/components/sections/home/OfficesSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { GCC_HUB, servicesFor } from "@/data/pages";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { HUB_EXTRAS } from "@/data/pageExtras";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function GccPage() {
  usePageTitle("GCC Services");
  const items = servicesFor("gcc").map((s) => ({ href: s.slug, name: s.name, line: s.title, media: s.media, tags: s.tags }));
  return (
    <>
      <CinemaHero eyebrow={GCC_HUB.eyebrow} title={GCC_HUB.title} text={GCC_HUB.text} ctas={GCC_HUB.ctas} chapters={GCC_HUB.chapters} />
      <GccBuilderSection />
      <section id="models" className="container scroll-mt-28 pt-24 md:pt-36" aria-labelledby="gcc-models">
        <SectionHead id="gcc-models" eyebrow="Delivery models" lines={["A full centre, a team,", "or a workstream."]} side="Start with a dedicated team or plan a broader centre across engineering, data, technology support, and business operations." />
        <ServiceIndex items={items} />
      </section>
      <PageExtras x={HUB_EXTRAS.gcc} id="gcc-hub" />
      <OfficesSection />
      <CtaSection />
    </>
  );
}
