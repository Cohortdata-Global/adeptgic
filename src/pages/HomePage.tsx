import { lazy, useEffect } from "react";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ServicesMarquee } from "@/components/sections/home/ServicesMarquee";
import { Deferred } from "@/components/motion/Deferred";

// Everything below the first screen is split into its own chunk and mounted only when scrolled near.
const loaders: (() => Promise<unknown>)[] = [];
const named = <K extends string>(load: () => Promise<Record<K, React.ComponentType>>, name: K) => {
  loaders.push(load);
  return lazy(() => load().then((m) => ({ default: m[name] })));
};

const CountersSection = named(() => import("@/components/sections/home/CountersSection"), "CountersSection");
const OfferingsAccordion = named(() => import("@/components/sections/home/OfferingsAccordion"), "OfferingsAccordion");
const WorkConsoleSection = named(() => import("@/components/sections/home/WorkConsoleSection"), "WorkConsoleSection");
const GccBuilderSection = named(() => import("@/components/sections/home/GccBuilderSection"), "GccBuilderSection");
const BpoPhoneSection = named(() => import("@/components/sections/home/BpoPhoneSection"), "BpoPhoneSection");
const IndustriesTrack = named(() => import("@/components/sections/home/IndustriesTrack"), "IndustriesTrack");
const OfficesSection = named(() => import("@/components/sections/home/OfficesSection"), "OfficesSection");
const CtaSection = named(() => import("@/components/sections/home/CtaSection"), "CtaSection");

export default function HomePage() {
  useEffect(() => {
    document.title = "Adept GIC | AI and data services, GCC delivery, and managed operations";
    // Download every section's code once the first screen is done, so nothing waits on the network while scrolling.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const id = idle(() => loaders.forEach((l) => l()));
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id);
  }, []);

  return (
    <>
      <HeroSection />
      <ServicesMarquee />
      <Deferred minHeight={H.counters}><CountersSection /></Deferred>
      <Deferred minHeight={H.offerings} id="offerings"><OfferingsAccordion /></Deferred>
      <Deferred minHeight={H.console}><WorkConsoleSection /></Deferred>
      <Deferred minHeight={H.gcc}><GccBuilderSection /></Deferred>
      <Deferred minHeight={H.bpo}><BpoPhoneSection /></Deferred>
      <Deferred minHeight={H.industries}><IndustriesTrack /></Deferred>
      <Deferred minHeight={H.offices}><OfficesSection /></Deferred>
      <Deferred minHeight={H.cta}><CtaSection /></Deferred>
    </>
  );
}

/** Space reserved for each section before it mounts (desktop heights, measured). */
const H = { counters: 300, offerings: 1060, console: 1040, gcc: 1000, bpo: 1080, industries: 800, offices: 930, cta: 770 };
