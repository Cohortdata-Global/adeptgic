import { useEffect } from "react";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ServicesMarquee } from "@/components/sections/home/ServicesMarquee";
import { CountersSection } from "@/components/sections/home/CountersSection";
import { OfferingsAccordion } from "@/components/sections/home/OfferingsAccordion";
import { WorkConsoleSection } from "@/components/sections/home/WorkConsoleSection";
import { LabelledFrameSection } from "@/components/sections/home/LabelledFrameSection";
import { IndustriesTrack } from "@/components/sections/home/IndustriesTrack";
import { OfficesSection } from "@/components/sections/home/OfficesSection";
import { CtaSection } from "@/components/sections/home/CtaSection";

export default function HomePage() {
  useEffect(() => {
    document.title = "Adept GIC | AI and data services, GCC delivery, and managed operations";
  }, []);

  return (
    <>
      <HeroSection />
      <ServicesMarquee />
      <CountersSection />
      <OfferingsAccordion />
      <WorkConsoleSection />
      <LabelledFrameSection />
      <IndustriesTrack />
      <OfficesSection />
      <CtaSection />
    </>
  );
}
