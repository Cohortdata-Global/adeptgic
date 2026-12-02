import { useLocation } from "react-router-dom";
import { Plus } from "lucide-react";
import { FAQ } from "@/seo/faq";

/**
 * Frequently asked questions for the current page, from src/seo/faq.ts (the same list feeds the FAQPage schema).
 * Uses <details> so the answers are in the HTML and open without JavaScript.
 */
export function PageFaq() {
  const { pathname } = useLocation();
  const faq = FAQ[pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname];
  if (!faq?.length) return null;
  return (
    <section aria-labelledby="faq-title" className="border-t border-white/10 bg-black py-20 md:py-28">
      <div className="container grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand">FAQ</span>
          <h2 id="faq-title" className="mt-4 text-3xl font-medium tracking-[-0.04em] text-white md:text-5xl">
            Questions teams ask us
          </h2>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg text-white md:text-xl">
                <h3 className="font-medium tracking-[-0.02em]">{q}</h3>
                <Plus className="mt-1 size-5 shrink-0 text-zinc-500 transition-transform duration-300 group-open:rotate-45 group-open:text-brand" />
              </summary>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-zinc-400">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
