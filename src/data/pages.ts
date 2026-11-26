// Copy for the inner pages, from "Adept_GIC_Website_Navigation_and_Copy.docx".
import { bpoClip } from "./bpoClips";

export type Media = { video?: string; poster: string };
export type Point = { title: string; text: string };

export type ServiceDetail = {
  slug: string; // full path
  pillar: "ai" | "gcc" | "bpo";
  name: string;
  title: string;
  intro: string[];
  points?: Point[];
  cta: string;
  media: Media;
  /** Small labels for the hero readout. */
  tags: string[];
};

export const PILLAR_LABEL = { ai: "AI & Data Services", gcc: "GCC Services", bpo: "BPO & Managed Operations" } as const;
export const PILLAR_HREF = { ai: "/ai-data-services", gcc: "/gcc-services", bpo: "/bpo-managed-operations" } as const;

/* ---------------------------------------------------------------- hubs */

export const AI_HUB = {
  eyebrow: "AI & Data Services",
  title: "Training data, model evaluation, and workflow automation",
  text: "Adept GIC supports the people and processes behind enterprise AI. We help teams prepare the data their models learn from, organise human review of model outputs, and apply AI to workflows such as document intake and ticket triage.",
  ctas: [
    { label: "Discuss an AI Data Pilot", href: "/contact" },
    { label: "Assess a Workflow", href: "/ai-data-services/process-automation" },
  ],
  operations: [
    { title: "Data sourcing and curation", text: "Define collection criteria, coverage, and exclusions. Screen incoming data for relevance and consistency before it enters production." },
    { title: "Quality management", text: "Calibrate reviewers against examples, sample completed work, resolve disagreements, and track recurring errors by category." },
    { title: "Delivery and reporting", text: "Receive data in agreed formats, along with quality findings and a record of exceptions that need your team’s input." },
  ],
};

export const GCC_HUB = {
  eyebrow: "GCC Services",
  title: "Set up and scale your Global Capability Centre in India",
  text: "Adept GIC helps enterprises define what their centre will own, build the teams to deliver it, and establish how work is governed and reported. Start with a dedicated team or plan a broader centre across engineering, data, technology support, and business operations.",
  ctas: [
    { label: "Discuss Your GCC Plan", href: "/contact" },
    { label: "Explore Delivery Models", href: "#models" },
  ],
  chapters: [
    { title: "Plan the centre", text: "Define its mandate, location considerations, team structure, and phased hiring plan.", video: "/media/gcc/tower.mp4", poster: "/media/gcc/tower.jpg" },
    { title: "Launch the first team", text: "Agree on responsibilities, knowledge transfer, delivery routines, and what must be in place before work starts.", video: "/media/gcc/floor.mp4", poster: "/media/gcc/floor.jpg" },
    { title: "Run and expand", text: "Review performance and capacity on an agreed schedule. Plan additional teams or workflows as demand grows.", video: "/media/gcc/rows.mp4", poster: "/media/gcc/rows.jpg" },
  ],
};

export const BPO_HUB = {
  eyebrow: "BPO & Managed Operations",
  title: "Managed customer support and back-office operations",
  text: "Adept GIC helps enterprises run recurring workflows with trained teams, documented procedures, and clear service levels. Start with a customer support queue, a finance process, or an IT support workstream. We agree on what the team owns, how exceptions are handled, and how performance is reported.",
  ctas: [{ label: "Discuss a Managed Operations Pilot", href: "/contact" }],
};

/* ------------------------------------------------------- service detail */

export const SERVICES: ServiceDetail[] = [
  {
    slug: "/ai-data-services/ai-data-operations",
    pillar: "ai",
    name: "AI Data Operations",
    title: "Build a repeatable operation for training and evaluation data",
    intro: [
      "Whether you need a first dataset or an ongoing review programme, we help define the data requirements, prepare instructions for reviewers, and agree on the checks each batch must pass. Use this service for data sourcing and curation, multimodal labelling, multilingual speech data, or expert review of AI outputs.",
    ],
    points: AI_HUB.operations,
    cta: "Discuss an AI Data Pilot",
    media: { video: "/media/ai-data/ego-kitchen.mp4", poster: "/media/ai-data/ego-kitchen.jpg" },
    tags: ["Sourcing", "Curation", "Quality", "Reporting"],
  },
  {
    slug: "/ai-data-services/data-annotation",
    pillar: "ai",
    name: "Data Annotation",
    title: "Label image, video, LiDAR, and text data to your specifications",
    intro: [
      "We translate your taxonomy into clear instructions and examples, calibrate against a sample, and review labels before delivery. Scope the task around the data and model need, from image classification and bounding boxes to segmentation, object tracking, or text tagging.",
      "For ADAS and mobility projects, define sensor coverage and how edge cases should be handled during the pilot.",
    ],
    cta: "Scope an Annotation Pilot",
    media: { video: "/media/ai/seg-crossing.mp4", poster: "/media/ai/seg-crossing.jpg" },
    tags: ["Bounding boxes", "Segmentation", "Tracking", "LiDAR"],
  },
  {
    slug: "/ai-data-services/audio-speech-data",
    pillar: "ai",
    name: "Audio & Speech Data",
    title: "Prepare multilingual audio for speech and language models",
    intro: [
      "We support transcription, speaker labels, timestamps, and tagging according to your project guidelines. Share representative audio so we can assess language, accents, recording quality, background noise, and overlapping speech.",
      "Agree on transcription conventions and review criteria before production.",
    ],
    cta: "Discuss a Speech Data Project",
    media: { video: "/media/ai/waveform.mp4", poster: "/media/ai/waveform.jpg" },
    tags: ["Transcription", "Speaker labels", "Timestamps", "Multilingual"],
  },
  {
    slug: "/ai-data-services/model-evaluation",
    pillar: "ai",
    name: "Model Evaluation & Human Feedback",
    title: "Understand where your AI model needs improvement",
    intro: [
      "We help teams turn quality expectations into a review rubric. Reviewers can score responses against agreed criteria, compare outputs, flag recurring errors, and route disagreements for expert review. Evaluation findings can help your team refine prompts, curate datasets, and decide which cases to test next.",
      "Start by sharing example outputs and the behaviours you want to test. Together we agree on the review categories, escalation rules, and format of the findings.",
    ],
    cta: "Discuss Model Evaluation",
    media: { video: "/media/ai/pointcloud-person.mp4", poster: "/media/ai/pointcloud-person.jpg" },
    tags: ["Rubrics", "Pairwise review", "Error taxonomy", "Expert review"],
  },
  {
    slug: "/ai-data-services/physical-ai",
    pillar: "ai",
    name: "Physical AI & Humanoid Robotics",
    title: "Scaling data operations for humanoid robotics and Physical AI",
    intro: ["Robot learning datasets, multimodal sensor annotation, teleoperation review, human feedback and robotics benchmarking."],
    cta: "Book a Discovery Workshop",
    media: { video: "/media/services/pa-chess.mp4", poster: "/media/services/pa-chess.jpg" },
    tags: ["Robot learning", "Teleoperation", "Sensor fusion", "Benchmarking"],
  },
  {
    slug: "/ai-data-services/process-automation",
    pillar: "ai",
    name: "Intelligent Process Automation",
    title: "Automate the repetitive work, keep people on the exceptions",
    intro: [
      "Start with a process that generates repeatable work, such as invoice intake, document classification, or email and ticket routing. We map the existing workflow, define where automation can assist, and agree on the decisions that require human review.",
      "For the pilot, agree on a baseline for turnaround, manual effort, and exception rates. Use the results to decide what to automate next and what should remain under human review.",
    ],
    points: [
      { title: "Document processing", text: "Classify incoming documents, extract agreed fields, and send low-confidence or incomplete records to a review queue." },
      { title: "Email and ticket workflows", text: "Categorise requests, route them to the right queue, and prepare responses for review where appropriate." },
      { title: "Workflow integration", text: "Define how information moves between existing tools and where staff confirm approvals or resolve exceptions. Scope rules, RPA, and AI agent steps according to the workflow and available integrations." },
    ],
    cta: "Assess a Workflow for Automation",
    media: { video: "/media/ai/aerial-boxes.mp4", poster: "/media/ai/aerial-boxes.jpg" },
    tags: ["Documents", "Tickets", "RPA", "Human review"],
  },
  {
    slug: "/ai-data-services/applied-ai",
    pillar: "ai",
    name: "Applied AI & Data Engineering",
    title: "Take a defined AI use case from discovery to pilot",
    intro: [
      "Bring us a problem such as extracting information from documents, inspecting products with computer vision, or improving demand forecasts. We help define success criteria, assess data readiness, and scope the data pipelines and integrations needed to test the approach in your environment.",
    ],
    cta: "Discuss an Applied AI Use Case",
    media: { video: "/media/ai/aerial-traffic.mp4", poster: "/media/ai/aerial-traffic.jpg" },
    tags: ["Discovery", "Data readiness", "Pipelines", "Pilot"],
  },
  {
    slug: "/gcc-services/setup-operations",
    pillar: "gcc",
    name: "GCC Setup & Operations",
    title: "Build a centre around the work it needs to own",
    intro: [
      "We work with your leadership team to define the centre’s mandate, the capabilities to build first, and how it will work with your global teams. During mobilisation, we agree on roles, access and onboarding requirements, delivery milestones, and escalation routes.",
      "As the centre matures, reviews focus on service performance, capacity, and what to bring into scope next.",
    ],
    points: GCC_HUB.chapters.map(({ title, text }) => ({ title, text })),
    cta: "Plan Your GCC Launch",
    media: { video: "/media/gcc/tower.mp4", poster: "/media/gcc/tower.jpg" },
    tags: ["Mandate", "Mobilisation", "Governance", "Scale"],
  },
  {
    slug: "/gcc-services/dedicated-teams",
    pillar: "gcc",
    name: "Dedicated Offshore Teams",
    title: "Build a dedicated team around your roadmap",
    intro: [
      "Create a team aligned to your priorities, systems, and working hours. We help define roles, mobilise the team, and establish the reporting and review routines that support continuity as it grows.",
      "Use this model when you need sustained capacity for a function or programme.",
    ],
    cta: "Discuss a Dedicated Team",
    media: { video: "/media/gcc/floor.mp4", poster: "/media/gcc/floor.jpg" },
    tags: ["Your roadmap", "Your hours", "Continuity", "Reporting"],
  },
  {
    slug: "/gcc-services/managed-delivery",
    pillar: "gcc",
    name: "Technology & Managed Delivery",
    title: "Choose a team or a defined technology workstream",
    intro: [
      "Scope product engineering, data engineering, software QA, application support, or cloud operations around your needs. Agree on team responsibilities, release and support procedures, and the measures used to review delivery.",
    ],
    cta: "Scope a Technology Workstream",
    media: { video: "/media/gcc/rows.mp4", poster: "/media/gcc/rows.jpg" },
    tags: ["Engineering", "QA", "App support", "Cloud ops"],
  },
  {
    slug: "/bpo-managed-operations/customer-support",
    pillar: "bpo",
    name: "Non-Voice Customer Support",
    title: "Give chat, email, and ticket queues a dedicated team",
    intro: [
      "We handle written customer interactions using your policies, tools, and tone of voice. Define which requests agents can resolve, which require escalation, and how the team should prioritise urgent or sensitive cases.",
      "Where agreed, AI can assist with triage or drafting while agents review responses and handle complex cases.",
    ],
    points: [
      { title: "Typical workflows", text: "Account and order enquiries, status updates, returns and refunds within policy, ticket follow-up, and escalation to specialist teams." },
      { title: "How we measure delivery", text: "Agree on first response time, resolution time, backlog, escalation accuracy, and quality sampling before launch." },
    ],
    cta: "Scope a Non-Voice Support Pilot",
    media: bpoClip("hero"),
    tags: ["Chat", "Email", "Tickets", "Escalation"],
  },
  {
    slug: "/bpo-managed-operations/finance-accounting",
    pillar: "bpo",
    name: "Finance & Accounting BPO",
    title: "Finance operations, run by people and accelerated by AI",
    intro: [
      "Start with a defined workflow such as invoice intake, accounts payable or receivable support, or reconciliation. We document checks, prepare items for review, and route exceptions to the right owners.",
      "Your finance team retains approval authority for payments and adjustments.",
    ],
    points: [
      { title: "Typical workflows", text: "Invoice validation and matching, receivables follow-up, reconciliation support, and exception reporting." },
      { title: "How we measure delivery", text: "Agree on turnaround, exception age, and accuracy of completed checks." },
    ],
    cta: "Discuss a Finance Operations Workflow",
    media: bpoClip("offerings"),
    tags: ["AP / AR", "Record-to-report", "Close", "FP&A"],
  },
  {
    slug: "/industries/it-help-desk",
    pillar: "bpo",
    name: "IT Help Desk & Technical Support",
    title: "Responsive IT support, delivered by people and AI together",
    intro: [
      "We help manage first-line ticket intake, classification, and follow-up using your knowledge base and escalation rules. Define which incidents the team can resolve, who owns higher-severity issues, and what users should hear while work is in progress.",
    ],
    points: [
      { title: "Typical workflows", text: "Ticket triage, standard access-request routing, known-issue guidance, application support coordination, and escalation tracking." },
      { title: "How we measure delivery", text: "Agree on response times, routing accuracy, ticket age, and escalation turnaround." },
    ],
    cta: "Discuss Service Desk Coverage",
    media: bpoClip("section"),
    tags: ["L0–L3", "Microsoft 365", "Access & MFA", "24/7 option"],
  },
  {
    slug: "/bpo-managed-operations/hr-services",
    pillar: "bpo",
    name: "HR Global Services",
    title: "Recruitment, HR operations and payroll support, with AI built in",
    intro: ["Talent acquisition, HR administration, payroll and benefits support, and HR technology, with AI for sourcing, screening and routing."],
    cta: "Discuss HR Support",
    media: { poster: "/media/company/team-office.jpg", video: "/media/company/team-office.mp4" },
    tags: ["RPO", "HR helpdesk", "Payroll", "HRIS"],
  },
  {
    slug: "/bpo-managed-operations/customer-experience",
    pillar: "bpo",
    name: "AI-enabled Customer Experience (CXM)",
    title: "Customer experience, from the first ticket to the renewal call",
    intro: ["Omnichannel support and CX programmes, with AI that classifies, summarises, assists agents and checks quality."],
    cta: "Discuss a CX Programme",
    media: { poster: "/media/company/callcenter-group.jpg" },
    tags: ["Omnichannel", "Retention", "Agent assist", "Auto QA"],
  },
  {
    slug: "/bpo-managed-operations/ecommerce",
    pillar: "bpo",
    name: "E-commerce Operations",
    title: "Keep catalogue, order, and returns work moving",
    intro: [
      "We help manage catalogue updates, SKU onboarding, attribute tagging, order exceptions, and returns workflows. Your team sets the business rules, and we use them to process standard requests and escalate exceptions.",
    ],
    cta: "Discuss E-commerce Operations",
    media: bpoClip("marquee"),
    tags: ["Catalogue", "SKUs", "Orders", "Returns"],
  },
];

/** Services with their own purpose-built page (not the generic ServiceDetailPage). */
export const CUSTOM_PAGES = new Set([
  "/ai-data-services/physical-ai",
  "/ai-data-services/process-automation",
  "/bpo-managed-operations/finance-accounting",
  "/bpo-managed-operations/hr-services",
  "/bpo-managed-operations/customer-experience",
  "/industries/it-help-desk",
]);

export const servicesFor = (p: ServiceDetail["pillar"]) => SERVICES.filter((s) => s.pillar === p);

/* ----------------------------------------------------------- industries */

export const INDUSTRIES_HUB = {
  eyebrow: "Industries",
  title: "Services shaped around the work in your industry",
  text: "Explore the workflows, data needs, and delivery models that matter in your industry. Each industry page connects a specific problem to the service that can address it.",
};

/** Per-industry focus areas (from the copy doc) and the services they link to. */
export const INDUSTRY_DETAIL: Record<string, { focus: string[]; services: string[] }> = {
  "/industries/financial-services": { focus: ["Document intake and routing", "Reconciliation support", "Dedicated technology teams"], services: ["/ai-data-services/process-automation", "/bpo-managed-operations/finance-accounting", "/gcc-services/dedicated-teams"] },
  "/industries/healthcare": { focus: ["Governed document workflows", "Domain-specific dataset preparation", "Application support"], services: ["/ai-data-services/process-automation", "/ai-data-services/ai-data-operations", "/industries/it-help-desk"] },
  "/industries/technology": { focus: ["Model evaluation", "Data labelling", "Written customer support", "Engineering capacity"], services: ["/ai-data-services/model-evaluation", "/ai-data-services/data-annotation", "/bpo-managed-operations/customer-support", "/gcc-services/managed-delivery"] },
  "/industries/retail": { focus: ["Catalogue quality", "Order exceptions", "Returns support", "Product data preparation"], services: ["/bpo-managed-operations/ecommerce", "/bpo-managed-operations/customer-support", "/ai-data-services/data-annotation"] },
  "/industries/mobility": { focus: ["ADAS and sensor annotation", "Fleet and customer support workflows", "Engineering delivery"], services: ["/ai-data-services/data-annotation", "/bpo-managed-operations/customer-support", "/gcc-services/managed-delivery"] },
  "/industries/public-sector": { focus: ["Document intake", "Application support", "Service request triage within agreed access requirements"], services: ["/ai-data-services/process-automation", "/industries/it-help-desk", "/gcc-services/dedicated-teams"] },
  "/industries/energy": { focus: ["Technical support", "Data quality workflows", "Reconciliation support"], services: ["/industries/it-help-desk", "/ai-data-services/ai-data-operations", "/bpo-managed-operations/finance-accounting"] },
};

/* ------------------------------------------------------ company, cases */

export const CASES_HUB = {
  eyebrow: "Case Studies",
  title: "See how Adept GIC delivers",
  text: "Explore work across AI data programmes, GCC delivery, and managed operations. Each case explains what the client needed, what Adept GIC delivered, and how the outcome was measured.",
  filters: ["All Work", "AI & Data", "GCC", "BPO"],
};

export const COMPANY = {
  eyebrow: "Company",
  title: "About Adept GIC",
  text: "Adept GIC brings together AI and data teams, India-based GCC delivery, and managed business operations. We work with enterprise teams that need additional capacity, specialist delivery, or a partner to run a defined workflow.",
  why: "Agree on responsibilities, escalation paths, and measures of quality before delivery starts. Review the work together and use the findings to improve the process as scope grows.",
  locations: "Explore our offices and delivery locations, and find the right contact for your programme.",
  careers: "Explore opportunities to work on enterprise data, technology, and operations programmes.",
};

export const CONTACT = {
  eyebrow: "Contact",
  title: "Tell us what you need to build or run",
  text: "Share the service you’re interested in, the work you need done, and when you expect to start. We’ll use your requirements to identify the right delivery team for an initial discussion.",
  services: ["AI & Data Services", "GCC Services", "BPO & Managed Operations", "Other"],
};
