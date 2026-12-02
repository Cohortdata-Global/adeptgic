import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import HomePage from "@/pages/HomePage";
import { CUSTOM_PAGES, SERVICES } from "@/data/pages";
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
const FinanceAccountingPage = lazy(() => import("@/pages/FinanceAccountingPage"));
const HrServicesPage = lazy(() => import("@/pages/HrServicesPage"));
const IpaPage = lazy(() => import("@/pages/IpaPage"));
const PhysicalAiPage = lazy(() => import("@/pages/PhysicalAiPage"));
const CxmPage = lazy(() => import("@/pages/CxmPage"));
const ItHelpDeskPage = lazy(() => import("@/pages/ItHelpDeskPage"));
const DatasetPage = lazy(() => import("@/pages/DatasetPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const ComingSoonPage = lazy(() => import("@/pages/ComingSoonPage"));

/** The site's routes. Wrapped in BrowserRouter in the browser (main.tsx) and StaticRouter when prerendering (entry-server.tsx). */
export default function App() {
  return (
      <Suspense fallback={<div className="min-h-[100svh] bg-black" />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="ai-data-services" element={<AiDataPage />} />
            <Route path="gcc-services" element={<GccPage />} />
            <Route path="bpo-managed-operations" element={<BpoPage />} />
            <Route path="ai-data-services/process-automation" element={<IpaPage />} />
            <Route path="ai-data-services/physical-ai" element={<PhysicalAiPage />} />
            <Route path="bpo-managed-operations/finance-accounting" element={<FinanceAccountingPage />} />
            <Route path="bpo-managed-operations/hr-services" element={<HrServicesPage />} />
            <Route path="bpo-managed-operations/customer-experience" element={<CxmPage />} />
            <Route path="bpo-managed-operations/it-service-desk" element={<Navigate to="/industries/it-help-desk" replace />} />
            <Route path="industries/it-help-desk" element={<ItHelpDeskPage />} />
            {SERVICES.filter((s) => !CUSTOM_PAGES.has(s.slug)).map((s) => (
              <Route key={s.slug} path={s.slug.slice(1)} element={<ServiceDetailPage />} />
            ))}
            <Route path="ai-data-services/datasets/:slug" element={<DatasetPage />} />
            <Route path="industries" element={<IndustriesPage />} />
            {INDUSTRIES.filter((i) => !CUSTOM_PAGES.has(i.href)).map((i) => (
              <Route key={i.href} path={i.href.slice(1)} element={<IndustryDetailPage />} />
            ))}
            <Route path="case-studies" element={<CaseStudiesPage />} />
            <Route path="company" element={<CompanyPage />} />
            <Route path="company/about" element={<CompanyPage />} />
            <Route path="company/why-adept-gic" element={<CompanyPage anchor="why" />} />
            <Route path="company/locations" element={<CompanyPage anchor="locations" />} />
            <Route path="careers" element={<CompanyPage anchor="careers" />} />
            <Route path="contact" element={<ContactPage />} />
            {["privacy", "terms", "cookies", "accessibility"].map((p) => (
              <Route key={p} path={p} element={<LegalPage />} />
            ))}
            <Route path="*" element={<ComingSoonPage />} />
          </Route>
        </Routes>
      </Suspense>
  );
}
