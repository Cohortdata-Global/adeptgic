import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = { src: string; poster: string; className?: string; label?: string };

/** Muted looping clip that only plays while it is on screen. */
export function LoopVideo({ src, poster, className, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => undefined);
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
