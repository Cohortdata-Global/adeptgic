import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import HomePage from "@/pages/HomePage";

const ComingSoonPage = lazy(() => import("@/pages/ComingSoonPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="*" element={<ComingSoonPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
