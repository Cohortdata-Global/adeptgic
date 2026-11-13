import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

export type Tile = {
  title: string;
  text?: string;
  /** Short muted clip; `image` is its poster (or the photo when there is no clip). */
  video?: string;
  image: string;
  /** Layout hints for the bento grid. */
  size?: "hero" | "tall" | "wide" | "base";
  tag?: string;
  /** Makes the whole tile a link. */
  href?: string;
};

const SIZE = {
  hero: "md:col-span-2 md:row-span-2",
  tall: "md:row-span-2",
  wide: "md:col-span-2",
  base: "",
};

/** Bento of clips and photos with captions; clips loop silently once they're near the viewport. */
export function ClipMosaic({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="grid auto-rows-[260px] gap-3 md:grid-cols-4 md:auto-rows-[230px]">
      {tiles.map((t, i) => (
        <motion.figure
          key={t.title}
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ delay: (i % 4) * 0.08, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className={cn("group relative overflow-hidden rounded-[22px] border border-white/10 bg-zinc-900", SIZE[t.size ?? "base"], t.size === "tall" && "row-span-2")}
        >
          {t.video ? (
            <LoopVideo src={t.video} poster={t.image} label={t.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]" />
          ) : (
            <img src={t.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]" />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          {t.tag && (
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-200 backdrop-blur">
              {t.video && <span className="size-1.5 animate-pulse rounded-full bg-brand" />}
              {t.tag}
            </span>
          )}
          <figcaption className="absolute inset-x-0 bottom-0 p-5">
            <h3 className={cn("flex items-start justify-between gap-3 font-medium leading-tight tracking-[-0.025em]", t.size === "hero" ? "text-[clamp(1.4rem,2.4vw,2rem)]" : "text-[18px]")}>
              {t.href ? (
                <Link to={t.href} className="after:absolute after:inset-0 after:content-['']">
                  {t.title}
                </Link>
              ) : (
                t.title
              )}
              {t.href && <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
            </h3>
            {t.text && <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-zinc-300/90">{t.text}</p>}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
