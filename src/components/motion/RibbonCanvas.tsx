import { useEffect, useRef } from "react";

/** A slowly twisting ribbon of lines, drawn on a 2D canvas. Decorative. */
export function RibbonCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const t0 = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const w = c.clientWidth;
      const h = c.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== w * dpr) {
        c.width = w * dpr;
        c.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const t = reduced ? 1.2 : (now - t0) / 1000;
      const cx = w / 2;
      const cy = h * 0.55;
      const R = Math.min(w * 0.42, h * 0.6);
      const rot = t * 0.18;
      const strands = 48;
      for (let s = 0; s < strands; s++) {
        const off = (s / strands - 0.5) * 0.55;
        ctx.beginPath();
        for (let i = 0; i <= 220; i++) {
          const a = (i / 220) * Math.PI * 2;
          const tw = a * 1.5 + rot;
          const rr = R + Math.cos(tw) * off * R;
          const z = Math.sin(tw) * off * R;
          const x = cx + Math.cos(a + rot * 0.6) * rr;
          const y = cy + Math.sin(a + rot * 0.6) * rr * 0.38 + z * 0.9;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const k = s / strands;
        ctx.strokeStyle = `rgba(${Math.round(170 + 85 * k)},${Math.round(170 - 53 * k)},${Math.round(175 - 175 * k)},${0.08 + 0.15 * Math.sin(k * Math.PI)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (reduced) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return <canvas ref={ref} aria-hidden className={className} style={{ width: "100%", height: "100%" }} />;
}
