import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = { children: ReactNode; reverse?: boolean; duration?: number; className?: string; pauseOnHover?: boolean };

/** Endless horizontal loop. Children are rendered twice so the loop is seamless. */
export function Marquee({ children, reverse, duration = 40, className, pauseOnHover }: Props) {
  return (
    <div className={cn("group flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
