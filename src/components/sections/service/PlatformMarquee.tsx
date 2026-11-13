import { Marquee } from "@/components/motion/Marquee";
import type { Platform } from "@/data/services2027";

/** The tools a team works in, as an endless strip of name + use cards. Pauses on hover. */
export function PlatformMarquee({ eyebrow, title, platforms }: { eyebrow: string; title: string; platforms: Platform[] }) {
  const list = platforms.length < 7 ? [...platforms, ...platforms] : platforms;
  return (
    <section className="pt-24 md:pt-32" aria-label={title}>
      <div className="container mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-brand">{eyebrow}</span>
          <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.04em]">{title}</h2>
        </div>
        <p className="max-w-sm text-[14.5px] text-zinc-500">We work inside your existing systems and accounts.</p>
      </div>
      <div className="[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <Marquee duration={50} pauseOnHover>
          {list.map((p, i) => (
            <div key={`${p.name}-${i}`} className="mx-1.5 flex w-[280px] flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 transition-colors hover:border-brand/40">
              <span className="text-[17px] font-medium tracking-[-0.02em]">{p.name}</span>
              <span className="text-[13px] leading-snug text-zinc-500">{p.use}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
