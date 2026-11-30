import { type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { RibbonCanvas } from "@/components/motion/RibbonCanvas";
import { DataCatalog } from "@/components/sections/catalog/DataCatalog";

/** Closing call to action with the three details the team needs to scope a first engagement.
 *  With `catalog`, the dataset catalogue (with quote and contact sales) replaces the short form. */
export function CtaSection({ catalog = false }: { catalog?: boolean }) {
  const navigate = useNavigate();
  // The short form has no contact fields, so it hands its answers to the full contact form (which sends to info@adeptgic.com).
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const need = [`Priority: ${f.get("priority")}`, f.get("volume") && `Volume or team size: ${f.get("volume")}`, f.get("start") && `Target start: ${f.get("start")}`].filter(Boolean).join("\n");
    navigate(`/contact?need=${encodeURIComponent(need + "\n\n")}`);
  };
  return (
    <section className="relative isolate overflow-hidden py-32 md:py-48" aria-labelledby="cta-title">
      <RibbonCanvas className="absolute inset-0 -z-10" />
      <div className="container flex flex-col items-center text-center">
        <h2 id="cta-title" className="text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[0.94] tracking-[-0.06em]">
          Tell us what you
          <br />
          need to <span className="font-mono font-normal tracking-[-0.08em] text-brand">deliver.</span>
        </h2>
        <p className="mt-6 max-w-lg text-zinc-400">
          {catalog
            ? "Browse ready-to-license datasets, add them to a quote, or talk to sales about custom collection and annotation."
            : "Share your priority, expected volumes or team size, and target start date. We'll use those details to scope a first engagement with you."}
        </p>
        {catalog && (
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mt-14 w-full max-w-[1300px] rounded-[28px] border border-white/10 bg-zinc-950/85 p-5 backdrop-blur-xl md:p-10">
            <DataCatalog />
          </motion.div>
        )}

        {!catalog && (
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 grid w-full max-w-4xl gap-2 rounded-2xl border border-white/12 bg-zinc-950/80 p-2 text-left backdrop-blur-xl md:grid-cols-[repeat(3,minmax(0,1fr))_auto]"
        >
          <label className="flex flex-col gap-1 rounded-xl bg-white/[0.04] px-4 py-3">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">Priority</span>
            <select name="priority" className="bg-transparent text-[15px] outline-none">
              <option className="bg-zinc-900">AI &amp; data work</option>
              <option className="bg-zinc-900">GCC setup</option>
              <option className="bg-zinc-900">Support or back office</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 rounded-xl bg-white/[0.04] px-4 py-3">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">Volume or team size</span>
            <input name="volume" placeholder="e.g. 50k frames / 20 people" className="bg-transparent text-[15px] outline-none placeholder:text-zinc-600" />
          </label>
          <label className="flex flex-col gap-1 rounded-xl bg-white/[0.04] px-4 py-3">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">Target start</span>
            <input name="start" placeholder="e.g. January" className="bg-transparent text-[15px] outline-none placeholder:text-zinc-600" />
          </label>
          <button type="submit" className="rounded-xl bg-brand px-6 py-4 text-[15px] font-medium text-black transition-colors hover:bg-[#ff8a26]">
            Discuss Your Requirements
          </button>
        </motion.form>
        )}
      </div>
    </section>
  );
}
