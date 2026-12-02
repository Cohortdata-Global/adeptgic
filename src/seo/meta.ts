// SEO for every route: title, description, keywords, canonical, share image, breadcrumbs, FAQs and JSON-LD.
// One source for both the build-time prerender (scripts/prerender.mjs writes these tags into each page's HTML)
// and the browser (components/seo/SeoHead.tsx keeps <head> in step during client-side navigation).
import { SERVICES } from "@/data/pages";
import { INDUSTRIES } from "@/data/industries";
import { OFFICES } from "@/data/offices";
import { CATEGORIES, DATASETS, type Dataset } from "@/data/datasets";

export const SITE = {
  url: "https://adeptgic.com",
  name: "Adept GIC",
  email: "info@adeptgic.com",
  logo: "/media/brand/adeptgic-logo-white.png",
  description:
    "Adept GIC prepares AI training data, builds Global Capability Centres in India, and runs managed BPO operations for enterprises.",
  /** Official profiles for Organization.sameAs. Add LinkedIn, Clutch and Crunchbase URLs here once confirmed. */
  sameAs: [] as string[],
};

import { FAQ, type Faq } from "./faq";

export type { Faq };

export type PageSeo = {
  /** Short page name, used in breadcrumbs and the Service schema. */
  name: string;
  /** Title without the brand; " | Adept GIC" is appended. Aim for 48 characters or fewer. */
  title: string;
  /** 140–160 characters, unique per page. */
  description: string;
  keywords: string[];
  /** Share image under /og/. */
  og?: string;
  /** Set when this URL duplicates another page. */
  canonical?: string;
  noindex?: boolean;
  /** Marks a service page (adds Service JSON-LD). */
  service?: boolean;
  faq?: Faq[];
  dataset?: Dataset;
  /** Sitemap priority. */
  priority?: number;
};

/* ------------------------------------------------------------------ dataset pages (Phase 3) */

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const DATASET_BASE = "/ai-data-services/datasets";
export const datasetPath = (d: Dataset) => `${DATASET_BASE}/${slugify(d.name)}`;
export const DATASET_BY_PATH = new Map(DATASETS.map((d) => [datasetPath(d), d]));

const catName = (d: Dataset) => CATEGORIES.find((c) => c.id === d.category)?.name ?? "Dataset";
const realList = (xs: string[]) => xs.filter((x) => x && x !== "—");

function datasetSeo(d: Dataset): PageSeo {
  const langs = realList(d.languages);
  const kind = catName(d).toLowerCase();
  const title = `${d.name} Dataset (${d.qty})`;
  let desc = `${d.name}: ${d.qty} of ${kind} data${langs.length ? ` in ${langs.slice(0, 3).join(", ")}` : ""}. ${d.text}`;
  if (desc.length < 125) desc += " Licensable, with samples and documentation.";
  return {
    name: d.name,
    title: title.length > 50 || /per /.test(d.qty) ? `${d.name} Dataset` : title,
    description: desc.length > 160 ? `${desc.slice(0, 156).replace(/\s+\S*$/, "")}…` : desc,
    keywords: [
      `${d.name.toLowerCase()} dataset`,
      `${kind} dataset`,
      ...langs.slice(0, 3).map((l) => `${l.toLowerCase()} ${d.category === "speech" || d.category === "podcast" || d.category === "medical-audio" ? "speech" : ""} dataset`.replace(/\s+/g, " ")),
      ...realList(d.domains).slice(0, 3).map((x) => `${x.toLowerCase()} data`),
      "AI training data",
      "off-the-shelf dataset",
    ],
    og: "/og/datasets.jpg",
    dataset: d,
    priority: 0.6,
  };
}

/* ------------------------------------------------------------------ pages */

const DATASET_COUNT = DATASETS.length;

const PAGES: Record<string, PageSeo> = {
  "/": {
    name: "Home",
    title: "AI Training Data, GCC and BPO Services in India",
    description:
      "Adept GIC prepares AI training data, builds Global Capability Centres in India, and runs managed BPO operations for enterprises in the US, Canada and India.",
    keywords: ["AI training data", "data annotation services", "physical AI data", "global capability centre India", "GCC setup India", "BPO services India", "managed operations", "Adept GIC"],
    og: "/og/default.jpg",
    priority: 1,
  },

  /* AI & Data */
  "/ai-data-services": {
    name: "AI & Data Services",
    title: "AI Training Data and Data Annotation Services",
    description: `Training data, model evaluation and workflow automation for enterprise AI, plus ${DATASET_COUNT} ready-to-license speech, video, medical and image datasets.`,
    keywords: ["AI training data", "data annotation services", "off-the-shelf datasets", "speech datasets", "egocentric video dataset", "medical audio dataset", "model evaluation", "AI data operations"],
    og: "/og/ai-data.jpg",
    service: true,
    priority: 0.9,
    faq: FAQ["/ai-data-services"],
  },
  "/ai-data-services/physical-ai": {
    name: "Physical AI & Humanoid Robotics",
    title: "Physical AI and Humanoid Robot Training Data",
    description:
      "Robot learning datasets, multimodal sensor annotation, teleoperation review, human feedback and benchmarking for humanoid robotics and Physical AI teams.",
    keywords: ["physical AI training data", "humanoid robot training data", "robot learning dataset", "teleoperation data", "egocentric video annotation", "multimodal sensor annotation", "robotics benchmarking", "embodied AI data"],
    og: "/og/physical-ai.jpg",
    service: true,
    priority: 0.9,
    faq: FAQ["/ai-data-services/physical-ai"],
  },
  "/ai-data-services/ai-data-operations": {
    name: "AI Data Operations",
    title: "AI Data Operations for Training and Evaluation",
    description:
      "Data sourcing, curation, multimodal labelling, multilingual speech data and expert review of AI outputs, run as a repeatable operation with agreed checks.",
    keywords: ["AI data operations", "training data operations", "data curation services", "data sourcing for AI", "multimodal data labelling", "AI evaluation data"],
    og: "/og/ai-data.jpg",
    service: true,
  },
  "/ai-data-services/data-annotation": {
    name: "Data Annotation",
    title: "Image, Video, LiDAR and Text Data Annotation",
    description:
      "Data annotation to your taxonomy: bounding boxes, segmentation, object tracking, LiDAR and text tagging, with calibrated annotators and review before delivery.",
    keywords: ["data annotation services", "image annotation", "video annotation", "LiDAR annotation", "ADAS annotation", "bounding box annotation", "semantic segmentation", "text annotation"],
    og: "/og/ai-data.jpg",
    service: true,
    priority: 0.8,
    faq: FAQ["/ai-data-services/data-annotation"],
  },
  "/ai-data-services/audio-speech-data": {
    name: "Audio & Speech Data",
    title: "Multilingual Speech Data and Audio Datasets",
    description:
      "Speech data in Hindi, English, Tamil, Telugu, Malayalam, Kannada, Marathi and more: transcription, speaker labels and ready-to-license call-centre audio.",
    keywords: ["speech dataset", "Hindi speech dataset", "Indian languages speech data", "call centre audio dataset", "audio transcription services", "ASR training data", "Tamil speech dataset", "Telugu speech dataset"],
    og: "/og/datasets.jpg",
    service: true,
    priority: 0.8,
    faq: FAQ["/ai-data-services/audio-speech-data"],
  },
  "/ai-data-services/model-evaluation": {
    name: "Model Evaluation & Human Feedback",
    title: "LLM Evaluation and Human Feedback Services",
    description:
      "Human review of model outputs against an agreed rubric: scoring, side-by-side comparison, error flagging and expert escalation that show where your model needs work.",
    keywords: ["LLM evaluation", "model evaluation services", "human feedback", "RLHF data", "AI output review", "evaluation rubric", "human preference data"],
    og: "/og/ai-data.jpg",
    service: true,
    faq: FAQ["/ai-data-services/model-evaluation"],
  },
  "/ai-data-services/process-automation": {
    name: "Intelligent Process Automation",
    title: "Intelligent Process Automation Services",
    description:
      "Automate invoice intake, document classification and email or ticket routing, with people on the exceptions. Pilots measure turnaround, effort and exception rates.",
    keywords: ["intelligent process automation", "document processing automation", "RPA services", "invoice automation", "email routing automation", "AI agents for operations"],
    og: "/og/ai-data.jpg",
    service: true,
    faq: FAQ["/ai-data-services/process-automation"],
  },
  "/ai-data-services/applied-ai": {
    name: "Applied AI & Data Engineering",
    title: "Applied AI and Data Engineering Services",
    description:
      "Take a defined AI use case, such as document extraction, visual inspection or demand forecasting, from discovery to a pilot running in your environment.",
    keywords: ["applied AI services", "data engineering services", "AI pilot", "document extraction AI", "computer vision inspection", "demand forecasting AI"],
    og: "/og/ai-data.jpg",
    service: true,
  },

  /* GCC */
  "/gcc-services": {
    name: "GCC Services",
    title: "Global Capability Centre (GCC) Setup in India",
    description:
      "Plan, launch and scale your Global Capability Centre in India: mandate, team structure, phased hiring and governance, from a first dedicated team to a full centre.",
    keywords: ["global capability centre India", "GCC setup India", "GCC in India", "offshore development centre", "build operate transfer India", "captive centre India"],
    og: "/og/gcc.jpg",
    service: true,
    priority: 0.9,
    faq: FAQ["/gcc-services"],
  },
  "/gcc-services/setup-operations": {
    name: "GCC Setup & Operations",
    title: "GCC Setup and Operations in India",
    description:
      "Define your centre's mandate and first capabilities, mobilise teams with clear roles and escalation routes, and review performance and scope as the GCC matures.",
    keywords: ["GCC setup", "GCC operations", "set up GCC in India", "capability centre mobilisation", "GCC governance"],
    og: "/og/gcc.jpg",
    service: true,
  },
  "/gcc-services/dedicated-teams": {
    name: "Dedicated Offshore Teams",
    title: "Dedicated Offshore Teams in India",
    description:
      "A dedicated team in India aligned to your priorities, systems and working hours, with defined roles, onboarding and review routines that keep delivery continuous.",
    keywords: ["dedicated offshore team", "dedicated development team India", "offshore team India", "staff augmentation India", "remote team India"],
    og: "/og/gcc.jpg",
    service: true,
  },
  "/gcc-services/managed-delivery": {
    name: "Technology & Managed Delivery",
    title: "Technology and Managed Delivery Teams",
    description:
      "Product engineering, data engineering, software QA, application support or cloud operations, delivered by a team or as a defined workstream with agreed measures.",
    keywords: ["managed delivery services", "product engineering India", "software QA outsourcing", "application support", "cloud operations outsourcing"],
    og: "/og/gcc.jpg",
    service: true,
  },

  /* BPO */
  "/bpo-managed-operations": {
    name: "BPO & Managed Operations",
    title: "BPO and Managed Operations Services in India",
    description:
      "Managed customer support and back-office operations with trained teams, documented procedures, clear service levels and AI voice agents in five languages.",
    keywords: ["BPO services India", "managed operations", "back office outsourcing", "customer support outsourcing", "AI voice agents", "multilingual BPO"],
    og: "/og/bpo.jpg",
    service: true,
    priority: 0.9,
    faq: FAQ["/bpo-managed-operations"],
  },
  "/bpo-managed-operations/customer-support": {
    name: "Non-Voice Customer Support",
    title: "Non-Voice Customer Support Outsourcing",
    description:
      "Chat, email and ticket queues handled with your policies, tools and tone of voice, with agreed response and resolution times and AI-assisted triage where useful.",
    keywords: ["non-voice customer support", "chat support outsourcing", "email support outsourcing", "ticket support outsourcing", "customer service BPO"],
    og: "/og/bpo.jpg",
    service: true,
  },
  "/bpo-managed-operations/finance-accounting": {
    name: "Finance & Accounting BPO",
    title: "Finance and Accounting Outsourcing (F&A BPO)",
    description:
      "Invoice intake, accounts payable and receivable support and reconciliation, with documented checks and exceptions routed to owners. You keep payment approval.",
    keywords: ["finance and accounting outsourcing", "F&A BPO", "accounts payable outsourcing", "accounts receivable outsourcing", "invoice processing", "reconciliation services"],
    og: "/og/bpo.jpg",
    service: true,
    priority: 0.8,
    faq: FAQ["/bpo-managed-operations/finance-accounting"],
  },
  "/bpo-managed-operations/hr-services": {
    name: "HR Global Services",
    title: "HR Outsourcing: Recruitment, HR Ops and Payroll",
    description:
      "Talent acquisition, HR administration, payroll and benefits support and HR technology, with AI that helps with sourcing, screening and request routing.",
    keywords: ["HR outsourcing", "recruitment process outsourcing", "payroll outsourcing", "HR operations outsourcing", "AI recruitment screening", "HR shared services India"],
    og: "/og/bpo.jpg",
    service: true,
    faq: FAQ["/bpo-managed-operations/hr-services"],
  },
  "/bpo-managed-operations/customer-experience": {
    name: "AI-enabled Customer Experience",
    title: "AI-enabled Customer Experience (CXM) Outsourcing",
    description:
      "Omnichannel support and CX programmes, from the first ticket to the renewal call, with AI that classifies, summarises, assists agents and checks quality.",
    keywords: ["customer experience outsourcing", "CXM services", "omnichannel support", "AI customer service", "contact centre outsourcing", "CX management"],
    og: "/og/bpo.jpg",
    service: true,
    faq: FAQ["/bpo-managed-operations/customer-experience"],
  },
  "/bpo-managed-operations/ecommerce": {
    name: "E-commerce Operations",
    title: "E-commerce Operations Outsourcing",
    description:
      "Catalogue updates, SKU onboarding, attribute tagging, order exceptions and returns, processed against your business rules with exceptions escalated to your team.",
    keywords: ["e-commerce operations outsourcing", "catalogue management services", "SKU onboarding", "product attribute tagging", "returns processing outsourcing"],
    og: "/og/bpo.jpg",
    service: true,
  },

  /* Industries */
  "/industries": {
    name: "Industries",
    title: "Industries: AI Data, GCC and BPO by Sector",
    description:
      "AI data, GCC and managed operations for technology, mobility, financial services, healthcare, retail, public sector, energy and IT help desk providers.",
    keywords: ["industry solutions", "AI data for automotive", "healthcare BPO", "financial services outsourcing", "retail operations outsourcing", "GCC by industry"],
    og: "/og/industries.jpg",
    priority: 0.7,
  },
  "/industries/technology": {
    name: "Technology & SaaS",
    title: "AI Data and Support for Technology and SaaS",
    description:
      "Model evaluation, data labelling, written customer support and engineering capacity for technology and SaaS companies, from one India-based delivery partner.",
    keywords: ["SaaS customer support outsourcing", "AI data for tech companies", "model evaluation for SaaS", "engineering teams India"],
    og: "/og/industries.jpg",
  },
  "/industries/mobility": {
    name: "Transportation & Mobility",
    title: "ADAS Annotation and Mobility Operations",
    description:
      "ADAS and sensor annotation, fleet and customer support workflows and engineering delivery for transportation, automotive and mobility companies.",
    keywords: ["ADAS annotation", "automotive AI training data", "sensor fusion annotation", "fleet support outsourcing", "mobility data labelling"],
    og: "/og/industries.jpg",
  },
  "/industries/financial-services": {
    name: "Financial Services & Insurance",
    title: "Financial Services and Insurance Operations",
    description:
      "Document intake and routing, reconciliation support and dedicated technology teams for banks, lenders and insurers, where accuracy and audit trails matter.",
    keywords: ["financial services BPO", "insurance BPO", "banking operations outsourcing", "document processing for banks", "reconciliation outsourcing"],
    og: "/og/industries.jpg",
  },
  "/industries/healthcare": {
    name: "Healthcare & Life Sciences",
    title: "Healthcare Data and Operations Support",
    description:
      "Governed document workflows, domain-specific dataset preparation, medical audio and imaging data, and application support for healthcare and life sciences.",
    keywords: ["healthcare BPO", "medical data annotation", "medical audio dataset", "healthcare document processing", "life sciences outsourcing"],
    og: "/og/industries.jpg",
  },
  "/industries/retail": {
    name: "Retail & E-commerce",
    title: "Retail and E-commerce Operations Support",
    description:
      "Catalogue quality, order exceptions, returns support and product data preparation for retail and e-commerce teams, run against your business rules.",
    keywords: ["retail BPO", "e-commerce outsourcing", "catalogue management", "product data annotation", "returns support outsourcing"],
    og: "/og/industries.jpg",
  },
  "/industries/public-sector": {
    name: "Public Sector",
    title: "Public Sector Records and Service Support",
    description:
      "Document intake, records digitisation, application support and service request triage for public sector organisations, within agreed access requirements.",
    keywords: ["public sector BPO", "records digitisation", "citizen service support", "government document processing"],
    og: "/og/industries.jpg",
  },
  "/industries/energy": {
    name: "Energy & Commodities",
    title: "Energy and Commodities Data and Support",
    description:
      "Technical support, data quality workflows, document processing and reconciliation support for energy and commodities companies, delivered from India.",
    keywords: ["energy sector outsourcing", "commodities back office", "field data preparation", "energy data quality"],
    og: "/og/industries.jpg",
  },
  "/industries/it-help-desk": {
    name: "IT Help Desk & Technical Support",
    title: "IT Help Desk Outsourcing and Tech Support",
    description:
      "L0 to L3 IT help desk for SMBs, MSPs, SaaS and healthcare: ticket intake, triage, known-issue guidance and escalation tracking, with people and AI together.",
    keywords: ["IT help desk outsourcing", "technical support outsourcing", "L1 L2 support", "service desk outsourcing", "MSP help desk", "white label help desk"],
    og: "/og/bpo.jpg",
    service: true,
    priority: 0.8,
    faq: FAQ["/industries/it-help-desk"],
  },

  /* Company */
  "/case-studies": {
    name: "Case Studies",
    title: "Case Studies: AI Data, GCC and BPO Delivery",
    description:
      "How Adept GIC delivers across AI data programmes, GCC delivery and managed operations: what each client needed, what we delivered and how it was measured.",
    keywords: ["Adept GIC case studies", "AI data case study", "GCC case study", "BPO case study"],
    og: "/og/default.jpg",
    priority: 0.6,
  },
  "/company": {
    name: "Company",
    title: "About Adept GIC: AI Data, GCC and Operations",
    description:
      "Adept GIC brings together AI and data teams, India-based GCC delivery and managed business operations, with offices in the US, Canada, Vijayawada and Hyderabad.",
    keywords: ["about Adept GIC", "Adept GIC company", "Adept GIC offices", "Adept GIC careers", "Adept GIC Hyderabad", "Adept GIC Vijayawada"],
    og: "/og/default.jpg",
    priority: 0.6,
  },
  "/company/about": { name: "About", title: "About Adept GIC", description: "", keywords: [], canonical: "/company" },
  "/company/why-adept-gic": { name: "Why Adept GIC", title: "Why Adept GIC", description: "", keywords: [], canonical: "/company" },
  "/company/locations": { name: "Locations", title: "Adept GIC Offices and Locations", description: "", keywords: [], canonical: "/company" },
  "/careers": { name: "Careers", title: "Careers at Adept GIC", description: "", keywords: [], canonical: "/company" },
  "/privacy": { name: "Privacy notice", title: "Privacy Notice", description: "How Adept GIC handles the details you send through the contact form, and how to ask us to access, correct or delete them.", keywords: [], noindex: true },
  "/terms": { name: "Terms of use", title: "Terms of Use", description: "Terms for using the adeptgic.com website. Services are provided under a separate written agreement with each client.", keywords: [], noindex: true },
  "/cookies": { name: "Cookie notice", title: "Cookie Notice", description: "Which cookies adeptgic.com sets. The site does not currently set advertising or analytics cookies.", keywords: [], noindex: true },
  "/accessibility": { name: "Accessibility", title: "Accessibility", description: "Adept GIC's accessibility approach for adeptgic.com and how to report a barrier.", keywords: [], noindex: true },
  "/contact": {
    name: "Contact",
    title: "Contact Adept GIC: Request a Quote",
    description:
      "Tell us what you need to build or run. Request a quote for AI data, datasets, GCC or BPO services, or call our offices in the US, Canada and India.",
    keywords: ["contact Adept GIC", "request a quote", "AI data quote", "GCC enquiry", "BPO enquiry"],
    og: "/og/default.jpg",
    priority: 0.7,
  },
};

// Pages that duplicate /company inherit its description so their HTML is still complete.
for (const p of ["/company/about", "/company/why-adept-gic", "/company/locations", "/careers"]) {
  PAGES[p] = { ...PAGES["/company"], ...PAGES[p], description: PAGES["/company"].description, keywords: PAGES["/company"].keywords };
}

const NOT_FOUND: PageSeo = {
  name: "Page not found",
  title: "Page Not Found",
  description: "This page does not exist. Explore Adept GIC's AI data, GCC and BPO services from the homepage.",
  keywords: [],
  noindex: true,
};

/** SEO for a path. Unknown paths get the noindex not-found entry. */
export function seoFor(path: string): PageSeo {
  const p = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (PAGES[p]) return PAGES[p];
  const d = DATASET_BY_PATH.get(p);
  if (d) return datasetSeo(d);
  return NOT_FOUND;
}

/** Every path to prerender (indexable pages, their duplicates, and dataset pages). */
export function allRoutes(): string[] {
  const known = new Set([...Object.keys(PAGES), ...SERVICES.map((s) => s.slug), ...INDUSTRIES.map((i) => i.href), ...DATASET_BY_PATH.keys()]);
  return [...known];
}

/* ------------------------------------------------------------------ head tags */

const abs = (p: string) => (p.startsWith("http") ? p : `${SITE.url}${p}`);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const fullTitle = (s: PageSeo) => (s.title.includes("Adept GIC") && !s.title.startsWith("Adept GIC |") ? s.title : `${s.title} | ${SITE.name}`);

function crumbs(path: string): { name: string; url: string }[] {
  if (path === "/") return [];
  const out = [{ name: "Home", url: abs("/") }];
  const parts = path.split("/").filter(Boolean);
  for (let i = 1; i <= parts.length; i++) {
    const p = `/${parts.slice(0, i).join("/")}`;
    if (p === DATASET_BASE) {
      out.push({ name: "Data catalogue", url: abs("/ai-data-services#data-catalog") });
      continue;
    }
    const s = PAGES[p] ?? (DATASET_BY_PATH.get(p) ? datasetSeo(DATASET_BY_PATH.get(p)!) : undefined);
    if (s) out.push({ name: s.name, url: abs(p) });
  }
  return out;
}

const ORG_ID = `${SITE.url}/#organization`;

function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: "AdeptGIC",
    url: SITE.url,
    logo: abs(SITE.logo),
    email: SITE.email,
    description: SITE.description,
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    address: OFFICES.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.address[0],
      addressLocality: o.city.split(",")[0],
      addressRegion: o.city.split(",")[1]?.trim(),
      addressCountry: o.country.startsWith("India") ? "IN" : o.country === "Canada" ? "CA" : "US",
    })),
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", email: SITE.email, telephone: OFFICES[0].phone, areaServed: ["US", "CA"] },
      { "@type": "ContactPoint", contactType: "sales", email: SITE.email, telephone: OFFICES[2].phone, areaServed: "IN" },
    ],
  };
}

function jsonLd(path: string, s: PageSeo) {
  const url = abs(s.canonical ?? path);
  const graph: Record<string, unknown>[] = [organization()];
  if (path === "/") {
    graph.push({ "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": ORG_ID }, inLanguage: "en" });
  }
  graph.push({
    "@type": path === "/contact" ? "ContactPage" : path === "/company" ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: fullTitle(s),
    description: s.description,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": ORG_ID },
    inLanguage: "en",
  });
  if (s.service) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: ["United States", "Canada", "India", "United Kingdom", "Europe"],
    });
  }
  if (path === "/ai-data-services") {
    graph.push({
      "@type": "DataCatalog",
      "@id": `${url}#data-catalog`,
      name: "Adept GIC dataset catalogue",
      description: `${DATASET_COUNT} ready-to-license AI training datasets: speech, podcast, medical audio and imaging, egocentric video, video, facial and image data.`,
      url: `${url}#data-catalog`,
      provider: { "@id": ORG_ID },
      dataset: DATASETS.map((d) => ({ "@type": "Dataset", name: d.name, url: abs(datasetPath(d)) })),
    });
  }
  if (s.dataset) {
    const d = s.dataset;
    const langs = realList(d.languages);
    graph.push({
      "@type": "Dataset",
      "@id": `${url}#dataset`,
      name: d.name,
      description: `${d.text} Volume: ${d.qty}. ${catName(d)} data from the Adept GIC catalogue, licensable with samples and documentation.`,
      url,
      identifier: d.id,
      keywords: [catName(d), ...realList(d.domains)],
      ...(langs.length ? { inLanguage: langs } : {}),
      ...(realList(d.regions).length ? { spatialCoverage: realList(d.regions).join(", ") } : {}),
      variableMeasured: (d.spec ?? d.parts?.[0]?.spec ?? []).map(([k]) => k),
      creator: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isAccessibleForFree: false,
      license: `${SITE.url}/contact`,
      includedInDataCatalog: { "@type": "DataCatalog", name: "Adept GIC dataset catalogue", url: abs("/ai-data-services#data-catalog") },
    });
  }
  const c = crumbs(s.canonical ?? path);
  if (c.length > 1) {
    graph.push({ "@type": "BreadcrumbList", itemListElement: c.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.url })) });
  }
  if (s.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export type HeadData = {
  title: string;
  meta: { key: "name" | "property"; id: string; content: string }[];
  canonical: string;
  jsonLd: string;
};

export function headData(path: string): HeadData {
  const s = seoFor(path);
  const url = s === NOT_FOUND ? abs("/") : abs(s.canonical ?? path);
  const img = abs(s.og ?? "/og/default.jpg");
  const title = fullTitle(s);
  const meta: HeadData["meta"] = [
    { key: "name", id: "description", content: s.description },
    { key: "name", id: "keywords", content: s.keywords.join(", ") },
    { key: "name", id: "robots", content: s.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    { key: "property", id: "og:type", content: path === "/" ? "website" : "article" },
    { key: "property", id: "og:site_name", content: SITE.name },
    { key: "property", id: "og:locale", content: "en_US" },
    { key: "property", id: "og:title", content: title },
    { key: "property", id: "og:description", content: s.description },
    { key: "property", id: "og:url", content: url },
    { key: "property", id: "og:image", content: img },
    { key: "property", id: "og:image:width", content: "1200" },
    { key: "property", id: "og:image:height", content: "630" },
    { key: "property", id: "og:image:alt", content: title },
    { key: "name", id: "twitter:card", content: "summary_large_image" },
    { key: "name", id: "twitter:title", content: title },
    { key: "name", id: "twitter:description", content: s.description },
    { key: "name", id: "twitter:image", content: img },
  ];
  return { title, meta, canonical: url, jsonLd: JSON.stringify(jsonLd(path, s)).replace(/</g, "\\u003c") };
}

/** The head tags as HTML, for the prerendered pages. Every tag carries data-seo so the browser can update it. */
export function headFor(path: string): string {
  const h = headData(path);
  return [
    `<title>${esc(h.title)}</title>`,
    ...h.meta.map((m) => `<meta data-seo ${m.key}="${m.id}" content="${esc(m.content)}" />`),
    ...(seoFor(path) === NOT_FOUND ? [] : [`<link data-seo rel="canonical" href="${h.canonical}" />`]),
    `<script data-seo type="application/ld+json">${h.jsonLd}</script>`,
  ].join("\n    ");
}

/* ------------------------------------------------------------------ sitemap, robots, llms.txt */

export function sitemapXml(today: string): string {
  const urls = allRoutes()
    .map((p) => [p, seoFor(p)] as const)
    .filter(([, s]) => !s.noindex && !s.canonical)
    .sort(([a], [b]) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, s]) => `  <url><loc>${abs(p)}</loc><lastmod>${today}</lastmod><priority>${(s.priority ?? 0.7).toFixed(1)}</priority></url>`).join("\n")}
</urlset>
`;
}

/** AI crawlers are named explicitly so the intent is clear; all are allowed. */
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot", "Meta-ExternalAgent", "Amazonbot", "DuckAssistBot", "cohere-ai", "MistralAI-User"];

export function robotsTxt(): string {
  return `# adeptgic.com robots.txt
# Search engines and AI assistants are welcome to crawl and cite this site.

User-agent: *
Allow: /
Disallow: /contact?
Disallow: /video.mp4

${AI_BOTS.map((b) => `User-agent: ${b}`).join("\n")}
Allow: /
Disallow: /video.mp4

Sitemap: ${SITE.url}/sitemap.xml
`;
}

export function llmsTxt(): string {
  const line = (p: string) => {
    const s = seoFor(p);
    return `- [${s.name}](${abs(p)}): ${s.description}`;
  };
  const group = (prefix: string) => Object.keys(PAGES).filter((p) => p.startsWith(prefix) && p !== prefix && !PAGES[p].canonical);
  return `# Adept GIC

> ${SITE.description} Offices in Irving (Texas, US), Mississauga (Ontario, Canada), Vijayawada and Hyderabad (India). Contact: ${SITE.email}.

Adept GIC works in three areas: AI and data services (training data, data annotation, speech data, model evaluation, Physical AI robot data and a catalogue of ${DATASET_COUNT} ready-to-license datasets), Global Capability Centre (GCC) setup and delivery in India, and BPO and managed operations (customer support, customer experience, finance and accounting, HR, IT help desk and e-commerce operations).

## AI & Data Services
${[line("/ai-data-services"), ...group("/ai-data-services/").filter((p) => !p.startsWith(DATASET_BASE)).map(line)].join("\n")}

## Datasets
${DATASETS.map((d) => `- [${d.name}](${abs(datasetPath(d))}): ${d.qty}. ${d.text}`).join("\n")}

## GCC Services
${[line("/gcc-services"), ...group("/gcc-services/").map(line)].join("\n")}

## BPO & Managed Operations
${[line("/bpo-managed-operations"), ...group("/bpo-managed-operations/").map(line)].join("\n")}

## Industries
${[line("/industries"), ...group("/industries/").map(line)].join("\n")}

## Company
${["/company", "/case-studies", "/contact"].map(line).join("\n")}
`;
}
