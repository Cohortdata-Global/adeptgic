import { useEffect, useRef, useState } from "react";

// One audio element for the whole page, so starting one clip stops any other.
let shared: HTMLAudioElement | null = null;
let owner: string | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function el() {
  if (!shared) {
    shared = new Audio();
    shared.preload = "none";
    ["play", "pause", "ended", "timeupdate", "loadedmetadata"].forEach((e) => shared!.addEventListener(e, emit));
  }
  return shared;
}

/** Play/pause a clip by id; returns whether this clip is the one playing and its current time. */
export function useAudio(id: string, src: string) {
  const [, force] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
      if (owner === id) shared?.pause();
    };
  }, [id]);

  const mine = owner === id && !!shared;
  const playing = mine && !shared!.paused && !shared!.ended;

  // Smooth progress while playing (timeupdate only fires ~4 times a second).
  useEffect(() => {
    if (!playing) return undefined;
    const tick = () => {
      force((n) => n + 1);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing]);

  const play = (from = 0) => {
    const a = el();
    if (owner !== id || a.src !== new URL(src, location.href).href) {
      a.src = src;
      owner = id;
    }
    a.currentTime = from;
    a.play().catch(() => undefined);
    emit();
  };
  const pause = () => {
    if (owner === id) shared?.pause();
  };
  const toggle = () => (playing ? pause() : play(mine && shared!.currentTime < (shared!.duration || 0) - 0.1 ? shared!.currentTime : 0));

  return { playing, time: mine ? shared!.currentTime : 0, play, pause, toggle };
}
