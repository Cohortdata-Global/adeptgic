import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis smooth scrolling for the whole page. Off when the visitor prefers reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    // lerp 0.14 follows the wheel more closely than 0.1, so scrolling feels smooth without lagging behind.
    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1, touchMultiplier: 1.4, autoRaf: true });
    // Exposed so route changes can jump to the top without Lenis easing back to the old position.
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    return () => lenis.destroy();
  }, []);
}
