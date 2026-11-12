import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = { className?: string; accent?: string; breakEvery?: number };

/** The Adept "a" in 3D. Breaks apart every few seconds and on click; tilts toward the cursor. */
export function AdeptMark({ className, accent = "#ff7500", breakEvery = 10 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    // Load Three.js only when the hero mounts, so it stays out of the main bundle.
    import("./adeptMarkScene").then(({ mountAdeptMark }) => {
      if (!cancelled) dispose = mountAdeptMark(canvas, { accent, reducedMotion: reduced, breakEvery });
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [accent, reduced, breakEvery]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="The Adept mark in 3D. Click it to break it apart."
      className={cn("block h-full w-full cursor-pointer", className)}
    />
  );
}
