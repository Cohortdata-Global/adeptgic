export type Industry = { name: string; href: string; line: string; image: string; tag: string };

export const INDUSTRIES: Industry[] = [
  { name: "Technology & SaaS", tag: "AI · BPO", href: "/industries/technology", line: "Model evaluation, data labelling, written support", image: "/media/company/code-screen.jpg" },
  { name: "Transportation & Mobility", tag: "AI & DATA", href: "/industries/mobility", line: "ADAS and sensor annotation, fleet support workflows", image: "/media/ai/lidar-split.jpg" },
  { name: "Financial Services & Insurance", tag: "BPO · GCC", href: "/industries/financial-services", line: "Document intake and routing, reconciliation support", image: "/media/company/datacenter.jpg" },
  { name: "Healthcare & Life Sciences", tag: "AI · BPO", href: "/industries/healthcare", line: "Governed document workflows, domain datasets", image: "/media/company/health-records.jpg" },
  { name: "Retail & E-commerce", tag: "BPO", href: "/industries/retail", line: "Catalogue quality, order exceptions, returns support", image: "/media/company/support-hero.jpg" },
  { name: "Public Sector", tag: "BPO · GCC", href: "/industries/public-sector", line: "Records digitisation, citizen service queues", image: "/media/company/hero-city.jpg" },
  { name: "IT Help Desk & Tech Support", tag: "BPO · AI", href: "/industries/it-help-desk", line: "L0–L3 help desk for SMBs, MSPs, SaaS and healthcare", image: "/media/company/bpo-floor.jpg" },
  { name: "Energy & Commodities", tag: "AI · GCC", href: "/industries/energy", line: "Document processing, field data preparation", image: "/media/ai/ai-aerial.jpg" },
];

// Shown as names until logo permission is confirmed.
export const CLIENTS = ["TELUS Digital", "iMerit"];
