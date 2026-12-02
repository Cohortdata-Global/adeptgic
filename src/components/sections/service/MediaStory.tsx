import { motion } from "framer-motion";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { Eyebrow } from "@/components/sections/heroes/parts";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  eyebrow: string;
  lines: [string, string];
  text: string;
  /** Numbered points with a short explanation, or a plain checklist. */
  points?: { title: string; text: string }[];
  items?: string[];
  media: { video?: string; image: string; caption?: string };
  reverse?: boolean;
  /** Portrait media (for vertical clips). */
  portrait?: boolean;
};

/** Split section: a large clip or photo beside a headline, a paragraph and points. */
export function MediaStory({ id, eyebrow, lines, text, points, items, media, reverse, portrait }: Props) {
  return (
    <section className="container pt-24 md:pt-36" aria-labelledby={id}>
      <div className={cn("grid items-center gap-10 lg:gap-16", portrait ? "lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]" : "lg:grid-cols-2")}>
        <motion.div
          initial={{ opacity: 0, x: reverse ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className={cn("relative", reverse && "lg:order-2", portrait && "mx-auto w-full max-w-[440px]")}
        >
          <div className={cn("relative overflow-hidden rounded-[28px] border border-white/10 bg-zinc-900", portrait ? "aspect-[4/5]" : "aspect-[16/11]")}>
            {media.video ? (
              <LoopVideo src={media.video} poster={media.image} label={media.caption ?? lines.join(" ")} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <img src={media.image} alt={media.caption ?? ""} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            )}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-brand/10" />
          </div>
          {media.caption && (
            <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/75 px-4 py-3 backdrop-blur-md md:left-auto md:right-6 md:max-w-[330px]">
              <span className="size-2 shrink-0 animate-pulse rounded-full bg-brand" />
              <span className="text-[13px] leading-snug text-zinc-300">{media.caption}</span>
            </div>
          )}
        </motion.div>

        <div className={cn(reverse && "lg:order-1")}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id} className="mt-4 text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.045em]">
            {lines[0]}
            <br />
            <span className="text-zinc-500">{lines[1]}</span>
          </h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-zinc-400">{text}</p>
          {points && (
            <ol className="mt-8 flex flex-col">
              {points.map((p, i) => (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2 border-t border-white/10 py-4 last:border-b"
                >
                  <span className="pt-0.5 font-mono text-[12px] text-zinc-600 transition-colors group-hover:text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-[17px] font-medium tracking-[-0.02em]">{p.title}</span>
                    <span className="mt-1 block text-[14.5px] leading-relaxed text-zinc-500">{p.text}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
          )}
          {items && (
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {items.map((x, i) => (
                <motion.li key={x} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3 text-[15px] text-zinc-300">
                  <span className="mt-[9px] h-px w-4 shrink-0 bg-brand" />
                  {x}
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
