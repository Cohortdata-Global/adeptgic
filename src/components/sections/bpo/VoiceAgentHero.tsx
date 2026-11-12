import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Grid3x3, Mic, MessageSquare, Pause, PhoneOff, Play, Sheet, Volume2, Webhook } from "lucide-react";
import { CALLS, CALL_FIELDS, LANGS, type Lang } from "@/data/voiceAgents";
import { BlurWords, Eyebrow, HeroCtas, rise, EASE } from "@/components/sections/heroes/parts";
import { useAudio } from "./useAudio";
import { cn } from "@/lib/utils";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * BPO hero: an AI voice agent on a live call. Pick a language and the phone plays the call while the
 * transcript follows the audio and the dashboard fills in what was agreed. With sound off it runs silently.
 */
export function VoiceAgentHero({ ctas }: { ctas: { label: string; href: string }[] }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [lang, setLang] = useState<Lang>("en");
  const call = CALLS[lang];
  const audio = useAudio(`call-${lang}`, call.src);

  // Silent clock: the call plays out without sound until the visitor presses play.
  const [silent, setSilent] = useState(0);
  useEffect(() => {
    setSilent(0);
  }, [lang]);
  useEffect(() => {
    if (audio.playing || !inView || reduced) return undefined;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      setSilent((s) => (s + (now - last) / 1000 > call.duration + 4 ? 0 : s + (now - last) / 1000));
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [audio.playing, inView, reduced, call.duration]);

  const t = reduced ? call.duration : audio.playing ? audio.time : silent;
  const lines = call.lines.filter((l) => l.start <= t);
  const speaking = call.lines.find((l) => l.start <= t && t < l.end);
  const ended = t >= call.duration - 0.2;
  const captured = (after: number) => t >= call.lines[after].end;
  const nextPending = CALL_FIELDS.findIndex((f) => !captured(f.after));
  const L = LANGS.find((l) => l.id === lang)!;

  const pick = (l: Lang) => {
    audio.pause();
    setLang(l);
  };

  return (
    <section className="relative isolate overflow-hidden bg-black pb-16 pt-32 md:pt-40" aria-labelledby="page-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[30%] -z-10 mx-auto h-[520px] max-w-[1200px] bg-[radial-gradient(50%_55%_at_50%_50%,rgba(255,117,0,0.14),transparent_70%)]" />
      <div className="container flex flex-col items-center text-center">
        <motion.div {...rise(0)}>
          <Eyebrow>BPO &amp; Managed Operations · AI voice agents</Eyebrow>
        </motion.div>
        <h1 id="page-title" className="mt-5 max-w-4xl text-[clamp(2.5rem,5.6vw,5rem)] font-medium leading-[1] tracking-[-0.05em]">
          <BlurWords text="Voice agents that speak your customers’ language." />
        </h1>
        <motion.p {...rise(0.6)} className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
          AI agents handle routine calls in English, French, Spanish, German and Hindi, and hand over to a trained team when a call needs a person. Every call is summarised and logged.
        </motion.p>
        <motion.div {...rise(0.75)}>
          <HeroCtas ctas={ctas} className="mt-8 justify-center" />
        </motion.div>

        {/* languages */}
        <motion.div {...rise(0.9)} role="tablist" aria-label="Call language" className="mt-12 flex flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={l.id === lang}
              onClick={() => pick(l.id)}
              className={cn("relative rounded-xl px-4 py-2 text-[15px] transition-colors md:px-5", l.id === lang ? "text-black" : "text-zinc-400 hover:text-white")}
            >
              {l.id === lang && <motion.span layoutId="voice-lang" className="absolute inset-0 rounded-xl bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{l.native}</span>
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1, ease: EASE }}
        className="container mt-10 grid max-w-[1200px] items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]"
      >
        {/* phone */}
        <div className="relative mx-auto h-[640px] w-[320px] rounded-[54px] border border-white/15 bg-gradient-to-b from-zinc-800 to-zinc-950 p-[9px] shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[46px] bg-[radial-gradient(120%_60%_at_50%_0%,#3a1d08,#0b0a0a_60%)]">
            <div className="relative flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[12px] font-medium">
              <span>9:41</span>
              <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
              <span className="h-2.5 w-4 rounded-[3px] border border-white/60" />
            </div>
            <div className="flex flex-col items-center gap-2 pt-3">
              <span className="relative grid size-20 place-items-center rounded-full border border-brand/40 bg-brand/15 text-xl font-semibold">
                {speaking?.who === "agent" && !reduced && <span className="absolute inset-0 animate-ping rounded-full bg-brand/20" />}
                AI
              </span>
              <span className="text-lg font-medium">Northwind Delivery</span>
              <span className="font-mono text-[12px] text-zinc-400">
                {fmt(Math.min(t, call.duration))} · AI agent · {L.label}
              </span>
              {/* live bars */}
              <span className="mt-1 flex h-6 items-end gap-[3px]" aria-hidden>
                {Array.from({ length: 18 }, (_, i) => (
                  <motion.span
                    key={i}
                    className={cn("w-[3px] rounded-full", speaking?.who === "customer" ? "bg-white/70" : "bg-brand")}
                    animate={{ height: speaking && !reduced ? [4, 6 + ((i * 7) % 18), 4] : 4 }}
                    transition={{ duration: 0.5 + (i % 4) * 0.12, repeat: Infinity, ease: "easeInOut" }}
                  />
                ))}
              </span>
            </div>
            <div className="mt-3 flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-4 pb-3 [mask-image:linear-gradient(to_bottom,transparent,#000_30px)]">
              <AnimatePresence initial={false}>
                {lines.slice(-4).map((l) => (
                  <motion.p
                    key={`${lang}-${l.start}`}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={cn(
                      "max-w-[85%] rounded-[18px] px-3.5 py-2 text-left text-[13px] leading-snug",
                      l.who === "agent" ? "self-start rounded-bl-md bg-white/[0.09] text-zinc-100" : "self-end rounded-br-md bg-brand text-black",
                    )}
                  >
                    {l.text}
                  </motion.p>
                ))}
              </AnimatePresence>
              {captured(3) && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto mt-1 flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11.5px] text-emerald-300">
                  <MessageSquare className="size-3" /> SMS confirmation sent
                </motion.span>
              )}
            </div>
            <div className="flex shrink-0 items-center justify-center gap-3 px-6 pb-6 pt-2">
              {[Mic, Grid3x3, Volume2].map((I, i) => (
                <span key={i} className="grid size-12 place-items-center rounded-full bg-white/10">
                  <I className="size-4" />
                </span>
              ))}
              <span className="grid size-12 place-items-center rounded-full bg-red-500">
                <PhoneOff className="size-4" />
              </span>
            </div>
          </div>
        </div>

        {/* dashboard */}
        <div className="flex min-h-[640px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0e] text-left">
          <div className="flex items-center gap-3 border-b border-white/[0.07] px-5 py-4">
            <span className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2.5 rounded-full bg-white/15" />
              ))}
            </span>
            <span className="ml-2 text-[14px] text-zinc-300">
              Adept GIC <span className="text-zinc-600">/</span> Conversations
            </span>
            <span className="ml-auto flex items-center gap-2 font-mono text-[12px] text-zinc-400">
              <span className={cn("size-1.5 rounded-full", ended ? "bg-zinc-500" : "animate-pulse-dot bg-emerald-400")} />
              {ended ? "Call ended" : "On call"} · {fmt(Math.min(t, call.duration))}
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-brand/15 font-medium text-brand">DM</span>
              <span className="flex flex-col">
                <span className="font-medium">Daniel M.</span>
                <span className="font-mono text-[12px] text-zinc-500">+1 ••• ••418 · missed delivery · outbound</span>
              </span>
              <span className="ml-auto rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[12.5px] text-brand">{L.label} · AI agent</span>
            </div>

            <div className="grid overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2">
              {CALL_FIELDS.map((f, i) => {
                const ok = captured(f.after);
                return (
                  <div key={f.label} className={cn("flex flex-col gap-1.5 border-white/10 p-4", i % 2 === 0 && "sm:border-r", i < 2 && "border-b")}>
                    <span className="text-[12.5px] text-zinc-500">{f.label}</span>
                    <AnimatePresence mode="wait">
                      {ok ? (
                        <motion.span key="v" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-[17px] font-medium">
                          {f.value[lang]}
                          <span className="grid size-4 place-items-center rounded-full bg-emerald-400/20">
                            <Check className="size-2.5 text-emerald-300" />
                          </span>
                        </motion.span>
                      ) : (
                        <motion.span key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-[15px] text-zinc-600">
                          <span className={cn("size-1.5 rounded-full", i === nextPending ? "animate-pulse-dot bg-brand" : "bg-zinc-700")} />
                          {i === nextPending ? "Listening…" : "Waiting"}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p key={ended ? "s" : "w"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={cn("text-[14.5px] leading-relaxed", ended ? "text-zinc-200" : "text-zinc-600")}>
                {ended ? "Summary: delivery rebooked for tomorrow 10–12, to be left with a neighbour if the customer is out. Confirmation sent by SMS. No follow-up needed." : "The summary is written the moment the call ends."}
              </motion.p>
            </AnimatePresence>

            <div className="mt-auto grid gap-3 sm:grid-cols-3">
              {[
                { I: MessageSquare, name: "SMS", note: captured(3) ? "Sent mid-call" : "During the call", done: captured(3) },
                { I: Webhook, name: "Your CRM", note: ended ? "Logged" : "After the call", done: ended },
                { I: Sheet, name: "Google Sheets", note: ended ? "Row added" : "After the call", done: ended },
              ].map(({ I, name, note, done }) => (
                <div key={name} className={cn("flex items-center gap-3 rounded-2xl border p-3.5 transition-colors duration-500", done ? "border-emerald-400/30 bg-emerald-400/[0.05]" : "border-dashed border-white/12")}>
                  <span className={cn("grid size-9 place-items-center rounded-lg", done ? "bg-emerald-400/15 text-emerald-300" : "bg-white/[0.05] text-zinc-500")}>
                    <I className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[14px] font-medium">{name}</span>
                    <span className={cn("text-[12.5px]", done ? "text-emerald-300" : "text-zinc-500")}>{note}</span>
                  </span>
                </div>
              ))}
            </div>

            {/* play with sound */}
            <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-5">
              <button
                type="button"
                onClick={() => (audio.playing ? audio.pause() : audio.play(0))}
                className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-[14px] font-medium text-black transition-transform hover:-translate-y-0.5"
              >
                <span className="grid size-9 place-items-center rounded-full bg-black text-white">{audio.playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}</span>
                {audio.playing ? "Pause the call" : `Hear this call in ${L.label}`}
              </button>
              <span className="flex h-8 flex-1 items-center gap-[2px]" aria-hidden>
                {call.peaks.map((p, i) => (
                  <span key={i} className={cn("flex-1 rounded-full transition-colors", i / call.peaks.length < t / call.duration ? "bg-brand" : "bg-white/15")} style={{ height: `${Math.max(12, p * 100)}%` }} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
