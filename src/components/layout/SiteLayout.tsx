import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SeoHead } from "@/components/seo/SeoHead";
import { PageFaq } from "@/components/seo/PageFaq";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export function SiteLayout() {
  const { pathname } = useLocation();
  useSmoothScroll();
  useEffect(() => {
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number, o?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Navbar />
      <SeoHead />
      <main id="main">
        <Outlet />
        <PageFaq />
      </main>
      <Footer />
    </>
  );
}
