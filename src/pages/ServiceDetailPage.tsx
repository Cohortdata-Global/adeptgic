import { useLocation } from "react-router-dom";
import { SplitHero } from "@/components/sections/heroes/SplitHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { PointsGrid } from "@/components/sections/shared/PointsGrid";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { PILLAR_HREF, PILLAR_LABEL, SERVICES, servicesFor } from "@/data/pages";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { SERVICE_EXTRAS } from "@/data/pageExtras";
import { usePageTitle } from "@/hooks/usePageTitle";
import ComingSoonPage from "./ComingSoonPage";
import { BpoPhoneSection } from "@/components/sections/home/BpoPhoneSection";

/** One template for every service page; the copy comes from src/data/pages.ts. */
export default function ServiceDetailPage() {
  const { pathname } = useLocation();
  const s = SERVICES.find((x) => x.slug === pathname.replace(/\/$/, ""));
  usePageTitle(s?.name ?? "Adept GIC");
  if (!s) return <ComingSoonPage />;
  const others = servicesFor(s.pillar)
    .filter((o) => o.slug !== s.slug)
    .map((o) => ({ href: o.slug, name: o.name, line: o.title, media: o.media, tags: o.tags }));

  return (
    <>
      {s.slug === "/bpo-managed-operations/customer-support" ? (
        // The live chat / email / ticket demo is the hero for customer support.
        <BpoPhoneSection asHero />
      ) : (
      <SplitHero
        crumbs={[{ label: PILLAR_LABEL[s.pillar], href: PILLAR_HREF[s.pillar] }, { label: s.name }]}
        eyebrow={s.name}
        title={s.title}
        text={s.intro[0]}
        cta={{ label: s.cta, href: "/contact" }}
        media={s.media}
        tags={s.tags}
      />
      )}
      {(s.intro.length > 1 || s.points) && (
        <section className="container pt-8 md:pt-16" aria-label="How it works">
          {s.intro.length > 1 && (
            <p className="mb-12 max-w-4xl text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-[1.25] tracking-[-0.03em] text-zinc-300">
              {s.intro.slice(1).join(" ")}
            </p>
          )}
          {s.points && <PointsGrid points={s.points} />}
        </section>
      )}
      {SERVICE_EXTRAS[s.slug] && <PageExtras x={SERVICE_EXTRAS[s.slug]} id="svc" />}
      {others.length > 0 && (
        <section className="container pt-24 md:pt-36" aria-labelledby="more-services">
          <SectionHead id="more-services" eyebrow={PILLAR_LABEL[s.pillar]} lines={["More from", "this practice."]} />
          <ServiceIndex items={others} />
        </section>
      )}
      <CtaSection />
    </>
  );
}
