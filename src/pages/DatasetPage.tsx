import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Mail, Pause, Play, Tag } from "lucide-react";
import { SplitHero } from "@/components/sections/heroes/SplitHero";
import { needFor, useSample } from "@/components/sections/catalog/quote";
import { CATEGORIES, DATASETS, type CategoryId, type Dataset } from "@/data/datasets";
import { DATASET_BY_PATH, datasetPath } from "@/seo/meta";
import { cn } from "@/lib/utils";
import ComingSoonPage from "./ComingSoonPage";

const POSTER: Record<CategoryId, string> = {
  speech: "/media/services/cx-p-headsets.jpg",
  podcast: "/media/services/au-podcast.jpg",
  "medical-audio": "/media/services/hc-consult.jpg",
  "medical-imaging": "/media/services/hc-p-lab.jpg",
  egocentric: "/media/ai-data/ego-kitchen.jpg",
  video: "/media/services/mob-truck.jpg",
  facial: "/media/ai-data/face-podcast.jpg",
  image: "/media/services/ipa-data.jpg",
};

/** The service page for custom work in the same area. */
const CUSTOM: Record<CategoryId, { href: string; label: string }> = {
  speech: { href: "/ai-data-services/audio-speech-data", label: "Audio & Speech Data" },
  podcast: { href: "/ai-data-services/audio-speech-data", label: "Audio & Speech Data" },
  "medical-audio": { href: "/ai-data-services/audio-speech-data", label: "Audio & Speech Data" },
  "medical-imaging": { href: "/ai-data-services/data-annotation", label: "Data Annotation" },
  egocentric: { href: "/ai-data-services/physical-ai", label: "Physical AI & Humanoid Robotics" },
  video: { href: "/ai-data-services/data-annotation", label: "Data Annotation" },
  facial: { href: "/ai-data-services/data-annotation", label: "Data Annotation" },
  image: { href: "/ai-data-services/data-annotation", label: "Data Annotation" },
};

const real = (xs: string[]) => xs.filter((x) => x && x !== "—");
const quoteHref = (d: Dataset) => `/contact?need=${encodeURIComponent(needFor([d]))}`;

/**
 * One page per catalogue dataset (Phase 3 SEO): its own URL, title and Dataset schema, so each collection can be
 * found on Google and in Google Dataset Search. Content comes from src/data/datasets.ts, same as the catalogue.
 */
export default function DatasetPage() {
  const { pathname } = useLocation();
  const d = DATASET_BY_PATH.get(pathname.replace(/\/$/, ""));
  const sample = useSample();
  if (!d) return <ComingSoonPage />;
  const cat = CATEGORIES.find((c) => c.id === d.category)!;
  const related = DATASETS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 6);
  const facts: [string, string][] = [
    ["Volume", d.qty],
    ["Category", cat.name],
    ...(real(d.languages).length ? [["Languages", real(d.languages).join(", ")] as [string, string]] : []),
    ...(real(d.regions).length ? [["Regions", real(d.regions).join(", ")] as [string, string]] : []),
    ["Domains", real(d.domains).join(", ") || "—"],
    ["Dataset ID", d.id],
  ];

  return (
    <>
      <SplitHero
        crumbs={[{ label: "AI & Data Services", href: "/ai-data-services" }, { label: "Data catalogue", href: "/ai-data-services#data-catalog" }, { label: d.name }]}
        eyebrow={`${cat.name} dataset`}
        title={d.name}
        text={d.text}
        cta={{ label: "Request a quote", href: quoteHref(d) }}
        media={{ poster: POSTER[d.category] }}
        tags={[d.qty, ...real(d.domains), ...real(d.languages)].slice(0, 6)}
      />

      <section className="container pb-8" aria-labelledby="facts">
        <h2 id="facts" className="sr-only">
          Key facts
        </h2>
        <dl className="grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([k, v]) => (
            <div key={k} className="border-b border-white/[0.07] p-5 sm:border-r">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">{k}</dt>
              <dd className="mt-2 text-[17px] leading-snug text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container grid gap-12 pt-16 md:pt-24 lg:grid-cols-[minmax(0,1fr)_320px]" aria-labelledby="spec">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand">Specification</span>
          <h2 id="spec" className="mt-4 text-3xl font-medium tracking-[-0.04em] md:text-5xl">
            What’s in this dataset
          </h2>
          <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-zinc-400">
            {cat.text} {d.parts && d.parts.length > 1 ? `This dataset is made up of ${d.parts.length} ${(d.partLabel ?? "collections").toLowerCase()}, listed below with their own specifications.` : ""}
          </p>

          {d.spec && (
            <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {d.spec.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px] text-zinc-500">{k}</dt>
                  <dd className="mt-1.5 font-mono text-[14.5px] leading-snug text-zinc-100">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          {d.parts && (
            <>
              <h3 className="mt-12 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">{d.partLabel ?? "Collections"}</h3>
              <ul className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                {d.parts.map((p) => {
                  const key = `${d.id}:${p.name}`;
                  const on = sample.playing === key;
                  return (
                    <li key={p.name} className="grid gap-3 border-b border-white/[0.07] px-5 py-5 last:border-0 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)_auto] md:items-center">
                      <span>
                        <span className="block text-[15.5px] text-white">{p.name}</span>
                        <span className="mt-0.5 block font-mono text-[13.5px] text-brand">{p.qty}</span>
                      </span>
                      <span className="flex flex-wrap gap-x-5 gap-y-1.5">
                        {p.spec.map(([k, v]) => (
                          <span key={k} className="text-[13px] text-zinc-500">
                            {k} <span className="font-mono text-zinc-200">{v}</span>
                          </span>
                        ))}
                      </span>
                      {p.sample ? (
                        <button
                          type="button"
                          onClick={() => sample.toggle(key, p.sample!)}
                          aria-label={`${on ? "Pause" : "Play"} sample: ${p.name}`}
                          className={cn("flex h-10 w-fit items-center gap-2 rounded-full px-4 text-[13.5px] transition-colors", on ? "bg-brand text-black" : "border border-brand/50 text-brand hover:bg-brand/10")}
                        >
                          {on ? <Pause className="size-3.5" /> : <Play className="size-3.5" />} {on ? "Playing" : "Play sample"}
                        </button>
                      ) : (
                        <span className="hidden md:block" />
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <p className="mt-6 text-[13px] italic text-zinc-500">{d.note ?? "Volumes and specifications are as supplied and confirmed with documentation and samples during quoting."}</p>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">License this dataset</span>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">Request a quote for samples, documentation and licensing terms. We reply with the right delivery team.</p>
            <div className="mt-6 grid gap-2">
              <Link to={quoteHref(d)} className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand text-[15px] font-medium text-black transition-opacity hover:opacity-90">
                <Tag className="size-4" /> Request a quote
              </Link>
              <Link to="/contact" className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-[15px] text-zinc-200 transition-colors hover:border-white/40">
                <Mail className="size-4" /> Contact sales
              </Link>
              <Link to="/ai-data-services#data-catalog" className="flex h-11 items-center justify-center gap-2 text-[14px] text-zinc-400 transition-colors hover:text-white">
                Browse all {DATASETS.length} datasets
              </Link>
            </div>
          </div>
          <Link to={CUSTOM[d.category].href} className="group mt-3 block rounded-2xl border border-white/10 p-6 transition-colors hover:border-white/25">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">Need something custom?</span>
            <span className="mt-2 flex items-center justify-between gap-3 text-[16px] text-white">
              {CUSTOM[d.category].label}
              <ArrowRight className="size-4 text-brand transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1 block text-[13.5px] text-zinc-500">We also collect and annotate data to your specification.</span>
          </Link>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="container py-24 md:py-32" aria-labelledby="related">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{cat.name}</span>
          <h2 id="related" className="mt-4 text-3xl font-medium tracking-[-0.04em] md:text-5xl">
            Related datasets
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <li key={x.id}>
                <Link to={datasetPath(x)} className="group flex h-full flex-col rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/25 hover:bg-white/[0.02]">
                  <span className="font-mono text-[13px] text-brand">{x.qty}</span>
                  <span className="mt-2 text-[17px] font-medium leading-snug text-white">{x.name}</span>
                  <span className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-zinc-500">{x.text}</span>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-[13px] text-zinc-400 group-hover:text-white">
                    View dataset <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
