import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { SplitHero } from "@/components/sections/heroes/SplitHero";
import { SectionHead } from "@/components/sections/heroes/parts";
import { ServiceIndex } from "@/components/sections/shared/ServiceIndex";
import { CtaSection } from "@/components/sections/home/CtaSection";
import { INDUSTRIES } from "@/data/industries";
import { INDUSTRY_DETAIL, SERVICES } from "@/data/pages";
import { PageExtras } from "@/components/sections/service/PageExtras";
import { INDUSTRY_EXTRAS } from "@/data/pageExtras";
import { usePageTitle } from "@/hooks/usePageTitle";
import ComingSoonPage from "./ComingSoonPage";

export default function IndustryDetailPage() {
  const { pathname } = useLocation();
  const ind = INDUSTRIES.find((i) => i.href === pathname.replace(/\/$/, ""));
  const detail = ind && INDUSTRY_DETAIL[ind.href];
  usePageTitle(ind?.name ?? "Industries");
  if (!ind || !detail) return <ComingSoonPage />;
  const services = detail.services
    .map((h) => SERVICES.find((s) => s.slug === h))
    .filter(Boolean)
    .map((s) => ({ href: s!.slug, name: s!.name, line: s!.title, media: s!.media, tags: s!.tags }));

  return (
    <>
      <SplitHero
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.name }]}
        eyebrow={ind.name}
        title={`Services for ${ind.name.replace(" & ", " and ")} teams`}
        text={`Where we help: ${detail.focus.join(", ").toLowerCase()}. Each area links to the service that delivers it.`}
        cta={{ label: "Discuss Your Requirements", href: "/contact" }}
        media={{ poster: ind.image }}
        tags={detail.focus}
      />
      <section className="container pt-8 md:pt-12" aria-labelledby="focus">
        <h2 id="focus" className="sr-only">
          Focus areas
        </h2>
        <ul className="flex flex-wrap gap-3">
          {detail.focus.map((f, i) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-full border border-white/15 px-5 py-3 text-[15px] text-zinc-200"
            >
              <span className="mr-2 font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              {f}
            </motion.li>
          ))}
        </ul>
      </section>
      {INDUSTRY_EXTRAS[ind.href] && <PageExtras x={INDUSTRY_EXTRAS[ind.href]} id="ind" />}
      <section className="container pt-24 md:pt-32" aria-labelledby="ind-services">
        <SectionHead id="ind-services" eyebrow="Services that fit" lines={["Where to start", `in ${ind.name.split(" & ")[0].toLowerCase()}.`]} />
        <ServiceIndex items={services} />
      </section>
      <CtaSection />
    </>
  );
}
