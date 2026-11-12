import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = { children: ReactNode; className?: string; index?: number };

/** A bento tile that fades up in turn and lights its border where the cursor is. */
export function BentoTile({ children, className, index = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.15 + index * 0.08, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group/tile relative overflow-hidden rounded-[20px] border border-white/10 bg-[#111114]",
        // Cursor spotlight on the border and surface.
        "before:pointer-events-none before:absolute before:inset-0 before:z-20 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        "before:[background:radial-gradient(260px_circle_at_var(--mx)_var(--my),rgba(255,117,0,0.16),transparent_60%)]",
        "after:pointer-events-none after:absolute after:inset-0 after:z-20 after:rounded-[inherit] after:p-px after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100",
        "after:[background:radial-gradient(220px_circle_at_var(--mx)_var(--my),rgba(255,117,0,0.9),transparent_70%)] after:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
