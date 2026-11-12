import { ReelHero } from "@/components/sections/heroes/ReelHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { PointsGrid } from "@/components/sections/shared/PointsGrid";
import { BpoPhoneSection } from "@/components/sections/home/BpoPhoneSection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { BPO_HUB, servicesFor } from "@/data/pages";
import { bpoClip } from "@/data/bpoClips";
import { usePageTitle } from "@/hooks/usePageTitle";

const AGREED = [
  { title: "What the team owns", text: "Which requests the team resolves, which it escalates, and how urgent or sensitive cases are prioritised." },
  { title: "How exceptions are handled", text: "Documented checks and escalation routes, so each exception reaches the right owner on your side." },
  { title: "How performance is reported", text: "Response and resolution times, backlog, routing and escalation accuracy, and quality sampling, agreed before launch." },
];

export default function BpoPage() {
  usePageTitle("BPO & Managed Operations");
  const items = servicesFor("bpo").map((s) => ({ href: s.slug, name: s.name, line: s.title, media: s.media, tags: s.tags }));
  return (
    <>
      <ReelHero
        eyebrow={BPO_HUB.eyebrow}
        parts={["Support queues", "and back-office work, run by trained teams", "on documented procedures."]}
        pills={[bpoClip("hero"), bpoClip("section")]}
        text={BPO_HUB.text}
        ctas={BPO_HUB.ctas}
      />
      <BpoPhoneSection />
      <section className="container pt-24 md:pt-36" aria-labelledby="bpo-services">
        <SectionHead id="bpo-services" eyebrow="Services" lines={["Start with one queue", "or one process."]} side="Customer support, finance operations, IT support and e-commerce work, each with its own measures." />
        <ServiceIndex items={items} />
      </section>
      <section className="container pt-24 md:pt-36" aria-labelledby="bpo-agreed">
        <SectionHead id="bpo-agreed" eyebrow="Before launch" lines={["Three things we agree", "before the first ticket."]} />
        <PointsGrid points={AGREED} />
      </section>
      <CtaSection />
    </>
  );
}
