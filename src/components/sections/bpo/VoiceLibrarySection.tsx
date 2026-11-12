import { useState } from "react";
import { motion } from "framer-motion";
import { Pause, PhoneOutgoing, Play, Sparkles } from "lucide-react";
import { LANGS, PERSONAS, type Lang, type Persona } from "@/data/voiceAgents";
import { SectionHead } from "@/components/sections/heroes/parts";
import { useAudio } from "./useAudio";
import { cn } from "@/lib/utils";

/** One agent: pick a language, press play, and the waveform fills as the clip plays. */
function VoiceCard({ p, index }: { p: Persona; index: number }) {
  const langs = LANGS.filter((l) => p.clips[l.id]);
  const [lang, setLang] = useState<Lang>(langs[0].id);
  const clip = p.clips[lang]!;
  const audio = useAudio(`${p.id}-${lang}`, clip.src);
  const progress = audio.playing || audio.time ? audio.time / clip.duration : 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.6 }}
      className={cn("flex flex-col gap-5 rounded-3xl border bg-white/[0.02] p-6 transition-colors", audio.playing ? "border-brand/40" : "border-white/10 hover:border-white/20")}
    >
      <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.1em] text-zinc-500">
        <span>{p.sector}</span>
        <span className="[font-variant-numeric:tabular-nums]">0:{String(Math.round(clip.duration)).padStart(2, "0")}</span>
      </div>
      <h3 className="min-h-[3.2rem] text-[19px] font-medium leading-snug tracking-[-0.02em]">{p.task}</h3>
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-brand/15 text-[14px] font-medium text-brand">{p.name[0]}</span>
        <span className="text-[14.5px]">
          {p.name} <span className="text-zinc-500">· {p.gender} · Voice {p.voice}</span>
        </span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[12px] text-zinc-400">
          <PhoneOutgoing className="size-3" /> {p.direction}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${p.name}'s languages`}>
        {langs.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => {
              audio.pause();
              setLang(l.id);
            }}
            aria-pressed={l.id === lang}
            className={cn("rounded-full border px-3 py-1 text-[12.5px] transition-colors", l.id === lang ? "border-white bg-white text-black" : "border-white/15 text-zinc-400 hover:text-white")}
          >
            {l.native}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={audio.toggle}
          aria-label={`${audio.playing ? "Pause" : "Play"} ${p.name} in ${langs.find((l) => l.id === lang)!.label}`}
          className={cn("grid size-12 shrink-0 place-items-center rounded-full transition-transform hover:scale-105", audio.playing ? "bg-brand text-black" : "bg-white text-black")}
        >
          {audio.playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
        </button>
        <span className="flex h-10 flex-1 items-center gap-[2px]" aria-hidden>
          {clip.peaks.map((v, i) => (
            <span key={i} className={cn("flex-1 rounded-full transition-colors duration-150", i / clip.peaks.length < progress ? "bg-brand" : "bg-white/20")} style={{ height: `${Math.max(10, v * 100)}%` }} />
          ))}
        </span>
      </div>
      <p className="line-clamp-2 text-[13px] italic leading-relaxed text-zinc-500">“{clip.text}”</p>
    </motion.article>
  );
}

/** "Hear our voices": four agents, each in three languages. */
export function VoiceLibrarySection() {
  return (
    <section id="voices" className="container scroll-mt-28 pt-20 md:pt-28" aria-labelledby="voices-title">
      <SectionHead id="voices-title" eyebrow="Hear our voices" lines={["Four agents,", "five languages."]} side="Each agent speaks three of English, French, Spanish, German and Hindi, with American English throughout. Pick a language on a card and press play." />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {PERSONAS.map((p, i) => (
          <VoiceCard key={p.id} p={p} index={i} />
        ))}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-dashed border-white/12 p-6 md:col-span-2 md:flex-row md:items-center xl:col-span-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-zinc-500">Coming soon</span>
          <div>
            <h3 className="text-[19px] font-medium tracking-[-0.02em]">Talk to an agent yourself</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-zinc-500">A short live call in your browser, in the language you choose.</p>
          </div>
          <span className="flex items-center gap-2 text-[13px] text-zinc-400">
            <Sparkles className="size-4 text-brand" /> Demo voices; production voices are chosen per client.
          </span>
        </div>
      </div>
    </section>
  );
}
