// AI voice agents on the BPO page. Audio is generated with open-source Piper TTS voices
// (see docs/JOURNAL.md for each voice's licence); the timings and waveforms come from voiceManifest.json.
import manifest from "./voiceManifest.json";

export type Lang = "en" | "hi" | "fr" | "es" | "de";

export const LANGS: { id: Lang; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English" },
  { id: "fr", label: "French", native: "Français" },
  { id: "es", label: "Spanish", native: "Español" },
  { id: "de", label: "German", native: "Deutsch" },
  { id: "hi", label: "Hindi", native: "हिन्दी" },
];

export type Clip = { src: string; duration: number; text: string; peaks: number[] };
export type CallLine = { who: "agent" | "customer"; text: string; start: number; end: number };
export type Call = { src: string; duration: number; lines: CallLine[]; peaks: number[] };

export const CALLS = manifest.calls as Record<Lang, Call>;

/** What the dashboard captures during the call, and after which line it appears. */
export const CALL_FIELDS: { label: string; value: Record<Lang, string>; after: number }[] = [
  { label: "Order", value: { en: "#48219 · parcel", hi: "#48219 · पार्सल", fr: "#48219 · colis", es: "#48219 · paquete", de: "#48219 · Paket" }, after: 0 },
  { label: "New delivery slot", value: { en: "Tomorrow, 10–12", hi: "कल, 10–12", fr: "Demain, 10h–12h", es: "Mañana, 10–12", de: "Morgen, 10–12 Uhr" }, after: 1 },
  { label: "Instruction", value: { en: "Leave with neighbour", hi: "पड़ोसी को दें", fr: "Laisser au voisin", es: "Dejar con el vecino", de: "Beim Nachbarn abgeben" }, after: 2 },
  { label: "Confirmation", value: { en: "SMS sent", hi: "SMS भेजा गया", fr: "SMS envoyé", es: "SMS enviado", de: "SMS gesendet" }, after: 3 },
];

export type Persona = {
  id: "ava" | "priya" | "noah" | "arjun" | "leo";
  name: string;
  gender: "Female" | "Male";
  voice: string;
  sector: string;
  task: string;
  direction: "Outbound" | "Inbound";
  clips: Partial<Record<Lang, Clip>>;
};

const P = manifest.personas as Record<Persona["id"], Partial<Record<Lang, Clip>>>;

export const PERSONAS: Persona[] = [
  { id: "ava", name: "Ava", gender: "Female", voice: "V-01", sector: "Healthcare", task: "Confirms an appointment or finds a better time", direction: "Outbound", clips: P.ava },
  { id: "noah", name: "Noah", gender: "Male", voice: "V-02", sector: "Insurance", task: "Follows up a quote request and qualifies the lead", direction: "Outbound", clips: P.noah },
  { id: "priya", name: "Priya", gender: "Female", voice: "V-03", sector: "E-commerce", task: "Confirms a cash-on-delivery order and address", direction: "Outbound", clips: P.priya },
  { id: "arjun", name: "Arjun", gender: "Male", voice: "V-04", sector: "IT service desk", task: "Tells a user their repair is ready and books pickup", direction: "Outbound", clips: P.arjun },
  { id: "leo", name: "Leo", gender: "Male", voice: "V-05", sector: "Restaurants", task: "Confirms a table booking", direction: "Outbound", clips: P.leo },
];
