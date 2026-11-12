import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

export type IndexItem = { href: string; name: string; line: string; media: { video?: string; poster: string }; tags?: string[] };

/**
 * A list of big rows. Hovering a row shows its clip in a floating card that follows the cursor
 * (desktop); on touch screens each row simply links through.
 */
export function ServiceIndex({ items, numbered = true }: { items: IndexItem[]; numbered?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 26 });
  const sy = useSpring(y, { stiffness: 260, damping: 26 });

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div ref={ref} className="relative" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <ul className="border-t border-white/12">
        {items.map((it, i) => (
          <li key={it.href} onPointerEnter={() => setHover(i)}>
            <Link to={it.href} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 border-b border-white/12 py-7 md:gap-10 md:py-9">
              <span className="w-8 font-mono text-[12px] text-zinc-600">{numbered ? String(i + 1).padStart(2, "0") : ""}</span>
              <span className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-10">
                <span className={cn("text-[clamp(1.6rem,3.2vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.045em] transition-colors duration-300", hover !== null && hover !== i ? "text-zinc-600" : "text-white")}>
                  {it.name}
                </span>
                <span className="max-w-md text-[14.5px] leading-relaxed text-zinc-500 md:text-right">{it.line}</span>
              </span>
              <span className="grid size-11 place-items-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* floating preview */}
      <AnimatePresence>
        {hover !== null && (
          <motion.div
            key="preview"
            className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[200px] w-[300px] overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-2xl lg:block"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-115%" }}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
          >
            <AnimatePresence mode="popLayout">
              <motion.div key={hover} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                {items[hover].media.video ? (
                  <LoopVideo src={items[hover].media.video!} poster={items[hover].media.poster} className="absolute inset-0" />
                ) : (
                  <img src={items[hover].media.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
                )}
              </motion.div>
            </AnimatePresence>
            {items[hover].tags && (
              <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/70 px-2 py-0.5 font-mono text-[10.5px] text-zinc-200">{items[hover].tags!.slice(0, 2).join(" · ")}</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
