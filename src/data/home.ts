// Content for the homepage sections that are not covered by offerings, industries or offices.

export type MarqueeItem = { text: string; outline?: boolean } | { video: string; poster: string } | { image: string } | { star: true };

export const MARQUEE_ROWS: MarqueeItem[][] = [
  [
    { text: "Data Annotation" },
    { video: "/media/ai/seg-crossing.mp4", poster: "/media/ai/seg-crossing.jpg" },
    { text: "Model Evaluation", outline: true },
    { star: true },
    { text: "Audio & Speech" },
    { video: "/media/ai/waveform.mp4", poster: "/media/ai/waveform.jpg" },
    { text: "Process Automation", outline: true },
    { star: true },
  ],
  [
    { text: "GCC Setup", outline: true },
    { image: "/media/company/open-office.jpg" },
    { text: "Dedicated Teams" },
    { star: true },
    { text: "Customer Support", outline: true },
    { video: "/media/company/bpo-floor.mp4", poster: "/media/company/bpo-floor.jpg" },
    { text: "Back Office" },
    { star: true },
  ],
];

export const COUNTERS = [
  { value: 3, suffix: "", label: "service pillars" },
  { value: 4, suffix: "", label: "offices in 3 countries" },
  { value: 24, suffix: "h", label: "delivery day across time zones", accent: true },
];

/** "Work you can see": each step changes what the delivery console shows. */
export type ConsoleRow = { label: string; state: string; tone: "good" | "warn" | "muted" };
export type ConsoleMetric = { label: string; value: number; tone: "good" | "warn"; note: string };
export type WorkStep = {
  number: string;
  title: string;
  text: string;
  console: {
    tab: string;
    status: string;
    listTitle: string;
    image: string;
    note: string;
    metricsTitle: string;
    rows: ConsoleRow[];
    metrics: ConsoleMetric[];
  };
};

export const WORK_STEPS: WorkStep[] = [
  {
    number: "01",
    title: "Scope",
    text: "Agree the work, quality standards and who owns decisions.",
    console: {
      tab: "Scope · Urban segmentation",
      status: "Drafting spec",
      listTitle: "DECISIONS",
      image: "/media/company/hero-city.jpg",
      note: "Taxonomy v1 shared with your lead: 14 classes, 6 attributes.",
      metricsTitle: "SCOPE",
      rows: [
        { label: "Classes", state: "Agreed", tone: "good" },
        { label: "Edge cases", state: "Open", tone: "warn" },
        { label: "Owners", state: "Named", tone: "good" },
        { label: "Volume", state: "Estimated", tone: "muted" },
      ],
      metrics: [
        { label: "Spec complete", value: 70, tone: "warn", note: "awaiting edge cases" },
        { label: "Sample set", value: 100, tone: "good", note: "ready" },
        { label: "Sign-off", value: 30, tone: "warn", note: "with your lead" },
      ],
    },
  },
  {
    number: "02",
    title: "Pilot",
    text: "Launch a pilot or an initial team.",
    console: {
      tab: "Pilot · Urban segmentation",
      status: "Week 2 of 4",
      listTitle: "BATCHES",
      image: "/media/ai/seg-crossing.jpg",
      note: "14 frames with occluded cyclists sent to your lead for a guideline decision.",
      metricsTitle: "AGREED STANDARDS",
      rows: [
        { label: "B-01", state: "Accepted", tone: "good" },
        { label: "B-02", state: "Accepted", tone: "good" },
        { label: "B-03", state: "In review", tone: "warn" },
        { label: "B-04", state: "Queued", tone: "muted" },
      ],
      metrics: [
        { label: "Label accuracy", value: 88, tone: "warn", note: "target [x]% · current [x]%" },
        { label: "Turnaround", value: 100, tone: "good", note: "on schedule" },
        { label: "Guideline coverage", value: 72, tone: "warn", note: "3 edge cases open" },
      ],
    },
  },
  {
    number: "03",
    title: "Review",
    text: "Check delivery against the standards.",
    console: {
      tab: "Review · Batch B-03",
      status: "Audit in progress",
      listTitle: "AUDIT SAMPLE",
      image: "/media/ai/aerial-boxes.jpg",
      note: "Second reviewer disagreed on 6 boxes. Resolved against guideline 4.2.",
      metricsTitle: "AUDIT",
      rows: [
        { label: "Sample 1", state: "Pass", tone: "good" },
        { label: "Sample 2", state: "Pass", tone: "good" },
        { label: "Sample 3", state: "Fixed", tone: "warn" },
        { label: "Sample 4", state: "Pass", tone: "good" },
      ],
      metrics: [
        { label: "Agreement", value: 92, tone: "good", note: "between reviewers" },
        { label: "Rework", value: 12, tone: "warn", note: "returned to labellers" },
        { label: "Report", value: 100, tone: "good", note: "sent to your lead" },
      ],
    },
  },
  {
    number: "04",
    title: "Expand",
    text: "Grow scope as the work stabilises.",
    console: {
      tab: "Expand · 3 more cities",
      status: "Scaling team",
      listTitle: "NEXT",
      image: "/media/ai/aerial-traffic.jpg",
      note: "Pilot accepted. Adding aerial tracking and 3 more cities next month.",
      metricsTitle: "PLAN",
      rows: [
        { label: "Team", state: "+8 people", tone: "good" },
        { label: "Cities", state: "+3", tone: "good" },
        { label: "Modality", state: "Aerial", tone: "warn" },
        { label: "Review", state: "Weekly", tone: "muted" },
      ],
      metrics: [
        { label: "Hiring", value: 60, tone: "warn", note: "trained on your spec" },
        { label: "Tooling", value: 100, tone: "good", note: "in your platform" },
        { label: "Governance", value: 100, tone: "good", note: "monthly business review" },
      ],
    },
  },
];

/** "What one labelled frame holds": boxes (in % of the frame) and the four callouts. */
export const FRAME_BOXES = [
  { left: 22, top: 30, width: 8, height: 9, tone: "brand" },
  { left: 41, top: 52, width: 8.5, height: 9, tone: "brand" },
  { left: 60, top: 36, width: 10.5, height: 10, tone: "blue" },
  { left: 73, top: 62, width: 7, height: 8, tone: "flag" },
] as const;

export const FRAME_CALLOUTS = [
  { label: "Class", text: "car · truck · bus · trailer", corner: "tl" },
  { label: "Attributes", text: "moving · lane 3 · track #0412", corner: "tr" },
  { label: "Review", text: "Second reviewer checks before delivery.", corner: "bl" },
  { label: "Flagged", text: "Dashed box: unclear, sent to your lead.", corner: "br" },
] as const;
