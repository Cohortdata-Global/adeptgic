import { useLocation } from "react-router-dom";
import { LEGAL } from "@/data/legal";
import ComingSoonPage from "./ComingSoonPage";

/** Privacy, terms, cookies and accessibility notices (interim, noindex until the full policies are ready). */
export default function LegalPage() {
  const { pathname } = useLocation();
  const doc = LEGAL[pathname.replace(/\/$/, "")];
  if (!doc) return <ComingSoonPage />;
  return (
    <article className="container max-w-3xl pb-24 pt-36 md:pb-32 md:pt-44">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand">Legal</span>
      <h1 className="mt-4 text-4xl font-medium tracking-[-0.045em] md:text-6xl">{doc.title}</h1>
      <p className="mt-4 font-mono text-[13px] text-zinc-500">Last updated {doc.updated}</p>
      {doc.sections.map((s) => (
        <section key={s.heading} className="mt-12">
          <h2 className="text-xl font-medium tracking-[-0.02em] text-white md:text-2xl">{s.heading}</h2>
          {s.text.map((t) => (
            <p key={t} className="mt-3 text-[16px] leading-relaxed text-zinc-400">
              {t}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
