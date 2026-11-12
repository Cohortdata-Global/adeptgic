import { motion } from "framer-motion";
import { CLIENT_LOGOS } from "@/data/clients";
import { LogoMark } from "@/components/ui/logo-mark";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/**
 * Client logo wall. Logos sit in white on black; hovering a cell fades the logo into its
 * brand colours (a version made for dark backgrounds) and shows the client name. The cell stays black.
 */
export function ClientLogosSection() {
  return (
    <section className="container pt-20 md:pt-28" aria-labelledby="clients-title">
      <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[12px] uppercase text-brand">Clients</span>
          <h2 id="clients-title" className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            Teams we&rsquo;ve delivered for
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-zinc-500">Technology services, retail, healthcare and industry, from India to North America.</p>
      </div>

      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4 lg:grid-cols-7">
        {CLIENT_LOGOS.map((c, i) => (
          <motion.li
            key={c.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ delay: (i % 7) * 0.05 + Math.floor(i / 7) * 0.12, duration: 0.6, ease: EASE }}
            className="group relative flex h-24 items-center justify-center overflow-hidden bg-black md:h-28"
          >
            {c.href && (
              <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} website (opens in a new tab)`} className="absolute inset-0 z-10" />
            )}
            {/* faint glow behind the logo on hover; the cell stays black */}
            <span aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(255,255,255,0.07),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <LogoMark src={c.src} name={c.name} height={c.h} className="w-[72%] transition-transform duration-500 group-hover:-translate-y-1.5" />
            <span className="absolute bottom-2 left-1/2 max-w-[92%] -translate-x-1/2 translate-y-2 truncate whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {c.short ?? c.name}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
