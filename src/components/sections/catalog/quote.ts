import { useRef, useState } from "react";
import type { Dataset } from "@/data/datasets";

/** Prefilled text for the contact form when quoting datasets. */
export const needFor = (items: Dataset[]) =>
  `I'd like a quote for these datasets:\n${items.map((d) => `• ${d.name} (${d.id}) — ${d.qty}`).join("\n")}\n\nIntended use / model:\nLicence type and timeline:`;

/** One shared audio element for every sample button, so only one clip plays at a time. */
export function useSample() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const toggle = (id: string, src: string) => {
    if (!audio.current) {
      audio.current = new Audio();
      audio.current.onended = () => setPlaying(null);
    }
    const a = audio.current;
    if (playing === id) {
      a.pause();
      setPlaying(null);
      return;
    }
    a.src = src;
    a.currentTime = 0;
    a.play().then(() => setPlaying(id)).catch(() => setPlaying(null));
  };
  return { playing, toggle };
}
