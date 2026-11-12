import { bpoClip } from "./bpoClips";
// "Our Offerings" on the homepage. Copy from the navigation and copy doc.

export type Offering = {
  id: string;
  number: string;
  label: string;
  title: string;
  text: string;
  services: string[];
  cta: { label: string; href: string };
  video: string;
  poster: string;
};

export const OFFERINGS: Offering[] = [
  {
    id: "ai-data",
    number: "01",
    label: "AI & Data Services",
    title: "Training data, evaluation and automation.",
    text: "Prepare data for model training, label image and speech datasets, evaluate model outputs, and automate document and ticket workflows.",
    services: ["AI Data Operations", "Data Annotation", "Audio & Speech Data", "Model Evaluation", "Process Automation", "Applied AI & Data Engineering"],
    cta: { label: "Explore AI & Data Services", href: "/ai-data-services" },
    video: "/media/ai/lidar-split.mp4",
    poster: "/media/ai/lidar-split.jpg",
  },
  {
    id: "gcc",
    number: "02",
    label: "GCC Services",
    title: "Set up or grow your Global Capability Centre in India.",
    text: "Define what the centre will own, build the team, and establish governance and reporting as operations scale.",
    services: ["GCC Setup & Operations", "Dedicated Offshore Teams", "Technology & Managed Delivery"],
    cta: { label: "Explore GCC Services", href: "/gcc-services" },
    video: "/media/gcc/floor.mp4",
    poster: "/media/gcc/floor.jpg",
  },
  {
    id: "bpo",
    number: "03",
    label: "BPO & Managed Operations",
    title: "Customer support and back office, run to agreed measures.",
    text: "Run customer support and business processes with trained teams, documented procedures, and clear escalation paths. Begin with chat, email, tickets, or a defined back-office queue.",
    services: ["Non-Voice Customer Support", "Finance & Accounting", "IT Service Desk", "E-commerce Operations"],
    cta: { label: "Explore BPO & Managed Operations", href: "/bpo-managed-operations" },
    video: bpoClip("offerings").video,
    poster: bpoClip("offerings").poster,
  },
];

export const PROCESS = [
  { number: "01", title: "Scope", text: "We start with the work you need done and agree on the scope, quality standards, and who owns decisions." },
  { number: "02", title: "Pilot", text: "We launch a pilot or an initial team against the standards you agreed." },
  { number: "03", title: "Review", text: "We review delivery against those standards and report what we find." },
  { number: "04", title: "Expand", text: "We expand the scope as the work stabilises." },
];
