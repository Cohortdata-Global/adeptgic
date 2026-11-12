// Homepage "AI training data" section. Draft copy: confirm with the team before launch.

/** The podcast clip for the face demo. Drop a 5–7 second clip here (see docs/JOURNAL.md for the cut command). */
export const FACE_CLIP = "/media/ai-data/face-podcast.mp4";
export const FACE_MODEL = "/models/face_landmarker.task";
/** WASM runtime for MediaPipe, pinned to the installed @mediapipe/tasks-vision version. */
export const MEDIAPIPE_WASM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm";

export type AiDataTab = {
  id: "face" | "voice" | "ego" | "tasks";
  tab: string;
  title: string;
  text: string;
  video?: { src: string; poster: string; fig: string };
  collect?: string[];
  delivered?: string[];
  /** Short labels that appear over the clip one after another. */
  cues?: string[];
};

export const AI_DATA_TABS: AiDataTab[] = [
  {
    id: "face",
    tab: "Face data",
    title: "Face and expression data",
    text: "Consented face video for landmark, expression and liveness models, captured and checked to your specification.",
  },
  {
    id: "ego",
    tab: "Egocentric video",
    title: "Egocentric video",
    text: "First-person video of hands at work, for models that need to see tasks the way people do them.",
    video: { src: "/media/ai-data/ego-fold.mp4", poster: "/media/ai-data/ego-fold.jpg", fig: "Head-mounted capture · hand pose" },
    collect: ["First-person video from head-mounted cameras", "Hands, objects and the actions between them", "Everyday tasks, recorded step by step"],
    delivered: ["Hand pose", "Action segments", "Task labels"],
    cues: ["grasp · shirt", "fold · left sleeve", "smooth · fabric", "release"],
  },
  {
    id: "tasks",
    tab: "Task demonstrations",
    title: "Task demonstrations for training",
    text: "Multi-camera recordings of real tasks, synchronised and packaged as training datasets.",
    video: { src: "/media/ai-data/ego-kitchen.mp4", poster: "/media/ai-data/ego-kitchen.jpg", fig: "Multi-view capture · 4 cameras" },
    collect: ["Multi-camera recordings of real tasks", "Synchronised views and timestamps", "Repeated across people, rooms and objects"],
    delivered: ["Your schema", "Quality checks", "Versioned datasets"],
    cues: ["4 views · synced", "task · place fruit on plate", "episode 0127 · QA pass"],
  },
  {
    id: "voice",
    tab: "Voice data",
    title: "Voice and speech data",
    text: "Recorded speech for recognition, voice and conversational models, with the metadata each clip needs.",
    video: { src: "/media/ai/waveform.mp4", poster: "/media/ai/waveform.jpg", fig: "Speech capture · two speakers" },
    collect: ["Scripted prompts and natural conversation", "Many speakers, accents and languages", "Quiet rooms and real-world noise"],
    delivered: ["Speaker metadata", "Consent records", "Timestamped transcripts"],
    cues: ["SPK_01 · 00:00.4 · “Can you check my order status?”", "SPK_02 · 00:02.1 · “Sure, what's the order number?”", "SPK_01 · 00:03.8 · “It's four eight two one nine.”"],
  },
];
