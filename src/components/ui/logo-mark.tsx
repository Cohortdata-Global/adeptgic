import { cn } from "@/lib/utils";

type Props = { src: string; name: string; height: number; className?: string };

/**
 * A client logo shown in white, which fades to its brand colours when its `group` parent is hovered.
 * The colour file is the `-dark` version of `src`, made to read on black.
 */
export function LogoMark({ src, name, height, className }: Props) {
  return (
    <span className={cn("relative flex items-center justify-center", className)} style={{ height }}>
      <img
        src={src}
        alt={name}
        loading="lazy"
        className="h-full max-w-full object-contain opacity-60 transition-opacity duration-500 [filter:brightness(0)_invert(1)] group-hover:opacity-0"
      />
      <img
        src={src.replace(/\.(png|svg)$/, "-dark.$1")}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute h-full max-w-full object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </span>
  );
}
