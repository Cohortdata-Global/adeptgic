import { forwardRef, useCallback, useEffect, useLayoutEffect as useClientLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { CTA, NAV, type NavGroup } from "@/data/navigation";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

// Layout effects only run in the browser; when prerendering, fall back to useEffect (a no-op on the server).
const useLayoutEffect = typeof window === "undefined" ? useEffect : useClientLayoutEffect;

const EASE = [0.2, 0.8, 0.2, 1] as const;
const SPRING = { type: "spring", stiffness: 380, damping: 34 } as const;

/**
 * A floating "island" navbar.
 * Desktop: a highlight slides under the hovered item; items with links grow the island into a panel.
 * After scrolling it shrinks to a compact pill with a progress line; hovering opens it again.
 * Mobile: the island expands into the full menu.
 */
export function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [panel, setPanel] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [compact, setCompact] = useState(false);
  const [inside, setInside] = useState(false);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<number>();
  const openTimer = useRef<number>();
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  /** Close everything now: the panel, the hover pill, and the "pointer is inside" state. */
  const closeAll = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    // Drop mouse-click focus left on a nav link; otherwise the browser restores it when the tab
    // regains focus and the dropdown reopens on its own.
    const a = document.activeElement as HTMLElement | null;
    if (a && navRef.current?.contains(a) && !a.matches(":focus-visible")) a.blur();
    setPanel(null);
    setInside(false);
    setHovered(null);
  }, []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(closeAll, 160);
  }, [closeAll]);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  useMotionValueEvent(scrollY, "change", (y) => {
    setCompact(y > 160);
    // Scrolling with the pointer away from the island means the user has moved on.
    if ((panel !== null || inside) && !navRef.current?.matches(":hover")) closeAll();
  });

  useEffect(() => {
    closeAll();
    setMobile(false);
    // A clicked link keeps focus; drop it so focus doesn't reopen the panel on the next page.
    if (navRef.current?.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
  }, [pathname, closeAll]);

  // Safety net for missed "leave" events: a pointer move or tap anywhere outside the island closes it,
  // as does the window losing focus. Only listens while something is open.
  useEffect(() => {
    if (panel === null && !inside) return undefined;
    const outside = (e: Event) => !navRef.current?.contains(e.target as Node);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && outside(e)) scheduleClose();
    };
    const onDown = (e: PointerEvent) => {
      if (outside(e)) closeAll();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("blur", closeAll);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("blur", closeAll);
    };
  }, [panel, inside, closeAll, scheduleClose]);

  // The mobile menu shows below the lg breakpoint only; close it if the window grows past that.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMobile(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    // Pause smooth scrolling while the menu is open, so the wheel scrolls the menu instead of the page behind it.
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (mobile) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const openPanel = (i: number) => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    if (!NAV[i].links.length) {
      // Items without a dropdown close the panel after a beat, so sweeping across them does not flicker it shut and open.
      closeTimer.current = window.setTimeout(() => setPanel(null), 220);
      return;
    }
    setDirection(panel === null ? 0 : i > panel ? 1 : -1);
    setPanel(i);
  };
  /** Hover intent: when nothing is open, wait for the pointer to rest briefly, so passing over the
   *  navbar on the way to the page doesn't drop a panel over it. Switching between open panels is instant. */
  const hoverPanel = (i: number) => {
    window.clearTimeout(openTimer.current);
    if (panel !== null) return openPanel(i);
    openTimer.current = window.setTimeout(() => openPanel(i), 140);
  };

  const expanded = !compact || inside || panel !== null;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <LayoutGroup>
        <nav
          ref={navRef}
          aria-label="Main"
          // Hover behaviour is for mice only: touch taps fire "enter" but never "leave", which left the panel stuck open.
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            window.clearTimeout(closeTimer.current);
            setInside(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") scheduleClose();
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) closeAll();
          }}
          style={{ borderRadius: 26 }}
          className={cn(
            "pointer-events-auto relative w-full overflow-hidden border transition-[max-width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] border-white/10 bg-zinc-950/85 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md",
            expanded ? "max-w-[1180px]" : "max-w-[420px]",
            mobile && "max-w-none",
          )}
        >
          {/* top row */}
          <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-2 md:h-[60px]">
            <Link to="/" aria-label="Adept GIC home" className="shrink-0">
              <img src="/media/brand/adeptgic-logo-white.png" alt="Adept GIC" className="h-8 w-auto" />
            </Link>

            <AnimatePresence initial={false} mode="popLayout">
              {expanded ? (
                <motion.ul
                  key="links"
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.25 }}
                  className="hidden items-center lg:flex"
                  onMouseLeave={() => setHovered(null)}
                >
                  {NAV.map((g, i) => (
                    <li key={g.label} className="relative">
                      <Link
                        to={g.href}
                        onPointerEnter={(e) => {
                          if (e.pointerType !== "mouse") return;
                          setHovered(g.label);
                          hoverPanel(i);
                        }}
                        onPointerLeave={() => window.clearTimeout(openTimer.current)}
                        // Keyboard focus only: focus restored after a mouse click must not open the panel.
                        onFocus={(e) => {
                          if (e.currentTarget.matches(":focus-visible")) openPanel(i);
                        }}
                        aria-expanded={g.links.length ? panel === i : undefined}
                        className={cn(
                          "relative z-10 flex items-center gap-1 px-3.5 py-2 text-[13.5px] transition-colors",
                          panel === i || hovered === g.label ? "text-white" : "text-zinc-400",
                        )}
                      >
                        {g.label}
                        {g.links.length > 0 && <ChevronDown className={cn("size-3 transition-transform duration-300", panel === i && "rotate-180")} />}
                      </Link>
                      {hovered === g.label && (
                        <motion.span layoutId="nav-hover" transition={SPRING} className="absolute inset-0 rounded-full bg-white/[0.07]" />
                      )}
                    </li>
                  ))}
                </motion.ul>
              ) : (
                <motion.span
                  key="compact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 lg:flex"
                >
                  <Menu className="size-3.5" /> Menu
                </motion.span>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-1.5">
              <div className="hidden sm:block">
                <Magnetic>
                  <Link
                    to={CTA.href}
                    className="group relative flex h-10 items-center gap-1.5 overflow-hidden rounded-full bg-brand px-4 text-[13.5px] font-medium text-black"
                  >
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-full">{CTA.label}</span>
                      <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0">
                        {CTA.label}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                  </Link>
                </Magnetic>
              </div>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full text-zinc-300 hover:bg-white/5 lg:hidden"
                aria-label={mobile ? "Close menu" : "Open menu"}
                aria-expanded={mobile}
                onClick={() => setMobile((m) => !m)}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={mobile ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* desktop panel */}
          <DesktopPanel panel={panel} direction={direction} />

          {/* mobile menu */}
          <AnimatePresence initial={false}>{mobile && <MobilePanel onClose={() => setMobile(false)} />}</AnimatePresence>

          {/* scroll progress */}
          <motion.span aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-brand/80" />
        </nav>
      </LayoutGroup>
    </header>
  );
}

/** Panel area under the top row. Its height follows the measured content, so switching groups glides instead of snapping. */
function DesktopPanel({ panel, direction }: { panel: number | null; direction: number }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const open = panel !== null;
  // Keep the last group on screen while the panel closes, so it folds away instead of emptying first.
  const last = useRef<number | null>(null);
  if (panel !== null) last.current = panel;
  const shown = panel ?? last.current;

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    setHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{ height: open ? height : 0, opacity: open ? 1 : 0 }}
      transition={{ height: { duration: 0.45, ease: EASE }, opacity: { duration: open ? 0.25 : 0.2 } }}
      className="hidden overflow-hidden lg:block"
      aria-hidden={!open}
    >
      <div ref={innerRef} className="relative border-t border-white/[0.07]">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          {shown !== null && <Panel key={shown} group={NAV[shown]} direction={direction} />}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

const Panel = forwardRef<HTMLDivElement, { group: NavGroup; direction: number }>(function Panel({ group, direction }, ref) {
  return (
    <motion.div
      ref={ref}
      custom={direction}
      initial={{ opacity: 0, x: direction * 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction * -40 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="grid grid-cols-[minmax(0,1fr)_300px] gap-6 p-5"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between px-3">
          <Link to={group.href} className="group flex items-center gap-2 text-lg font-medium tracking-[-0.02em]">
            {group.label}
            <ArrowUpRight className="size-4 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          {group.summary && <span className="text-[13px] text-zinc-500">{group.summary}</span>}
        </div>
        <ul className="grid grid-cols-2 gap-1">
          {group.links.map((l, i) => (
            <motion.li key={l.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i + 0.05, duration: 0.3 }}>
              <Link to={l.href} className="group flex items-center justify-between rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
                <span className="flex flex-col">
                  <span className="flex items-center gap-2 text-[14.5px] text-zinc-100">
                    {l.label}
                    {l.badge && <span className="rounded-full bg-brand px-1.5 py-px font-mono text-[9.5px] font-medium uppercase tracking-[0.08em] text-black">{l.badge}</span>}
                  </span>
                  {l.description && <span className="text-[12.5px] text-zinc-500">{l.description}</span>}
                </span>
                <span className="grid size-7 place-items-center rounded-full border border-white/10 opacity-0 transition-all group-hover:opacity-100">
                  <ArrowUpRight className="size-3.5 text-brand" />
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
      {group.feature ? (
        <Link to={group.feature.href ?? group.href} className="group relative h-[230px] overflow-hidden rounded-2xl">
          {group.feature.video ? (
            <LoopVideo src={group.feature.video} poster={group.feature.poster} className="transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <img src={group.feature.poster} alt="" className="h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-0.5">
            <span className="font-medium">{group.feature.title}</span>
            <span className="text-[12.5px] text-zinc-300">{group.feature.text}</span>
          </div>
        </Link>
      ) : (
        <div className="flex flex-col justify-end gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">{group.label}</span>
          <span className="text-sm text-zinc-400">See how the same delivery approach adapts to different data, systems and operating requirements.</span>
        </div>
      )}
    </motion.div>
  );
});

function MobilePanel({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "calc(100svh - 92px)", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      data-lenis-prevent
      className="overflow-y-auto overscroll-contain border-t border-white/[0.07] lg:hidden"
    >
      <div className="flex min-h-full flex-col px-5 pb-6 pt-2">
        {NAV.map((g, i) => (
          <motion.div key={g.label} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05 }} className="border-b border-white/[0.07]">
            {g.links.length ? (
              <button
                type="button"
                onClick={() => setOpen(open === g.label ? null : g.label)}
                aria-expanded={open === g.label}
                className="flex w-full items-center justify-between py-4 text-left text-[26px] tracking-[-0.03em]"
              >
                {g.label}
                <ChevronDown className={cn("size-5 text-zinc-500 transition-transform", open === g.label && "rotate-180 text-brand")} />
              </button>
            ) : (
              <Link to={g.href} onClick={onClose} className="block py-4 text-[26px] tracking-[-0.03em]">
                {g.label}
              </Link>
            )}
            <AnimatePresence initial={false}>
              {open === g.label && (
                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link to={l.href} onClick={onClose} className="flex items-center justify-between py-2.5 text-zinc-400">
                        <span className="flex items-center gap-2">
                          {l.label}
                          {l.badge && <span className="rounded-full bg-brand px-1.5 py-px font-mono text-[9.5px] uppercase text-black">{l.badge}</span>}
                        </span>
                        <ArrowUpRight className="size-4 text-zinc-600" />
                      </Link>
                    </li>
                  ))}
                  <li className="h-3" />
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
        <Link to={CTA.href} onClick={onClose} className="mt-auto flex h-14 items-center justify-center gap-2 rounded-full bg-brand text-base font-medium text-black">
          {CTA.label} <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </motion.div>
  );
}
