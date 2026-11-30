import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Mail, Pause, Play, Plus, Search, Tag, X } from "lucide-react";
import { CATEGORIES, DATASETS, samplesOf, type CategoryId, type Dataset } from "@/data/datasets";
import { cn } from "@/lib/utils";

type Tab = "all" | CategoryId;
const unique = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b));
const needFor = (items: Dataset[]) =>
  `I'd like a quote for these datasets:\n${items.map((d) => `• ${d.name} (${d.id}) — ${d.qty}`).join("\n")}\n\nIntended use / model:\nLicence type and timeline:`;

/** One shared audio element for every sample button, so only one clip plays at a time. */
function useSample() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const toggle = (id: string, src: string) => {
    if (!audio.current) {
      audio.current = new Audio();
      audio.current.onended = () => setPlaying(null);
    }
    const a = audio.current;
    if (playing === id) {
      a.pause();
      setPlaying(null);
      return;
    }
    a.src = src;
    a.currentTime = 0;
    a.play().then(() => setPlaying(id)).catch(() => setPlaying(null));
  };
  return { playing, toggle };
}

/**
 * Dataset catalogue: numbered category tabs, search and filters, and rows that expand into a spec sheet
 * with "Add to quote" and "Contact sales". The quote collects datasets and hands them to the contact form.
 */
export function DataCatalog({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const sample = useSample();
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("All");
  const [domain, setDomain] = useState("All");
  const [region, setRegion] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const [quote, setQuote] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);

  const inTab = useMemo(() => DATASETS.filter((d) => tab === "all" || d.category === tab), [tab]);
  const langs = useMemo(() => unique(inTab.flatMap((d) => d.languages).filter((l) => l !== "—")), [inTab]);
  const domains = useMemo(() => unique(inTab.flatMap((d) => d.domains)), [inTab]);
  const regions = useMemo(() => unique(inTab.flatMap((d) => d.regions).filter((r) => r !== "—")), [inTab]);
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return inTab.filter(
      (d) =>
        (lang === "All" || d.languages.includes(lang)) &&
        (domain === "All" || d.domains.includes(domain)) &&
        (region === "All" || d.regions.includes(region)) &&
        (!s || [d.name, d.id, d.text, ...d.languages, ...d.domains, ...d.regions, ...(d.parts ?? []).map((p) => p.name)].join(" ").toLowerCase().includes(s)),
    );
  }, [inTab, lang, domain, region, q]);

  const pickTab = (t: Tab) => {
    setTab(t);
    setLang("All");
    setDomain("All");
    setRegion("All");
    setOpen(null);
  };
  const clear = () => {
    setQ("");
    setLang("All");
    setDomain("All");
    setRegion("All");
  };
  const toggleQuote = (id: string) => setQuote((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const quoted = DATASETS.filter((d) => quote.includes(d.id));
  const cat = CATEGORIES.find((c) => c.id === tab);
  const total = DATASETS.length;

  const contactFor = (items: Dataset[]) => navigate(`/contact?need=${encodeURIComponent(needFor(items))}`);

  return (
    <div className="w-full text-left">
      {/* search + heading */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-brand">Data catalogue</span>
          <h3 className="mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-[1.02] tracking-[-0.045em]">Browse AI training datasets by category.</h3>
        </div>
        <label className="flex h-12 w-full items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 focus-within:border-brand/60 md:w-[340px]">
          <Search className="size-4 text-zinc-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search all ${total} datasets…`} className="w-full bg-transparent text-[15px] outline-none placeholder:text-zinc-600" />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search">
              <X className="size-4 text-zinc-500" />
            </button>
          )}
        </label>
      </div>

      {/* sample strip */}
      <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3 md:flex-row md:items-center">
        <span className="shrink-0 px-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">Listen to samples</span>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none]">
          {DATASETS.flatMap(samplesOf).map(({ dataset: d, part }) => {
            const key = `${d.id}:${part.name}`;
            const on = sample.playing === key;
            return (
              <button key={key} type="button" onClick={() => sample.toggle(key, part.sample!)} aria-label={`${on ? "Pause" : "Play"} sample: ${d.name}, ${part.name}`} className={cn("flex shrink-0 items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-[13px] transition-colors", on ? "border-brand bg-brand/15 text-white" : "border-white/12 text-zinc-300 hover:border-white/30")}>
                <span className={cn("grid size-7 place-items-center rounded-full", on ? "bg-brand text-black" : "bg-white text-black")}>{on ? <Pause className="size-3" /> : <Play className="size-3 translate-x-px" />}</span>
                <span className="flex flex-col items-start leading-tight">
                  <span>{d.languages[0]}</span>
                  <span className="text-[11px] text-zinc-500">{part.name}</span>
                </span>
                <span aria-hidden className="ml-1 flex h-4 items-end gap-[2px]">
                  {[0.5, 0.9, 0.6, 1, 0.7].map((h, i) => (
                    <motion.span key={i} className="w-[2px] rounded-full bg-brand" animate={on ? { height: ["30%", `${h * 100}%`, "40%"] } : { height: "30%" }} transition={on ? { duration: 0.6 + i * 0.08, repeat: Infinity, repeatType: "mirror" } : { duration: 0.2 }} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* category tabs */}
      <div role="tablist" aria-label="Dataset categories" className="-mx-4 mt-8 flex gap-1 overflow-x-auto border-b border-white/10 px-4 [scrollbar-width:none] md:mx-0 md:px-0">
        {([["all", "All datasets"], ...CATEGORIES.map((c) => [c.id, c.name])] as [Tab, string][]).map(([id, name], i) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => pickTab(id)} className={cn("relative flex shrink-0 items-baseline gap-2 px-3 pb-3.5 pt-2 text-[15px] transition-colors", tab === id ? "text-white" : "text-zinc-500 hover:text-zinc-200")}>
            <span className={cn("font-mono text-[11px]", tab === id ? "text-brand" : "text-zinc-600")}>{String(i).padStart(2, "0")}</span>
            {name}
            {tab === id && <motion.span layoutId="cat-underline" className="absolute inset-x-0 -bottom-px h-0.5 bg-brand" />}
          </button>
        ))}
      </div>

      {/* category intro */}
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-7">
          <p className="flex items-baseline gap-3">
            <span className="font-mono text-[12px] text-zinc-500">{`${String(CATEGORIES.findIndex((c) => c.id === tab) + 1).padStart(2, "0")} / ${String(CATEGORIES.length).padStart(2, "0")}`}</span>
            <span className="text-[22px] font-medium tracking-[-0.03em]">{cat?.name ?? "All datasets"}</span>
          </p>
          <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-zinc-400">{cat?.text ?? "Speech, broadcast, clinical audio, medical imaging, egocentric video, video, facial and image datasets ready to license, with samples and documentation for evaluation."}</p>
        </motion.div>
      </AnimatePresence>

      {/* filters */}
      <div className="mt-6 grid gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
        {[
          ["Language", lang, setLang, ["All", ...langs]],
          ["Domain / subject area", domain, setDomain, ["All", ...domains]],
          ["Region / country", region, setRegion, ["All", ...regions]],
        ].map(([label, value, set, opts]) => (
          <label key={label as string} className="flex flex-col gap-1 rounded-xl bg-white/[0.04] px-4 py-2.5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">{label as string}</span>
            <span className="relative">
              <select value={value as string} onChange={(e) => (set as (v: string) => void)(e.target.value)} className="w-full appearance-none bg-transparent pr-6 text-[15px] outline-none">
                {(opts as string[]).map((o) => (
                  <option key={o} className="bg-zinc-900">
                    {o}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
            </span>
          </label>
        ))}
        <button type="button" onClick={clear} className="rounded-xl border border-white/12 px-5 py-3 text-[14px] text-zinc-300 transition-colors hover:border-white/30 hover:text-white">
          Clear filters
        </button>
      </div>

      <p className="mt-5 text-[14px] text-zinc-500">
        Showing <span className="text-white">{rows.length ? `1–${rows.length}` : 0}</span> of <span className="text-white">{rows.length}</span> datasets
      </p>

      {/* table */}
      <div className="mt-3 overflow-hidden rounded-2xl border border-white/10">
        <div className="hidden grid-cols-[64px_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500 md:grid">
          <span />
          <span>Dataset name</span>
          <span>Category</span>
          <span>Domain / subject area</span>
          <span>Language(s)</span>
          <span>Qty available</span>
        </div>
        <ul className={cn(compact && "max-h-[720px] overflow-y-auto")} data-lenis-prevent={compact || undefined}>
          {rows.map((d) => {
            const isOpen = open === d.id;
            const inQuote = quote.includes(d.id);
            const catName = CATEGORIES.find((c) => c.id === d.category)!.name;
            return (
              <li key={d.id} className="border-b border-white/[0.07] last:border-0">
                <div className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-x-4 gap-y-2 px-4 py-4 transition-colors hover:bg-white/[0.02] md:grid-cols-[64px_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] md:items-center">
                  <span className="flex items-center gap-1.5 pt-0.5 md:pt-0">
                    <button type="button" onClick={() => setOpen(isOpen ? null : d.id)} aria-expanded={isOpen} aria-label={`${isOpen ? "Hide" : "Show"} details for ${d.name}`} className={cn("grid size-7 place-items-center rounded-lg transition-colors", isOpen ? "bg-brand/15 text-brand" : "text-zinc-400 hover:bg-white/5 hover:text-white")}>
                      {isOpen ? <X className="size-4" /> : <Plus className="size-4" />}
                    </button>
                    <button type="button" onClick={() => toggleQuote(d.id)} aria-pressed={inQuote} aria-label={inQuote ? `Remove ${d.name} from quote` : `Add ${d.name} to quote`} className={cn("grid size-7 place-items-center rounded-lg transition-colors", inQuote ? "bg-brand text-black" : "text-zinc-500 hover:bg-white/5 hover:text-white")}>
                      {inQuote ? <Check className="size-3.5" strokeWidth={3} /> : <Tag className="size-3.5" />}
                    </button>
                  </span>
                  <button type="button" onClick={() => setOpen(isOpen ? null : d.id)} className="text-left">
                    <span className="flex flex-wrap items-center gap-2 text-[16px] font-medium leading-snug tracking-[-0.01em]">
                      {d.name}
                      {samplesOf(d).length > 0 && <span className="rounded-full border border-brand/40 px-1.5 py-px font-mono text-[9.5px] uppercase tracking-[0.08em] text-brand">Sample</span>}
                      {d.parts && d.parts.length > 1 && <span className="rounded-full border border-white/12 px-1.5 py-px font-mono text-[9.5px] uppercase tracking-[0.08em] text-zinc-400">{d.parts.length} {(d.partLabel ?? "parts").toLowerCase()}</span>}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11.5px] text-zinc-500">{d.id}</span>
                  </button>
                  <span className="col-start-2 text-[14px] text-zinc-300 md:col-start-auto">{catName}</span>
                  <span className="col-start-2 flex flex-wrap gap-1.5 md:col-start-auto">
                    {d.domains.map((x) => (
                      <span key={x} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[12px] text-zinc-300">{x}</span>
                    ))}
                  </span>
                  <span className="col-start-2 text-[14px] text-zinc-300 md:col-start-auto">{d.languages.join(", ")}</span>
                  <span className="col-start-2 font-mono text-[14px] text-white md:col-start-auto">{d.qty}</span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }} className="overflow-hidden bg-white/[0.02]">
                      <div className="grid gap-6 px-4 pb-6 pt-2 md:pl-[96px] md:pr-6 lg:grid-cols-[minmax(0,1fr)_auto]">
                        <div>
                          <p className="max-w-3xl text-[15px] leading-relaxed text-zinc-300">{d.text}</p>
                          {d.spec && (
                            <>
                              <span className="mt-5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">Spec sheet</span>
                              <dl className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                                {d.spec.map(([k, v]) => (
                                  <div key={k}>
                                    <dt className="text-[12.5px] text-zinc-500">{k}</dt>
                                    <dd className="mt-1 font-mono text-[13.5px] leading-snug text-zinc-100">{v}</dd>
                                  </div>
                                ))}
                              </dl>
                            </>
                          )}
                          {d.parts && (
                            <>
                              <span className="mt-5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">{d.partLabel ?? "Spec sheet"}</span>
                              <ul className="mt-3 overflow-hidden rounded-xl border border-white/[0.08]">
                                {d.parts.map((p) => {
                                  const key = `${d.id}:${p.name}`;
                                  const on = sample.playing === key;
                                  return (
                                    <li key={p.name} className="grid gap-3 border-b border-white/[0.06] px-4 py-3.5 last:border-0 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)_auto] md:items-center">
                                      <span className="flex items-baseline justify-between gap-3 md:block">
                                        <span className="block text-[14.5px] text-white">{p.name}</span>
                                        <span className="font-mono text-[13px] text-brand md:mt-0.5 md:block">{p.qty}</span>
                                      </span>
                                      <span className="flex flex-wrap gap-x-4 gap-y-1">
                                        {p.spec.map(([k, v]) => (
                                          <span key={k} className="text-[12.5px] text-zinc-500">
                                            {k} <span className="font-mono text-zinc-200">{v}</span>
                                          </span>
                                        ))}
                                      </span>
                                      {p.sample ? (
                                        <button type="button" onClick={() => sample.toggle(key, p.sample!)} aria-label={`${on ? "Pause" : "Play"} sample: ${p.name}`} className={cn("flex h-9 w-fit items-center gap-2 rounded-full px-3.5 text-[13px] transition-colors", on ? "bg-brand text-black" : "border border-brand/50 text-brand hover:bg-brand/10")}>
                                          {on ? <Pause className="size-3.5" /> : <Play className="size-3.5" />} {on ? "Playing" : "Sample"}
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
                          {d.note && <p className="mt-4 text-[12.5px] italic text-zinc-500">{d.note}</p>}
                        </div>
                        <div className="flex flex-wrap items-start gap-2 lg:flex-col lg:items-stretch">
                          <button type="button" onClick={() => toggleQuote(d.id)} className={cn("flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-[14px] transition-colors", inQuote ? "border-brand bg-brand/15 text-brand" : "border-white/15 text-zinc-200 hover:border-white/40")}>
                            {inQuote ? <Check className="size-4" /> : <Tag className="size-4" />} {inQuote ? "Added to quote" : "Add to quote"}
                          </button>
                          <button type="button" onClick={() => contactFor([d])} className="flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-[14px] text-zinc-200 transition-colors hover:border-white/40">
                            <Mail className="size-4" /> Contact sales
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
          {rows.length === 0 && (
            <li className="px-6 py-14 text-center text-[15px] text-zinc-500">
              No datasets match these filters.{" "}
              <button type="button" onClick={clear} className="text-brand underline-offset-4 hover:underline">
                Clear filters
              </button>
            </li>
          )}
        </ul>
      </div>
      <p className="mt-4 text-[13px] text-zinc-500">
        Need something not listed? We also collect and annotate custom datasets to your specification.{" "}
        <Link to="/contact" className="text-zinc-300 underline-offset-4 hover:text-white hover:underline">
          Discuss your requirements
        </Link>
      </p>

      {/* floating quote button */}
      <AnimatePresence>
        {quote.length > 0 && !drawer && (
          <motion.button type="button" onClick={() => setDrawer(true)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-3 rounded-full bg-brand pl-5 pr-2 text-[15px] font-medium text-black shadow-[0_18px_50px_rgba(255,117,0,0.35)]">
            <Tag className="size-4" /> Request a quote
            <span className="grid size-10 place-items-center rounded-full bg-black text-[14px] text-white">{quote.length}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* quote drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside role="dialog" aria-label="Your quote" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }} className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-[#0c0c0e]">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <span className="text-[18px] font-medium">Your quote ({quoted.length})</span>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close quote" className="grid size-9 place-items-center rounded-full hover:bg-white/5">
                  <X className="size-5" />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto px-6 py-4" data-lenis-prevent>
                {quoted.map((d) => (
                  <li key={d.id} className="flex items-start justify-between gap-3 border-b border-white/[0.07] py-4">
                    <span>
                      <span className="block text-[15px]">{d.name}</span>
                      <span className="mt-0.5 block font-mono text-[12px] text-zinc-500">{d.id} · {d.qty}</span>
                    </span>
                    <button type="button" onClick={() => toggleQuote(d.id)} aria-label={`Remove ${d.name}`} className="grid size-8 shrink-0 place-items-center rounded-full text-zinc-500 hover:bg-white/5 hover:text-white">
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
                {quoted.length === 0 && <li className="py-10 text-center text-zinc-500">Your quote is empty.</li>}
              </ul>
              <div className="flex flex-col gap-2 border-t border-white/10 p-6">
                <button type="button" disabled={!quoted.length} onClick={() => contactFor(quoted)} className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand text-[15px] font-medium text-black disabled:opacity-40">
                  Continue to request a quote
                </button>
                <p className="text-center text-[12.5px] text-zinc-500">We’ll share samples, documentation and licensing terms.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
