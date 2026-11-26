import { motion } from "framer-motion";
import { ClipboardCheck, Eye, FileLock2, KeyRound, ShieldCheck, Users } from "lucide-react";
import { Eyebrow } from "@/components/sections/heroes/parts";
import { TRUST } from "@/data/physicalAi";

const ICONS = [FileLock2, KeyRound, ShieldCheck, Users, ClipboardCheck, Eye];

/** "Trusted for sensitive AI programs": a scanning shield beside the six parts of our approach. */
export function TrustPanel() {
  return (
    <section className="container pt-24 md:pt-36" aria-labelledby="pai-trust">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(70%_90%_at_0%_0%,rgba(255,117,0,0.12),transparent_60%)] p-7 md:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <div className="relative mb-8 grid size-28 place-items-center rounded-3xl border border-brand/30 bg-brand/[0.06]">
              <ShieldCheck className="size-12 text-brand" strokeWidth={1.4} />
              <motion.span aria-hidden className="absolute inset-x-3 h-px bg-gradient-to-r from-transparent via-brand to-transparent" animate={{ top: ["15%", "85%", "15%"] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
            </div>
            <Eyebrow>Security & confidentiality</Eyebrow>
            <h2 id="pai-trust" className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.045em]">{TRUST.title}</h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-zinc-400">{TRUST.text}</p>
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">Our approach</span>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {TRUST.approach.map((a, i) => {
                const Icon = ICONS[i];
                return (
                  <motion.li key={a} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-black/30 p-4 transition-colors hover:border-brand/40">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-zinc-300 transition-colors group-hover:bg-brand/15 group-hover:text-brand">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="text-[15px] text-zinc-200">{a}</span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
