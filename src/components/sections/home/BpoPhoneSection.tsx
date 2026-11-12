import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, Mail, MessageCircle, Ticket } from "lucide-react";
import { BPO_MEDIA, BPO_SCENARIOS, type BpoMessage, type BpoScenario } from "@/data/gccBpo";
import { LoopVideo } from "@/components/motion/LoopVideo";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const STEP_MS = 1700;
const HOLD_MS = 3200;
const ICONS = { chat: MessageCircle, email: Mail, ticket: Ticket } as const;

function TypingDots() {
  return (
    <span className="flex gap-1 px-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-zinc-400"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

/** One message, styled for the channel. */
function Message({ m, channel }: { m: BpoMessage; channel: BpoScenario["channel"] }) {
  if (m.from === "system") {
    return (
      <div className="flex justify-center">
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] text-emerald-300">{m.text}</span>
      </div>
    );
  }
  const mine = m.from === "agent";
  if (channel === "email") {
    return (
      <div className={cn("rounded-2xl border p-3", mine ? "border-brand/30 bg-brand/[0.07]" : "border-white/10 bg-white/[0.04]")}>
        <span className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className={mine ? "text-brand" : "text-zinc-300"}>{mine ? "Support team" : "Customer"}</span>
          <span>{mine ? "Re:" : "From"}</span>
        </span>
        <p className="mt-1.5 text-[13px] leading-snug text-zinc-200">{m.text}</p>
      </div>
    );
  }
  if (channel === "ticket") {
    return (
      <div className="relative pl-5">
        <span className={cn("absolute left-0 top-1.5 size-2 rounded-full", mine ? "bg-brand" : "bg-zinc-400")} />
        <span className="text-[11px] text-zinc-500">{mine ? "Agent" : "Requester"}</span>
        <p className="text-[13px] leading-snug text-zinc-200">{m.text}</p>
      </div>
    );
  }
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <p
        className={cn(
          "max-w-[82%] rounded-[18px] px-3.5 py-2 text-[13px] leading-snug",
          mine ? "rounded-br-md bg-brand text-black" : "rounded-bl-md bg-white/[0.09] text-zinc-100",
        )}
      >
        {m.text}
      </p>
    </div>
  );
}

/** The phone: a conversation that plays out message by message. */
function Phone({ s, shown }: { s: BpoScenario; shown: number }) {
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [shown, s.id]);
  const next = s.messages[shown];
  const Icon = ICONS[s.channel];

  return (
    <div className="relative mx-auto h-[600px] w-[296px] shrink-0 rounded-[52px] border border-white/15 bg-gradient-to-b from-zinc-800 to-zinc-900 p-[9px] shadow-[0_40px_120px_rgba(0,0,0,0.7),0_0_0_1px_rgba(0,0,0,0.6)_inset]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[44px] bg-[#0a0a0b]">
        {/* status bar + island */}
        <div className="relative flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[12px] font-medium">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-white/60" />
          </span>
        </div>
        {/* app header */}
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3 }}
            className="flex shrink-0 items-center gap-2.5 border-b border-white/[0.07] px-4 pb-3"
          >
            <ChevronLeft className="size-4 text-brand" />
            <span className="grid size-8 place-items-center rounded-full bg-white/[0.08]">
              <Icon className="size-4 text-zinc-200" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[13.5px] font-medium">{s.subject ?? s.header}</span>
              <span className="flex items-center gap-1 text-[11px] text-zinc-500">
                {s.channel === "chat" && <span className="size-1.5 rounded-full bg-emerald-400" />}
                {s.channel === "chat" ? "Agent online" : `${s.header} · ${s.ref}`}
              </span>
            </span>
          </motion.div>
        </AnimatePresence>
        {/* thread */}
        <div ref={scroller} className="flex flex-1 flex-col gap-2.5 overflow-hidden px-3.5 py-4 [mask-image:linear-gradient(to_bottom,transparent,#000_28px)]">
          <AnimatePresence initial={false}>
            {s.messages.slice(0, shown).map((m, i) => (
              <motion.div
                key={`${s.id}-${i}`}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <Message m={m} channel={s.channel} />
              </motion.div>
            ))}
          </AnimatePresence>
          {next && next.from !== "system" && (
            <motion.div
              key={`typing-${s.id}-${shown}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn("flex", next.from === "agent" ? "justify-end" : "justify-start")}
            >
              <span className={cn("rounded-[18px] px-3 py-1.5", next.from === "agent" ? "bg-brand/25" : "bg-white/[0.07]")}>
                <TypingDots />
              </span>
            </motion.div>
          )}
        </div>
        {/* composer */}
        <div className="mx-3 mb-3 flex h-10 shrink-0 items-center rounded-full border border-white/10 px-4 text-[12.5px] text-zinc-600">
          {s.channel === "email" ? "Reply…" : s.channel === "ticket" ? "Add a comment…" : "Message…"}
        </div>
        <span className="mx-auto mb-2 h-1 w-28 shrink-0 rounded-full bg-white/40" />
      </div>
    </div>
  );
}

/** Agent console: procedure steps tick, the status and escalation path update, and a timer runs. */
function Console({ s, shown, done }: { s: BpoScenario; shown: number; done: boolean }) {
  const status = done ? "Resolved" : shown <= 1 ? "New" : s.escalation && shown >= s.escalation ? "Escalated" : "In progress";
  const tone = { New: "text-sky-300 border-sky-400/30 bg-sky-400/10", "In progress": "text-brand border-brand/30 bg-brand/10", Escalated: "text-amber-300 border-amber-300/30 bg-amber-300/10", Resolved: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10" }[status];
  const tier = s.escalation && shown >= s.escalation ? 1 : 0;
  const secs = shown * 47;
  const clock = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <div className="flex w-full flex-col gap-4 rounded-3xl border border-white/10 bg-black/70 p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Agent console</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={status}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={cn("rounded-full border px-2.5 py-0.5 text-[11.5px]", tone)}
          >
            {status}
          </motion.span>
        </AnimatePresence>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-[13px]">
        {[
          ["Reference", s.ref],
          ["Handle time", clock],
          ["Customer", s.customer],
          ["Intent", s.intent],
        ].map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-[11px] text-zinc-500">{k}</dt>
            <dd className="truncate font-mono text-zinc-200 [font-variant-numeric:tabular-nums]">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-white/[0.08] pt-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Documented procedure</span>
        <ul className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
          {s.steps.map((st) => {
            const ok = shown >= st.at;
            return (
              <li key={st.label} className={cn("flex items-center gap-2.5 transition-colors duration-500", ok ? "text-zinc-100" : "text-zinc-600")}>
                <motion.span
                  className="grid size-[18px] place-items-center rounded-md border"
                  animate={{ backgroundColor: ok ? "#34d399" : "rgba(0,0,0,0)", borderColor: ok ? "#34d399" : "rgba(255,255,255,0.12)" }}
                  transition={{ duration: 0.3 }}
                >
                  {ok && <Check className="size-3 text-black" />}
                </motion.span>
                {st.label}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-white/[0.08] pt-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Escalation path</span>
        <div className="mt-3 flex items-center gap-1.5 text-[12px]">
          {["Tier 1", "Tier 2", "Client owner"].map((t, i) => (
            <span key={t} className="flex items-center gap-1.5">
              <span
                className={cn(
                  "rounded-md border px-2 py-1 transition-colors duration-500",
                  i === tier ? "border-brand/50 bg-brand/15 text-brand" : i < tier ? "border-white/15 text-zinc-400" : "border-white/[0.07] text-zinc-600",
                )}
              >
                {t}
              </span>
              {i < 2 && <span className="text-zinc-700">→</span>}
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-[12.5px]"
          >
            <span className="text-emerald-300">Sampled for QA review</span>
            <span className="text-zinc-400">closed to procedure</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** BPO: a phone plays a real-feeling support conversation while the agent console beside it follows the procedure. */
export function BpoPhoneSection({ asHero = false }: { asHero?: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const Heading = asHero ? "h1" : "h2";
  const s = BPO_SCENARIOS[active];
  const done = shown >= s.messages.length;

  useEffect(() => {
    if (reduced) {
      setShown(s.messages.length);
      return undefined;
    }
    if (!inView) return undefined;
    const id = window.setTimeout(
      () => {
        if (done) {
          setActive((a) => (a + 1) % BPO_SCENARIOS.length);
          setShown(0);
        } else setShown((n) => n + 1);
      },
      done ? HOLD_MS : shown === 0 ? 600 : STEP_MS,
    );
    return () => window.clearTimeout(id);
  }, [shown, done, inView, reduced, s.messages.length]);

  const pick = (i: number) => {
    setActive(i);
    setShown(reduced ? BPO_SCENARIOS[i].messages.length : 0);
  };

  return (
    <section ref={ref} className={cn("container", asHero ? "pb-6 pt-32 md:pt-40" : "pt-24 md:pt-40")} aria-labelledby={asHero ? "page-title" : "bpo-title"}>
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[12px] uppercase text-brand">BPO &amp; Managed Operations</span>
          <Heading id={asHero ? "page-title" : "bpo-title"} className="mt-4 text-[clamp(2.6rem,5.6vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.055em]">
            Support queues,
            <br />
            <span className="text-zinc-600">handled end to end.</span>
          </Heading>
        </div>
        <p className="max-w-[420px] leading-relaxed text-zinc-500">
          Trained teams run chat, email and ticket queues on documented procedures, with clear escalation paths back to you.
        </p>
      </div>
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0d]">
        <LoopVideo src={BPO_MEDIA.video} poster={BPO_MEDIA.poster} className="absolute inset-0 opacity-[0.16]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgba(255,117,0,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0d]/60 via-transparent to-[#0b0b0d]" />

        <div className="relative grid items-center gap-10 p-6 md:p-12 lg:grid-cols-[minmax(0,1fr)_296px_minmax(0,1fr)] lg:gap-12">
          {/* copy + channel tabs */}
          <div className="flex flex-col gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Pick a queue</span>
            <div className="flex flex-col gap-2" role="tablist" aria-label="Support channel">
              {BPO_SCENARIOS.map((sc, i) => {
                const Icon = ICONS[sc.channel];
                const on = i === active;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => pick(i)}
                    className={cn(
                      "relative flex items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors",
                      on ? "border-white/15 bg-white/[0.06]" : "border-white/[0.06] hover:bg-white/[0.03]",
                    )}
                  >
                    <Icon className={cn("size-4", on ? "text-brand" : "text-zinc-500")} />
                    <span className={cn("flex-1 text-[15px]", on ? "text-white" : "text-zinc-400")}>{sc.tab}</span>
                    <span className="text-[12px] text-zinc-500">{sc.intent}</span>
                    {on && (
                      <motion.span
                        aria-hidden
                        className="absolute bottom-0 left-0 h-0.5 bg-brand"
                        animate={{ width: `${(Math.min(shown, sc.messages.length) / sc.messages.length) * 100}%` }}
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <Link to="/bpo-managed-operations" className="group inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white">
              Explore BPO &amp; Managed Operations
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: EASE }}>
            <Phone s={s} shown={shown} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.15, duration: 0.9, ease: EASE }}>
            <Console s={s} shown={shown} done={done} />
            <p className="mt-3 text-center font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-600">Example conversation</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
