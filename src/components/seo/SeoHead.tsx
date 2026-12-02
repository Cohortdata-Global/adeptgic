import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Keeps <head> in step with the route during client-side navigation.
 * The prerendered HTML already carries the same tags (scripts/prerender.mjs), so the first load is skipped and the
 * SEO data (which includes the dataset list) is only downloaded once the visitor navigates.
 */
export function SeoHead() {
  const { pathname } = useLocation();
  const first = useRef(typeof document !== "undefined" && document.querySelector("meta[data-seo]") !== null);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    let live = true;
    void import("@/seo/meta").then(({ headData }) => {
      if (!live) return;
      const h = headData(pathname);
      document.title = h.title;
      for (const m of h.meta) {
        let el = document.head.querySelector<HTMLMetaElement>(`meta[${m.key}="${m.id}"]`);
        if (!el) {
          el = document.createElement("meta");
          el.setAttribute(m.key, m.id);
          el.setAttribute("data-seo", "");
          document.head.appendChild(el);
        }
        el.content = m.content;
      }
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = h.canonical;
      let ld = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"][data-seo]');
      if (!ld) {
        ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.setAttribute("data-seo", "");
        document.head.appendChild(ld);
      }
      ld.textContent = h.jsonLd;
    });
    return () => {
      live = false;
    };
  }, [pathname]);
  return null;
}
