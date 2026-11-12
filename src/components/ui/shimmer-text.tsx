import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Text with a light band that sweeps across it on a loop. */
export function ShimmerText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("shimmer-text", className)}>{children}</span>;
}
