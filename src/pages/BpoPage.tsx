import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { PointsGrid } from "@/components/sections/shared/PointsGrid";
import { VoiceAgentHero } from "@/components/sections/bpo/VoiceAgentHero";
import { VoiceLibrarySection } from "@/components/sections/bpo/VoiceLibrarySection";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { BPO_HUB, servicesFor } from "@/data/pages";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { HUB_EXTRAS } from "@/data/pageExtras";
import { usePageTitle } from "@/hooks/usePageTitle";

// Where AI sits in our managed operations (from the copy doc: AI assists, agents review and own complex cases).
const AI_IN_OPS = [
  { title: "Voice agents for routine calls", text: "Confirmations, reminders, status updates and simple bookings, in the caller’s language, with a handover to the team when a call needs a person." },
  { title: "AI triage and drafting", text: "Where agreed, AI sorts incoming requests and drafts replies. Agents review every response and handle the complex cases." },
  { title: "Every interaction summarised", text: "Calls and tickets are summarised and logged to your CRM or sheet, and sampled for quality review." },
];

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
      <VoiceAgentHero ctas={[BPO_HUB.ctas[0], { label: "Hear our voices", href: "#voices" }]} />
      <VoiceLibrarySection />
      <section className="container pt-24 md:pt-36" aria-labelledby="bpo-ai">
        <SectionHead id="bpo-ai" eyebrow="AI in managed operations" lines={["AI takes the routine.", "People own the outcome."]} side={BPO_HUB.text} />
        <PointsGrid points={AI_IN_OPS} />
      </section>
      <section className="container pt-24 md:pt-36" aria-labelledby="bpo-services">
        <SectionHead id="bpo-services" eyebrow="Services" lines={["Start with one queue", "or one process."]} side="Customer experience, finance and accounting, HR, IT support and e-commerce work, each with its own measures." />
        <ServiceIndex items={items} />
      </section>
      <PageExtras x={HUB_EXTRAS.bpo} id="bpo-hub" />
      <section className="container pt-24 md:pt-36" aria-labelledby="bpo-agreed">
        <SectionHead id="bpo-agreed" eyebrow="Before launch" lines={["Three things we agree", "before the first ticket."]} />
        <PointsGrid points={AGREED} />
      </section>
      <CtaSection />
    </>
  );
}
