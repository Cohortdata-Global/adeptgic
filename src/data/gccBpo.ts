// Homepage GCC and BPO sections. Media paths live here so new clips can be swapped in one place.

export const GCC_CITIES = ["Vijayawada", "Hyderabad"] as const;
export type GccCity = (typeof GCC_CITIES)[number];

/** Background clip for each stage (cut from office tour footage, no branding in frame). */
export const GCC_STAGE_MEDIA = [
  { video: "/media/gcc/tower.mp4", poster: "/media/gcc/tower.jpg" },
  { video: "/media/gcc/floor.mp4", poster: "/media/gcc/floor.jpg" },
  { video: "/media/gcc/cabins.mp4", poster: "/media/gcc/cabins.jpg" },
  { video: "/media/gcc/rows.mp4", poster: "/media/gcc/rows.jpg" },
];

export const GCC_STAGES = [
  { title: "Define", text: "Agree what the centre will own, the roles it needs, and how success is measured." },
  { title: "Build the team", text: "Hire and onboard the first teams against those roles, with leads in place from day one." },
  { title: "Govern", text: "Set up reporting, quality reviews and escalation so you can see how the centre runs." },
  { title: "Scale", text: "Add teams and functions as the work stabilises, under the same governance." },
];

export const GCC_FUNCTIONS = [
  { id: "lead", label: "Leadership", color: "#f4f4f5" },
  { id: "data", label: "AI & data ops", color: "#ff7500" },
  { id: "eng", label: "Engineering", color: "#5aa9ff" },
  { id: "fin", label: "Finance & accounting", color: "#34d399" },
  { id: "cx", label: "Customer support", color: "#b48cff" },
  { id: "qa", label: "Quality & reporting", color: "#facc15" },
] as const;

export type GccFunctionId = (typeof GCC_FUNCTIONS)[number]["id"];

/** Desk pods on the floor plan: which function sits there and the stage (0-3) it appears in. Illustrative. */
export const GCC_PODS: { fn: GccFunctionId; stage: number }[] = [
  { fn: "lead", stage: 0 },
  { fn: "data", stage: 0 },
  { fn: "data", stage: 1 },
  { fn: "eng", stage: 1 },
  { fn: "fin", stage: 1 },
  { fn: "cx", stage: 1 },
  { fn: "qa", stage: 2 },
  { fn: "eng", stage: 3 },
  { fn: "data", stage: 3 },
  { fn: "cx", stage: 3 },
];

export const GCC_GOVERNANCE = ["Weekly delivery review", "Quality scorecard", "Escalation matrix", "Monthly steering"];

export type BpoMessage = { from: "customer" | "agent" | "system"; text: string };
export type BpoScenario = {
  id: string;
  tab: string;
  channel: "chat" | "email" | "ticket";
  header: string;
  subject?: string;
  ref: string;
  customer: string;
  intent: string;
  messages: BpoMessage[];
  /** Procedure steps and the message count at which each is done. */
  steps: { label: string; at: number }[];
  escalation?: number;
};

export const BPO_MEDIA = { video: "/media/company/bpo-floor.mp4", poster: "/media/company/bpo-floor.jpg" };

// Example conversations for the demo; not real customers.
export const BPO_SCENARIOS: BpoScenario[] = [
  {
    id: "chat",
    tab: "Chat",
    channel: "chat",
    header: "Acme Store · Support",
    ref: "#48219",
    customer: "Priya R. · returning customer",
    intent: "Late delivery",
    messages: [
      { from: "customer", text: "Hi, my order #48219 hasn't arrived. It was due Tuesday." },
      { from: "agent", text: "Sorry about that. I can see it's with the courier, let me check the scan history." },
      { from: "agent", text: "It missed a scan at the local hub. I've raised a trace and booked redelivery for tomorrow." },
      { from: "customer", text: "Okay, thanks. Will I get tracking?" },
      { from: "agent", text: "Yes, a new tracking link is on its way to your email now." },
      { from: "system", text: "Resolved · customer confirmed" },
    ],
    steps: [
      { label: "Verify order", at: 2 },
      { label: "Check courier scans", at: 3 },
      { label: "Raise trace and redelivery", at: 3 },
      { label: "Send tracking", at: 5 },
    ],
  },
  {
    id: "email",
    tab: "Email",
    channel: "email",
    header: "Inbox",
    subject: "Blender arrived damaged",
    ref: "#EM-7731",
    customer: "Daniel M. · first order",
    intent: "Refund request",
    messages: [
      { from: "customer", text: "The jug arrived cracked. Photo attached. Can I get a refund?" },
      { from: "agent", text: "Thanks for the photo. The damage is covered under our returns policy." },
      { from: "agent", text: "I've issued a full refund to your original card. You don't need to send it back." },
      { from: "system", text: "Refund posted to the finance queue" },
      { from: "customer", text: "That was quick, thank you!" },
    ],
    steps: [
      { label: "Check photo evidence", at: 2 },
      { label: "Apply returns policy", at: 2 },
      { label: "Issue refund", at: 3 },
      { label: "Post to finance queue", at: 4 },
    ],
  },
  {
    id: "ticket",
    tab: "IT ticket",
    channel: "ticket",
    header: "IT Help",
    ref: "#INC-20417",
    customer: "Sam K. · Finance team",
    intent: "VPN disconnects",
    messages: [
      { from: "customer", text: "VPN keeps disconnecting since this morning's update." },
      { from: "agent", text: "Can you share your device name? I'll check the client version." },
      { from: "customer", text: "LT-2041" },
      { from: "agent", text: "The update reset your VPN profile. Escalating to the network team for a profile push." },
      { from: "system", text: "Escalated to Tier 2 · Network" },
      { from: "agent", text: "Profile pushed. Please restart and reconnect." },
      { from: "customer", text: "Working now, thanks." },
    ],
    steps: [
      { label: "Identify device", at: 3 },
      { label: "Check known issues", at: 4 },
      { label: "Escalate per matrix", at: 5 },
      { label: "Confirm the fix", at: 7 },
    ],
    escalation: 5,
  },
];
