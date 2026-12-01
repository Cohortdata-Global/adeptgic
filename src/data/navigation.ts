import { bpoClip } from "./bpoClips";
// Header navigation, from "Adept_GIC_Website_Navigation_and_Copy.docx".

export type NavLink = { label: string; href: string; description?: string; badge?: string };
export type NavGroup = {
  label: string;
  href: string;
  summary?: string;
  links: NavLink[];
  feature?: { title: string; text: string; video?: string; poster: string; href?: string };
};

/** GCC pages. No longer a top-level menu item: they sit at the top of the Industries dropdown, and the footer keeps a GCC column. */
export const GCC_GROUP: NavGroup = {
    label: "GCC Services",
    href: "/gcc-services",
    summary: "Set up and scale your Global Capability Centre in India.",
    links: [
      { label: "Overview", href: "/gcc-services", description: "How a GCC works with us" },
      { label: "GCC Setup & Operations", href: "/gcc-services/setup-operations", description: "Mandate, team, governance" },
      { label: "Dedicated Offshore Teams", href: "/gcc-services/dedicated-teams", description: "People only on your work" },
      { label: "Technology & Managed Delivery", href: "/gcc-services/managed-delivery", description: "Engineering and cloud delivery" },
    ],
    feature: {
      title: "Vijayawada and Hyderabad",
      text: "Centres in India with leadership in North America.",
      video: "/media/company/team-office.mp4",
      poster: "/media/company/open-office.jpg",
    },
  };

export const NAV: NavGroup[] = [
  {
    label: "AI & Data Services",
    href: "/ai-data-services",
    summary: "Training data, model evaluation and workflow automation.",
    links: [
      { label: "Physical AI & Humanoid Robotics", href: "/ai-data-services/physical-ai", description: "Robot learning data and evaluation", badge: "New" },
      { label: "AI Data Operations", href: "/ai-data-services/ai-data-operations", description: "Repeatable data programmes" },
      { label: "Data Annotation", href: "/ai-data-services/data-annotation", description: "Image, video, LiDAR and text" },
      { label: "Audio & Speech Data", href: "/ai-data-services/audio-speech-data", description: "Transcription and speaker labels" },
      { label: "Model Evaluation & Human Feedback", href: "/ai-data-services/model-evaluation", description: "Rubrics and reviewer scoring" },
      { label: "Intelligent Process Automation", href: "/ai-data-services/process-automation", description: "RPA, documents and AI agents" },
      { label: "Applied AI & Data Engineering", href: "/ai-data-services/applied-ai", description: "Pipelines and integrations" },
    ],
    feature: {
      title: "New: Physical AI & Humanoid Robotics",
      text: "Robot learning data, teleoperation review and robotics benchmarking.",
      video: "/media/services/pa-chess.mp4",
      poster: "/media/services/pa-chess.jpg",
      href: "/ai-data-services/physical-ai",
    },
  },
  {
    label: "BPO & Managed Operations",
    href: "/bpo-managed-operations",
    summary: "Managed customer support and back-office operations.",
    links: [
      { label: "Overview", href: "/bpo-managed-operations", description: "How we run operations" },
      { label: "Non-Voice Customer Support", href: "/bpo-managed-operations/customer-support", description: "Chat, email and tickets" },
      { label: "Customer Experience (CXM)", href: "/bpo-managed-operations/customer-experience", description: "Omnichannel CX with AI" },
      { label: "Finance & Accounting", href: "/bpo-managed-operations/finance-accounting", description: "AP, AR, close and FP&A" },
      { label: "HR Global Services", href: "/bpo-managed-operations/hr-services", description: "Recruitment, HR ops, payroll" },
      { label: "E-commerce Operations", href: "/bpo-managed-operations/ecommerce", description: "Catalogue, orders, returns" },
    ],
    feature: {
      title: "Managed operations",
      text: "Trained teams, documented procedures, clear escalation.",
      video: bpoClip("nav").video,
      poster: bpoClip("nav").poster,
    },
  },
  {
    label: "Industries",
    href: "/industries",
    summary: "Global Capability Centres, and the sectors we serve.",
    links: [
      { label: "Global Capability Centres (GCC)", href: "/gcc-services", description: "How a GCC works with us" },
      { label: "GCC Setup & Operations", href: "/gcc-services/setup-operations", description: "Mandate, team, governance" },
      { label: "Dedicated Offshore Teams", href: "/gcc-services/dedicated-teams", description: "People only on your work" },
      { label: "Technology & Managed Delivery", href: "/gcc-services/managed-delivery", description: "Engineering and cloud delivery" },
      { label: "Financial Services & Insurance", href: "/industries/financial-services" },
      { label: "Healthcare & Life Sciences", href: "/industries/healthcare" },
      { label: "Technology & SaaS", href: "/industries/technology" },
      { label: "Retail & E-commerce", href: "/industries/retail" },
      { label: "Transportation & Mobility", href: "/industries/mobility" },
      { label: "Public Sector", href: "/industries/public-sector" },
      { label: "Energy & Commodities", href: "/industries/energy" },
      { label: "IT Help Desk & Tech Support", href: "/industries/it-help-desk" },
    ],
    feature: {
      title: "Global Capability Centres in India",
      text: "Vijayawada and Hyderabad, with leadership in North America.",
      video: "/media/company/team-office.mp4",
      poster: "/media/company/open-office.jpg",
      href: "/gcc-services",
    },
  },
  { label: "Case Studies", href: "/case-studies", links: [] },
  {
    label: "Company",
    href: "/company",
    links: [
      { label: "About Adept GIC", href: "/company/about" },
      { label: "Why Adept GIC", href: "/company/why-adept-gic" },
      { label: "Locations", href: "/company/locations" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const CTA = { label: "Talk to an Expert", href: "/contact" };
