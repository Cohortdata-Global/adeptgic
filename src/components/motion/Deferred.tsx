import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Space the section reserves before it mounts, so the page does not jump. */
  minHeight: number;
  id?: string;
  /** How far ahead of the viewport to start loading. */
  margin?: string;
};

/**
 * Mounts a section only when it comes near the viewport.
 * Until then nothing runs: no JS chunk, no timers, no animations, no video requests.
 * Once mounted, `content-visibility: auto` lets the browser skip painting it while it is off screen.
 */
export function Deferred({ children, minHeight, id, margin = "1600px 0px" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return undefined;
    // Jumping to a hash (e.g. #offerings) should mount that section straight away.
    if (id && window.location.hash === `#${id}`) {
      setShow(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [show, margin, id]);

  return (
    <div
      ref={ref}
      id={id}
      className="scroll-mt-24 [content-visibility:auto]"
      style={{ minHeight: show ? undefined : minHeight, containIntrinsicSize: `auto ${minHeight}px` }}
    >
      {show && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  );
}
