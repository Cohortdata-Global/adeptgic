import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = { src: string; poster: string; className?: string; label?: string };

/**
 * Muted looping clip, built to stay cheap:
 * - the file and its poster are only requested when the clip comes near the screen,
 * - it plays only while visible and pauses off screen or when the tab is hidden.
 */
export function LoopVideo({ src, poster, className, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  // Attach the source once the clip is within ~1 screen of the viewport.
  useEffect(() => {
    const v = ref.current;
    if (!v || near) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, [near]);

  // Play only while on screen and the tab is visible.
  useEffect(() => {
    const v = ref.current;
    if (!v || !near) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) v.play().catch(() => undefined);
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      v.pause();
    };
  }, [near, src]);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={near ? poster : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("h-full w-full bg-[#111114] object-cover", className)}
    />
  );
}
