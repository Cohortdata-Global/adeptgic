import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Camera, Film, ShieldCheck } from "lucide-react";
import type { FaceLandmarker as FaceLandmarkerType } from "@mediapipe/tasks-vision";
import { FACE_CLIP, FACE_MODEL, MEDIAPIPE_WASM } from "@/data/aiData";
import { cn } from "@/lib/utils";

type Vision = typeof import("@mediapipe/tasks-vision");
type Loaded = { lm: FaceLandmarkerType; mod: Vision; delegate: "GPU" | "CPU" };
type Source = "clip" | "camera";
type Status = "loading" | "camera-wait" | "camera-denied" | "running" | "no-face" | "clip-missing" | "error";
type Blend = { name: string; score: number };

// One landmarker for the whole page; the ~10 MB runtime and model are only fetched when this demo first appears.
let pending: Promise<Loaded> | null = null;
function loadLandmarker(): Promise<Loaded> {
  pending ??= (async () => {
    const mod = await import("@mediapipe/tasks-vision");
    const vision = await mod.FilesetResolver.forVisionTasks(MEDIAPIPE_WASM);
    const make = (delegate: "GPU" | "CPU") =>
      mod.FaceLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: FACE_MODEL, delegate },
        runningMode: "VIDEO",
        numFaces: 1,
        outputFaceBlendshapes: true,
      });
    try {
      return { lm: await make("GPU"), mod, delegate: "GPU" as const };
    } catch {
      return { lm: await make("CPU"), mod, delegate: "CPU" as const };
    }
  })().catch((e) => {
    pending = null;
    throw e;
  });
  return pending;
}

const STATUS_TEXT: Partial<Record<Status, string>> = {
  loading: "Loading the face model…",
  "camera-wait": "Waiting for camera permission…",
  "camera-denied": "Camera access was blocked. Allow it from the address bar, or switch back to the sample clip.",
  "clip-missing": "The sample clip isn't available. Try your camera instead.",
  error: "The face model couldn't start in this browser.",
};

/**
 * MediaPipe Face Landmarker running in the browser: 478 landmarks drawn as a mesh, and the strongest of the
 * 52 expression blendshapes listed live. Plays a sample clip by default; "Live camera" switches to the webcam.
 */
export function FaceLandmarkerDemo({ onLiveChange }: { onLiveChange?: (live: boolean) => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inView = useInView(wrapRef, { amount: 0.2 });

  const [source, setSource] = useState<Source>("clip");
  const [model, setModel] = useState<Loaded | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [blends, setBlends] = useState<Blend[]>([]);
  const [ms, setMs] = useState(0);

  // Load the model once the demo is on screen.
  useEffect(() => {
    if (!inView || model) return;
    loadLandmarker()
      .then(setModel)
      .catch(() => setStatus("error"));
  }, [inView, model]);

  useEffect(() => {
    onLiveChange?.(source === "camera");
    // Leaving the demo (e.g. clicking another tab) turns the camera off, so the cycle can resume.
    return () => onLiveChange?.(false);
  }, [source, onLiveChange]);

  // Wire the video element to the chosen source.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    let cancelled = false;
    const stopCamera = () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };

    if (source === "clip") {
      stopCamera();
      video.srcObject = null;
      video.src = FACE_CLIP;
      video.loop = true;
      setStatus((s) => (s === "error" ? s : model ? "running" : "loading"));
    } else {
      setStatus("camera-wait");
      video.removeAttribute("src");
      navigator.mediaDevices
        ?.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" }, audio: false })
        .then((stream) => {
          if (cancelled) return stream.getTracks().forEach((t) => t.stop());
          streamRef.current = stream;
          video.srcObject = stream;
          setStatus(model ? "running" : "loading");
        })
        .catch(() => !cancelled && setStatus("camera-denied"));
    }
    return () => {
      cancelled = true;
    };
    // model only decides the status label here; re-wiring the source when it loads is not needed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);

  useEffect(() => () => streamRef.current?.getTracks().forEach((t) => t.stop()), []);

  // Play only while visible.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) v.play().catch(() => undefined);
    else v.pause();
  }, [inView, source, status]);

  // Detection loop. It only restarts when something blocks or unblocks it, not on every readout update.
  const blocked = status === "camera-wait" || status === "camera-denied" || status === "clip-missing" || status === "error";
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!model || !video || !canvas || !inView) return undefined;
    if (blocked) return undefined;
    setStatus((s) => (s === "loading" ? "running" : s));

    const ctx = canvas.getContext("2d")!;
    const { lm, mod } = model;
    const draw = new mod.DrawingUtils(ctx);
    const FL = mod.FaceLandmarker;
    let raf = 0;
    let last = -1;
    let lastUi = 0;
    let avg = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || video.readyState < 2 || video.currentTime === last) return;
      last = video.currentTime;
      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      const t0 = performance.now();
      const res = lm.detectForVideo(video, t0);
      avg = avg ? avg * 0.9 + (performance.now() - t0) * 0.1 : performance.now() - t0;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = Math.max(1, canvas.width / 900);
      for (const pts of res.faceLandmarks) {
        draw.drawConnectors(pts, FL.FACE_LANDMARKS_TESSELATION, { color: "rgba(255,255,255,0.22)", lineWidth: 0.6 * w });
        draw.drawConnectors(pts, FL.FACE_LANDMARKS_FACE_OVAL, { color: "rgba(255,255,255,0.85)", lineWidth: 1.4 * w });
        for (const part of [FL.FACE_LANDMARKS_LEFT_EYE, FL.FACE_LANDMARKS_RIGHT_EYE, FL.FACE_LANDMARKS_LEFT_EYEBROW, FL.FACE_LANDMARKS_RIGHT_EYEBROW, FL.FACE_LANDMARKS_LIPS]) {
          draw.drawConnectors(pts, part, { color: "#ff7500", lineWidth: 1.6 * w });
        }
        draw.drawConnectors(pts, FL.FACE_LANDMARKS_LEFT_IRIS, { color: "#ffb066", lineWidth: 1.4 * w });
        draw.drawConnectors(pts, FL.FACE_LANDMARKS_RIGHT_IRIS, { color: "#ffb066", lineWidth: 1.4 * w });
      }

      // Update the readout ~8 times a second rather than every frame.
      if (t0 - lastUi > 125) {
        lastUi = t0;
        setMs(Math.round(avg));
        const cats = res.faceBlendshapes[0]?.categories ?? [];
        setBlends(
          cats
            .filter((c) => c.categoryName !== "_neutral")
            .sort((a, b) => b.score - a.score)
            .slice(0, 5)
            .map((c) => ({ name: c.categoryName, score: c.score })),
        );
        setStatus(res.faceLandmarks.length ? "running" : "no-face");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [model, inView, blocked]);

  const mirrored = source === "camera";
  const overlay = STATUS_TEXT[status];
  const top = blends[0];

  return (
    <div ref={wrapRef} className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      {/* stage */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10]">
        <video
          ref={videoRef}
          muted
          playsInline
          poster={source === "clip" ? FACE_CLIP.replace(".mp4", ".jpg") : undefined}
          onError={() => source === "clip" && setStatus("clip-missing")}
          className={cn("absolute inset-0 h-full w-full object-cover", mirrored && "-scale-x-100")}
        />
        <canvas ref={canvasRef} className={cn("pointer-events-none absolute inset-0 h-full w-full object-cover", mirrored && "-scale-x-100")} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
          <AnimatePresence mode="popLayout">
            {top && status === "running" && (
              <motion.span
                key={top.name}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[12px] text-zinc-200"
              >
                Blendshape · {top.name} {Math.round(top.score * 100)}%
              </motion.span>
            )}
          </AnimatePresence>
          <span className="ml-auto flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[12px] text-zinc-300">
            <span className={cn("size-1.5 rounded-full", status === "running" ? "animate-pulse-dot bg-emerald-400" : "bg-zinc-500")} />
            Live ML{model && status === "running" ? ` · ${ms} ms · ${model.delegate}` : ""}
          </span>
        </div>

        <AnimatePresence>
          {overlay && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-6 bottom-6 mx-auto max-w-sm rounded-2xl border border-white/10 bg-black/75 p-4 text-center text-[13.5px] text-zinc-200"
            >
              {overlay}
              {(status === "loading" || status === "camera-wait") && (
                <span className="mt-3 block h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.span className="block h-full w-1/3 rounded-full bg-brand" animate={{ x: ["-100%", "300%"] }} transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }} />
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        {source === "clip" && status === "running" && (
          <motion.button
            type="button"
            onClick={() => setSource("camera")}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-[13px] font-medium text-black shadow-[0_8px_30px_rgba(255,117,0,0.35)] transition-transform hover:-translate-y-0.5"
          >
            <Camera className="size-3.5" /> Try it live
          </motion.button>
        )}
        {status === "no-face" && (
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[12.5px] text-zinc-300">Looking for a face…</span>
        )}
      </div>

      {/* readout */}
      <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.02] p-5">
        <div>
          <span className="flex items-center gap-2 text-[15px] font-medium">
            <span className="size-2 rounded-full bg-brand" /> Face Landmarker
          </span>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-500">478 3D face landmarks and 52 expression blendshapes, predicted live in your browser.</p>
        </div>

        {/* source: a glowing call to action for the camera, the clip as a quiet way back */}
        {source === "clip" ? (
          <button
            type="button"
            onClick={() => setSource("camera")}
            className="group relative overflow-hidden rounded-2xl p-px text-left"
          >
            <span aria-hidden className="absolute inset-[-60%] animate-[spin_3.5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#ff7500_70deg,#ffd0a3_110deg,transparent_170deg)]" />
            <span className="relative flex items-center gap-3.5 rounded-[15px] bg-[#140d08] px-4 py-3.5 transition-colors group-hover:bg-[#1c1209]">
              <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-brand text-black">
                <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand/40" />
                <Camera className="relative size-[18px]" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[15px] font-medium text-white">Try it on your face</span>
                <span className="text-[12.5px] text-zinc-400">Turn on your camera and watch the mesh follow you</span>
              </span>
              <ArrowRight className="ml-auto size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="flex items-center gap-2 text-[13.5px] text-zinc-200">
              <span className="size-2 animate-pulse-dot rounded-full bg-red-500" /> Camera on
            </span>
            <button
              type="button"
              onClick={() => setSource("clip")}
              className="ml-auto flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[12.5px] text-zinc-300 hover:border-white/35"
            >
              <Film className="size-3.5" /> Back to sample clip
            </button>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">Top blendshapes</span>
          {(blends.length ? blends : Array.from({ length: 5 }, (_, i) => ({ name: `·`.repeat(i + 3), score: 0 }))).map((b, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <span className="flex justify-between text-[13px]">
                <span className={cn("font-mono", b.score ? "text-zinc-200" : "text-zinc-700")}>{b.score ? b.name : "—"}</span>
                <span className="font-mono text-zinc-400 [font-variant-numeric:tabular-nums]">{Math.round(b.score * 100)}%</span>
              </span>
              <span className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
                <motion.span className="block h-full rounded-full bg-brand" animate={{ width: `${b.score * 100}%` }} transition={{ duration: 0.15, ease: "linear" }} />
              </span>
            </div>
          ))}
        </div>

        <p className="flex items-start gap-2 border-t border-white/[0.08] pt-4 text-[12.5px] leading-relaxed text-zinc-500">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald-400" />
          Runs on your device. Camera video never leaves your browser.
        </p>
      </div>
    </div>
  );
}
