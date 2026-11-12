import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import HomePage from "@/pages/HomePage";
import { SERVICES } from "@/data/pages";
import { INDUSTRIES } from "@/data/industries";

// Every inner page is its own chunk, loaded when it is first visited.
const AiDataPage = lazy(() => import("@/pages/AiDataPage"));
const GccPage = lazy(() => import("@/pages/GccPage"));
const BpoPage = lazy(() => import("@/pages/BpoPage"));
const IndustriesPage = lazy(() => import("@/pages/IndustriesPage"));
const IndustryDetailPage = lazy(() => import("@/pages/IndustryDetailPage"));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage"));
const CaseStudiesPage = lazy(() => import("@/pages/CaseStudiesPage"));
const CompanyPage = lazy(() => import("@/pages/CompanyPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const ComingSoonPage = lazy(() => import("@/pages/ComingSoonPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-[100svh] bg-black" />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="ai-data-services" element={<AiDataPage />} />
            <Route path="gcc-services" element={<GccPage />} />
            <Route path="bpo-managed-operations" element={<BpoPage />} />
            {SERVICES.map((s) => (
              <Route key={s.slug} path={s.slug.slice(1)} element={<ServiceDetailPage />} />
            ))}
            <Route path="industries" element={<IndustriesPage />} />
            {INDUSTRIES.map((i) => (
              <Route key={i.href} path={i.href.slice(1)} element={<IndustryDetailPage />} />
            ))}
            <Route path="case-studies" element={<CaseStudiesPage />} />
            <Route path="company" element={<CompanyPage />} />
            <Route path="company/about" element={<CompanyPage />} />
            <Route path="company/why-adept-gic" element={<CompanyPage anchor="why" />} />
            <Route path="company/locations" element={<CompanyPage anchor="locations" />} />
            <Route path="careers" element={<CompanyPage anchor="careers" />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<ComingSoonPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
