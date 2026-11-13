// Media-led sections for the service, industry and hub pages that use shared templates.
// AI service copy follows the "AI/ML Data Operations" part of ADEPT_2027_Services.docx; the rest
// builds on the site copy in pages.ts. Media credits: public/media/services/CREDITS.md.
import type { Mosaic, Rail, Story } from "./servicesStories";

export type Extra = {
  story?: Story;
  mosaic?: Mosaic;
  chips?: { eyebrow: string; lines: [string, string]; side?: string; items: string[] };
  story2?: Story;
  rail?: Rail;
  tools?: { eyebrow: string; title: string; platforms: { name: string; use: string }[] };
};

const S = "/media/services";
const c = (n: string) => ({ video: `${S}/${n}.mp4`, image: `${S}/${n}.jpg` });
const p = (n: string) => `${S}/${n}.jpg`;
const v = (path: string) => ({ video: `/media/${path}.mp4`, image: `/media/${path}.jpg` });
const img = (path: string) => `/media/${path}.jpg`;

const AI_TOOLS = {
  eyebrow: "Tools",
  title: "Fluent in the annotation and ML stack.",
  platforms: [
    { name: "CVAT", use: "Computer vision annotation" },
    { name: "Label Studio", use: "Multimodal data labelling" },
    { name: "Roboflow", use: "Computer vision data management" },
    { name: "Hugging Face", use: "Model and dataset ecosystem" },
    { name: "NVIDIA", use: "AI infrastructure and development" },
    { name: "Python & SQL", use: "Pipelines, checks and QA dashboards" },
  ],
};

/* ================================================================ services */

export const SERVICE_EXTRAS: Record<string, Extra> = {
  "/ai-data-services/ai-data-operations": {
    story: {
      eyebrow: "Managed data operations",
      lines: ["Beyond annotation:", "the whole model lifecycle."],
      text: "Move past one-off labelling jobs to a dedicated operation that sources, prepares, reviews and monitors the data your models depend on, batch after batch.",
      items: ["End-to-end annotation project management", "Dedicated AI data operations teams", "Data quality assurance and audit", "Annotation workflow management", "Data pipeline monitoring", "Annotation platform administration", "Quality reporting and dashboards", "Long-term managed data operations"],
      media: { ...c("mt-charts"), caption: "Quality findings reviewed with your team every cycle" },
    },
    mosaic: {
      eyebrow: "Across the lifecycle",
      lines: ["From raw data", "to a model you trust."],
      tiles: [
        { ...v("ai-data/ego-kitchen"), size: "hero", tag: "Sourcing", title: "Data sourcing and collection", text: "Text, image, audio and video collection, including multilingual data across 40+ languages.", href: "/ai-data-services/data-annotation" },
        { ...v("ai/seg-crossing"), tag: "Labelling", title: "Annotation", text: "Boxes, polygons, segmentation and tracking.", href: "/ai-data-services/data-annotation" },
        { image: p("dt-p-screen"), title: "LLM data operations", text: "SFT datasets, preference ranking, RLHF and DPO data.", href: "/ai-data-services/model-evaluation" },
        { ...c("dev-code"), tag: "Training", title: "Training support", text: "Dataset preparation, balancing and augmentation." },
        { image: p("dt-p-charts"), title: "Testing and evaluation", text: "Benchmarks, regression tests and red-team data.", href: "/ai-data-services/model-evaluation" },
      ],
    },
    rail: {
      eyebrow: "How a programme runs",
      lines: ["Guidelines first,", "then every batch checked."],
      steps: [
        { image: p("dt-p-code"), title: "Write the guidelines", text: "Turn your requirements into instructions, examples and edge-case rules that reviewers can apply consistently.", detail: ["Taxonomy", "Gold examples", "Edge cases"] },
        { image: p("of-p-team"), title: "Calibrate the team", text: "Reviewers label a sample, we compare against your answers and close the gaps before production starts.", detail: ["Calibration set", "Agreement scores", "Feedback loop"] },
        { image: p("dt-p-screen"), title: "Produce with QA", text: "Batches move through labelling, review and sampling, with disagreements routed to senior reviewers.", detail: ["Multi-pass review", "Sampling", "Adjudication"] },
        { image: p("dt-p-charts"), title: "Deliver and report", text: "Data arrives in your format with quality findings, error categories and open questions for your team.", detail: ["Agreed formats", "Error categories", "Exceptions log"] },
      ],
    },
    tools: AI_TOOLS,
  },

  "/ai-data-services/data-annotation": {
    story: {
      eyebrow: "Every data type",
      lines: ["Images, video, LiDAR,", "audio, text and documents."],
      text: "One team, one quality process, across the data types your models learn from. Scope the task around the model need, and we build the instructions and checks around it.",
      items: ["Image classification and object detection", "Bounding boxes and polygon segmentation", "Semantic and instance segmentation", "Video annotation and object tracking", "Audio transcription and speaker identification", "NLP entity recognition and text classification", "LiDAR and 3D point-cloud annotation", "Document and OCR annotation"],
      media: { ...v("ai/seg-crossing"), caption: "Segmentation masks reviewed frame by frame" },
    },
    mosaic: {
      eyebrow: "In production",
      lines: ["Labels your models", "can learn from."],
      tiles: [
        { ...v("ai/lidar-split"), size: "hero", tag: "LiDAR", title: "3D point clouds for ADAS", text: "Cuboids, tracking and sensor fusion, with agreed rules for occlusion and edge cases." },
        { ...v("ai/pointcloud-person"), size: "tall", tag: "3D", title: "People and pose", text: "Keypoints and body pose in 3D scenes." },
        { ...v("ai/aerial-traffic"), tag: "Tracking", title: "Object tracking", text: "IDs held across every frame." },
        { ...v("ai-data/ego-fold"), tag: "Egocentric", title: "Hands and actions", text: "Activity labels for first-person video." },
      ],
    },
    rail: {
      eyebrow: "Pilot first",
      lines: ["Prove the quality", "before you scale."],
      side: "Every annotation programme starts with a pilot on your data, so quality and throughput are measured, not promised.",
      steps: [
        { image: p("dt-p-code"), title: "Share a sample", text: "Send representative data and your taxonomy. We flag ambiguous classes and edge cases early.", detail: ["Sample data", "Taxonomy review"] },
        { image: p("of-p-team"), title: "Calibrate", text: "Reviewers label the sample; we measure agreement with your answers and refine the instructions.", detail: ["Agreement", "Instruction fixes"] },
        { image: p("dt-p-screen"), title: "Run the pilot", text: "Produce a pilot batch with full QA and report accuracy, throughput and the errors we found.", detail: ["Accuracy", "Throughput", "Error report"] },
        { image: p("dt-p-charts"), title: "Scale", text: "Ramp up the team with the same guidelines, sampling and weekly quality reviews.", detail: ["Ramp plan", "Weekly QA"] },
      ],
    },
    tools: AI_TOOLS,
  },

  "/ai-data-services/audio-speech-data": {
    story: {
      eyebrow: "Speech data",
      lines: ["Many languages,", "many voices, one standard."],
      text: "Collect, transcribe and label speech for ASR, voice agents and language models, with conventions agreed before the first hour of audio is processed.",
      items: ["Speech recording and transcription datasets", "Multilingual data collection across 40+ languages", "Audio transcription and speaker identification", "Timestamps, tags and noise labels", "NLP and speech model training support", "Multilingual LLM evaluation"],
      media: { ...c("au-mix"), caption: "Audio checked for quality, noise and overlap before transcription" },
    },
    mosaic: {
      eyebrow: "What we work with",
      lines: ["Real conversations,", "real recording conditions."],
      tiles: [
        { ...c("au-podcast"), size: "hero", tag: "Conversational", title: "Multi-speaker conversations", text: "Diarisation, overlapping speech and turn-level timestamps." },
        { ...v("ai/waveform"), size: "tall", tag: "Signal", title: "Accents and noise", text: "Accent, background noise and recording quality tagged per clip." },
        { ...c("au-mic"), tag: "Studio", title: "Scripted recordings", text: "Prompted speech collected to a spec." },
        { ...v("ai-data/face-podcast"), tag: "Multimodal", title: "Audio with video", text: "Speech aligned to faces and landmarks." },
      ],
    },
    rail: {
      eyebrow: "How we start",
      lines: ["Hear the audio first,", "then agree the rules."],
      steps: [
        { image: p("dt-p-screen"), title: "Assess sample audio", text: "We review languages, accents, recording quality, background noise and overlapping speech in your sample.", detail: ["Languages", "Accents", "Noise"] },
        { image: p("dt-p-code"), title: "Agree conventions", text: "Transcription style, speaker labels, tags for non-speech events and how to mark unclear words.", detail: ["Style guide", "Speaker labels", "Event tags"] },
        { image: p("of-p-team"), title: "Transcribe and review", text: "Native-speaker transcribers produce, reviewers sample and correct, and recurring errors feed back into the guide.", detail: ["Native speakers", "Second pass", "Sampling"] },
        { image: p("dt-p-charts"), title: "Deliver with metrics", text: "Aligned transcripts in your format with word-error findings and a log of ambiguous segments.", detail: ["Aligned files", "Quality findings"] },
      ],
    },
  },

  "/ai-data-services/model-evaluation": {
    story: {
      eyebrow: "Generative AI and LLM data",
      lines: ["Human judgment,", "at the scale LLMs need."],
      text: "A high-priority service for teams building or deploying large language models: data to fine-tune them and reviewers to judge what they produce.",
      items: ["Supervised fine-tuning (SFT) datasets", "Human feedback and preference ranking", "RLHF and DPO data preparation", "Prompt-response evaluation", "AI-generated content review", "Hallucination and factuality checks", "Safety, toxicity and bias assessment", "RAG dataset preparation and evaluation"],
      media: { image: p("dt-p-screen"), caption: "Responses scored against a rubric your team agreed" },
    },
    chips: {
      eyebrow: "Model testing",
      lines: ["Find the failures", "before your users do."],
      side: "Testing that runs before launch and again after every model update.",
      items: ["Functional and accuracy testing", "Model output validation", "Benchmark dataset creation", "LLM response quality assessment", "Adversarial and red-team data", "Bias and fairness evaluation", "Robustness and edge-case testing", "Regression testing after updates", "Multilingual LLM evaluation"],
    },
    rail: {
      eyebrow: "How an evaluation runs",
      lines: ["From example outputs", "to findings you can act on."],
      steps: [
        { image: p("dt-p-code"), title: "Share example outputs", text: "Send outputs and the behaviours you want to test. We draft the review categories with you.", detail: ["Sample outputs", "Target behaviours"] },
        { image: p("of-p-team"), title: "Build the rubric", text: "Turn quality expectations into scoring criteria with examples of each score.", detail: ["Criteria", "Score anchors", "Escalation rules"] },
        { image: p("dt-p-screen"), title: "Review and adjudicate", text: "Reviewers score and compare responses; disagreements go to expert reviewers.", detail: ["Scoring", "Pairwise comparison", "Expert review"] },
        { image: p("dt-p-charts"), title: "Report findings", text: "Recurring errors by category, with examples, to guide prompts, data curation and the next test set.", detail: ["Error categories", "Examples", "Next tests"] },
      ],
    },
  },

  "/ai-data-services/applied-ai": {
    story: {
      eyebrow: "Model training support",
      lines: ["The data work behind", "a model that ships."],
      text: "Once a use case is defined, we prepare and maintain the data that trains it, and keep people in the loop as the model improves.",
      items: ["Training dataset preparation and validation", "Fine-tuning data preparation", "Image and video model training support", "NLP and speech model training support", "Training data balancing and augmentation", "Model performance benchmarking", "Human-in-the-loop model improvement", "Continuous training data management"],
      media: { ...c("dev-code"), caption: "Pipelines that keep training data current" },
    },
    mosaic: {
      eyebrow: "Use cases we scope",
      lines: ["Start with a problem,", "not a model."],
      tiles: [
        { ...c("ipa-scan"), size: "hero", tag: "Documents", title: "Extract information from documents", text: "Classify documents and pull out the fields your process needs.", href: "/ai-data-services/process-automation" },
        { image: p("hc-p-lab"), size: "tall", title: "Computer vision inspection", text: "Detect defects or check products against a standard." },
        { image: p("dt-p-charts"), title: "Demand forecasting", text: "Better forecasts from the data you already hold." },
        { ...c("ipa-code"), tag: "Integration", title: "Pipelines and integration", text: "Data flows tested in your environment." },
      ],
    },
    rail: {
      eyebrow: "Discovery to pilot",
      lines: ["Four steps to know", "if it will work."],
      steps: [
        { image: p("of-p-team"), title: "Define success", text: "Agree the decision the model supports and the measure that proves it’s working.", detail: ["Use case", "Success criteria"] },
        { image: p("dt-p-code"), title: "Assess data readiness", text: "Check what data exists, its quality and gaps, and what must be collected or labelled.", detail: ["Data audit", "Gap list"] },
        { image: p("dt-p-screen"), title: "Build the pilot", text: "Scope pipelines and integrations needed to test the approach in your environment.", detail: ["Pipelines", "Integration", "Baseline"] },
        { image: p("dt-p-charts"), title: "Decide on production", text: "Review results against the criteria and plan the path to production, or stop early.", detail: ["Results", "Go / no-go"] },
      ],
    },
  },

  "/gcc-services/setup-operations": {
    story: {
      eyebrow: "What a centre can own",
      lines: ["More than capacity:", "a capability."],
      text: "A Global Capability Centre works best when it owns outcomes, not just tasks. We help you decide what it should own first and how that grows.",
      points: [
        { title: "Engineering", text: "Product engineering, QA and platform work alongside your global teams." },
        { title: "Data and AI", text: "Data engineering, analytics and the data operations behind your models." },
        { title: "Technology support", text: "Application support, cloud operations and the service desk." },
        { title: "Business operations", text: "Finance, HR and customer operations run to documented procedures." },
      ],
      media: { ...v("gcc/tower"), caption: "A centre planned around its mandate" },
    },
    mosaic: {
      eyebrow: "Inside a centre",
      lines: ["Teams that work", "as part of yours."],
      tiles: [
        { ...v("gcc/floor"), size: "hero", tag: "Delivery floor", title: "Teams built around your roadmap", text: "Roles, onboarding and delivery routines agreed with your leaders." },
        { ...c("mt-office"), size: "tall", tag: "Collaboration", title: "Overlap with your hours", text: "Working hours and rituals set for real collaboration." },
        { ...v("gcc/cabins"), tag: "Leadership", title: "Local leadership", text: "Managers accountable for delivery and people." },
        { ...c("mt-team"), tag: "Governance", title: "Regular reviews", text: "Performance and capacity reviewed on a schedule." },
      ],
    },
    rail: {
      eyebrow: "Setup roadmap",
      lines: ["From mandate", "to a running centre."],
      steps: [
        { image: img("gcc/tower"), title: "Define the mandate", text: "Agree what the centre owns, the capabilities to build first and how it works with global teams.", detail: ["Mandate", "First capabilities", "Operating model"] },
        { image: img("gcc/floor"), title: "Mobilise the first team", text: "Roles, hiring plan, access and onboarding, and the milestones the first team works to.", detail: ["Roles", "Hiring plan", "Onboarding"] },
        { image: img("gcc/cabins"), title: "Set governance", text: "Escalation routes, reporting and the reviews that keep delivery visible to headquarters.", detail: ["Escalation", "Reporting", "Reviews"] },
        { image: img("gcc/rows"), title: "Expand scope", text: "Use performance and capacity reviews to decide what the centre takes on next.", detail: ["Capacity", "New workstreams"] },
      ],
    },
  },

  "/gcc-services/dedicated-teams": {
    story: {
      eyebrow: "Your team, your way of working",
      lines: ["A team that knows", "your systems and goals."],
      text: "A dedicated team works only on your priorities, in your tools, with the hours and routines your people already use.",
      points: [
        { title: "Roles you define", text: "Engineers, analysts, QA or operations specialists, sized to your roadmap." },
        { title: "Continuity", text: "The same people build context over time, with documented knowledge so it isn’t lost." },
        { title: "Visible delivery", text: "Reporting and reviews agreed up front, so you always know what the team is doing." },
      ],
      media: { ...c("dev-team"), caption: "Dedicated engineers working inside your tools" },
    },
    mosaic: {
      eyebrow: "Teams we build",
      lines: ["Sustained capacity", "for a function or programme."],
      tiles: [
        { ...c("dev-pair"), size: "hero", tag: "Engineering", title: "Product and platform engineering", text: "Feature work, QA and platform support on your roadmap." },
        { ...c("mt-office"), size: "tall", tag: "Operations", title: "Business operations", text: "Finance, HR and customer operations teams." },
        { image: p("dt-p-charts"), title: "Data and analytics", text: "Reporting, BI and data engineering." },
        { ...v("bpo/typing"), tag: "Support", title: "Support teams", text: "Application and customer support." },
      ],
    },
    rail: {
      eyebrow: "Getting started",
      lines: ["From roles", "to a productive team."],
      steps: [
        { image: p("of-p-team"), title: "Define roles", text: "Agree skills, seniority, working hours and how the team fits your organisation.", detail: ["Skills", "Seniority", "Hours"] },
        { image: img("gcc/floor"), title: "Recruit and onboard", text: "We hire against your criteria, you join final interviews, and onboarding covers your tools and access.", detail: ["Your interviews", "Access", "Tooling"] },
        { image: p("dt-p-code"), title: "Transfer knowledge", text: "Shadowing, documentation and a ramp plan so the team takes ownership step by step.", detail: ["Shadowing", "Runbooks", "Ramp plan"] },
        { image: p("dt-p-charts"), title: "Review and grow", text: "Regular reviews of output and capacity, and a plan for when the team should grow.", detail: ["Reviews", "Growth plan"] },
      ],
    },
  },

  "/gcc-services/managed-delivery": {
    story: {
      eyebrow: "Workstreams",
      lines: ["A defined workstream,", "delivered end to end."],
      text: "Hand over a scope rather than a headcount. We agree responsibilities, release and support procedures, and the measures used to review delivery.",
      items: ["Product engineering", "Data engineering", "Software QA and test automation", "Application support", "Cloud operations", "Release management"],
      media: { ...c("dev-code"), caption: "Releases, support and QA run to agreed procedures" },
    },
    mosaic: {
      eyebrow: "In delivery",
      lines: ["Engineering, QA", "and operations together."],
      tiles: [
        { ...c("dev-team"), size: "hero", tag: "Engineering", title: "Build and ship", text: "Product and data engineering on a shared backlog." },
        { ...c("it-rack"), size: "tall", tag: "Cloud ops", title: "Run and monitor", text: "Cloud operations and monitoring." },
        { ...c("ipa-code"), tag: "QA", title: "Test and release", text: "Automated tests before every release." },
        { image: p("it-p-monitoring"), title: "Support", text: "Application support with agreed SLAs." },
      ],
    },
    rail: {
      eyebrow: "How it runs",
      lines: ["Scope, transition,", "run and improve."],
      steps: [
        { image: p("of-p-team"), title: "Scope the workstream", text: "Agree what we own, interfaces with your teams and the measures of delivery.", detail: ["Scope", "Interfaces", "Measures"] },
        { image: p("dt-p-code"), title: "Transition", text: "Knowledge transfer, environment access and a parallel run before we take ownership.", detail: ["Knowledge transfer", "Parallel run"] },
        { image: p("it-p-monitors"), title: "Run", text: "Deliver to the agreed release and support procedures, with regular reporting.", detail: ["Releases", "Support", "Reporting"] },
        { image: p("dt-p-charts"), title: "Improve", text: "Review delivery measures together and agree improvements each quarter.", detail: ["Quarterly review", "Improvements"] },
      ],
    },
  },

  "/bpo-managed-operations/customer-support": {
    story: {
      eyebrow: "Written support",
      lines: ["Chat, email and tickets,", "in your tone of voice."],
      text: "A dedicated team handles written customer interactions using your policies and tools, with AI assisting on triage and drafts where you agree.",
      points: [
        { title: "Live chat", text: "Real-time answers for order, account and product questions." },
        { title: "Email", text: "Queues worked in priority order, with consistent, on-brand replies." },
        { title: "Tickets", text: "Follow-up, escalation and closure in your help desk." },
      ],
      media: { ...c("cx-agents"), caption: "Agents working chat, email and tickets from one queue" },
    },
    mosaic: {
      eyebrow: "The team",
      lines: ["Trained on your product", "before the first ticket."],
      tiles: [
        { ...v("bpo/floor"), size: "hero", tag: "Live floor", title: "A dedicated queue team", text: "Agents who learn your policies, products and escalation rules." },
        { image: p("cx-p-agent"), size: "tall", title: "Quality sampling", text: "Interactions reviewed against your standards every week." },
        { ...v("bpo/typing"), tag: "Drafting", title: "AI-assisted drafts", text: "Agents review and personalise every reply." },
        { image: p("cx-p-headsets"), title: "Escalation", text: "Specialist cases routed with full context.", href: "/bpo-managed-operations/customer-experience" },
      ],
    },
    rail: {
      eyebrow: "Launch plan",
      lines: ["From your knowledge base", "to a live queue."],
      steps: [
        { image: p("cx-p-office"), title: "Learn your policies", text: "Knowledge base, macros and the requests agents may resolve versus escalate.", detail: ["Knowledge base", "Macros", "Escalation rules"] },
        { image: p("cx-p-headsets"), title: "Train and test", text: "Agents practise on real past tickets and are checked before go-live.", detail: ["Past tickets", "Certification"] },
        { image: p("cx-p-agent"), title: "Go live", text: "Start with one queue and agreed hours; add channels as the team settles.", detail: ["One queue", "Agreed hours"] },
        { image: p("cx-p-phone"), title: "Measure and improve", text: "First response, resolution time, backlog and quality scores reviewed together.", detail: ["First response", "Resolution", "Quality"] },
      ],
    },
  },

  "/bpo-managed-operations/ecommerce": {
    story: {
      eyebrow: "Store operations",
      lines: ["The work behind", "every order."],
      text: "Catalogue, order and returns work that grows with your store. You set the business rules; we process standard requests and escalate the exceptions.",
      points: [
        { title: "Catalogue and SKUs", text: "Product onboarding, attribute tagging, image checks and listing quality." },
        { title: "Orders", text: "Order exceptions, address issues, payment holds and status updates." },
        { title: "Returns and refunds", text: "Returns processed within policy, with refunds and replacements raised." },
      ],
      media: { ...c("ec-catalog"), caption: "New products photographed, tagged and listed" },
      portrait: true,
    },
    mosaic: {
      eyebrow: "End to end",
      lines: ["From the product page", "to the doorstep."],
      tiles: [
        { ...c("ec-browse"), size: "hero", tag: "Catalogue", title: "Product pages that convert", text: "Accurate attributes, clean images and consistent descriptions." },
        { ...c("ec-van"), size: "tall", tag: "Fulfilment", title: "Order exceptions", text: "Delayed, split and failed deliveries followed up." },
        { ...c("ec-box"), tag: "Returns", title: "Returns", text: "Processed within policy, every day." },
        { image: p("rt-p-store"), title: "Marketplace listings", text: "Listings kept consistent across channels." },
      ],
    },
    rail: {
      eyebrow: "Life of an exception",
      lines: ["What happens when", "an order goes wrong."],
      steps: [
        { image: p("rt-p-boutique"), title: "Spotted", text: "A failed payment, an address issue or a stock gap is flagged from your order system.", detail: ["Payment", "Address", "Stock"] },
        { image: p("cx-p-agent"), title: "Checked against your rules", text: "The team applies your business rules: retry, contact the customer, or hold.", detail: ["Business rules", "Customer contact"] },
        { image: p("rt-p-grocery"), title: "Resolved or escalated", text: "Standard cases are resolved; anything outside policy goes to your team with context.", detail: ["Resolve", "Escalate"] },
        { image: p("dt-p-charts"), title: "Reported", text: "Exception volumes and causes reported so recurring problems get fixed upstream.", detail: ["Volumes", "Root causes"] },
      ],
    },
  },
};

/* ================================================================ industries */

export const INDUSTRY_EXTRAS: Record<string, Extra> = {
  "/industries/financial-services": {
    story: {
      eyebrow: "Financial services & insurance",
      lines: ["Controlled operations", "for regulated work."],
      text: "Banks, lenders and insurers bring us document-heavy, rules-based work where accuracy and an audit trail matter as much as speed.",
      points: [
        { title: "Document intake and routing", text: "Applications, claims and KYC documents classified, extracted and routed for review.", },
        { title: "Reconciliation support", text: "Accounts matched daily, with breaks investigated and documented." },
        { title: "Dedicated technology teams", text: "Engineering and support teams working inside your controls." },
      ],
      media: { image: p("fs-p-card"), caption: "Exceptions logged with a full audit trail" },
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["Back office, data", "and technology."],
      tiles: [
        { ...c("fa-calc"), size: "hero", tag: "Finance ops", title: "Reconciliation and close", text: "Daily matching and month-end support.", href: "/bpo-managed-operations/finance-accounting" },
        { ...c("ipa-scan"), size: "tall", tag: "Documents", title: "Claims and applications", text: "Intelligent document processing with review.", href: "/ai-data-services/process-automation" },
        { ...c("mt-charts"), tag: "Analytics", title: "Reporting", text: "Dashboards from reconciled data." },
        { ...c("dev-team"), tag: "GCC", title: "Technology teams", text: "Dedicated engineering capacity.", href: "/gcc-services/dedicated-teams" },
      ],
    },
  },
  "/industries/healthcare": {
    story: {
      eyebrow: "Healthcare & life sciences",
      lines: ["Governed workflows", "for sensitive data."],
      text: "Providers, payers and life-science teams use us for document workflows, domain datasets and support, run within agreed access and data-handling rules.",
      points: [
        { title: "Healthcare automation", text: "Claims, eligibility and medical-record document workflows with human review." },
        { title: "Domain datasets", text: "Medical data collection and annotation prepared to clinical guidelines." },
        { title: "Application and IT support", text: "Help desk and application support for clinical and office systems." },
      ],
      media: { ...c("hc-doctor"), caption: "Clinical documents routed with access controls" },
      portrait: true,
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["Records, data", "and the systems around them."],
      tiles: [
        { image: img("company/health-records"), size: "hero", title: "Medical-record workflows", text: "Documents classified, extracted and checked before they reach your systems.", href: "/ai-data-services/process-automation" },
        { ...c("hc-consult"), size: "tall", tag: "Telehealth", title: "Patient support", text: "Appointment scheduling and patient enquiries.", href: "/bpo-managed-operations/customer-experience" },
        { image: p("hc-p-lab"), title: "Life-science data", text: "Datasets prepared for research and models.", href: "/ai-data-services/ai-data-operations" },
        { image: p("it-p-headphones"), title: "IT help desk", text: "Support for clinics and practices.", href: "/industries/it-help-desk" },
      ],
    },
  },
  "/industries/technology": {
    story: {
      eyebrow: "Technology & SaaS",
      lines: ["Data, support and", "engineering capacity."],
      text: "Software and AI companies use us to train and evaluate models, support their customers and add engineering capacity without slowing the roadmap.",
      points: [
        { title: "Model evaluation and data", text: "Labelling, preference data and evaluation for AI products." },
        { title: "Customer support", text: "Written support and technical troubleshooting for SaaS users." },
        { title: "Engineering capacity", text: "Product engineering, QA and cloud operations teams." },
      ],
      media: { ...c("dev-code"), caption: "Engineers and reviewers working in your stack" },
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["From training data", "to tier-2 support."],
      tiles: [
        { image: p("dt-p-screen"), size: "hero", title: "LLM evaluation", text: "Rubric-based review of model outputs.", href: "/ai-data-services/model-evaluation" },
        { ...v("ai/seg-crossing"), size: "tall", tag: "Annotation", title: "Data labelling", text: "Vision, text and audio data.", href: "/ai-data-services/data-annotation" },
        { ...c("cx-agents"), tag: "Support", title: "SaaS support", text: "Chat, email and tickets.", href: "/bpo-managed-operations/customer-support" },
        { ...c("dev-pair"), tag: "Engineering", title: "Delivery teams", text: "Workstreams end to end.", href: "/gcc-services/managed-delivery" },
      ],
    },
  },
  "/industries/retail": {
    story: {
      eyebrow: "Retail & e-commerce",
      lines: ["Store operations that", "keep up with demand."],
      text: "Retailers and marketplaces bring us catalogue, order and customer work that spikes with promotions and seasons.",
      points: [
        { title: "Catalogue quality", text: "Product onboarding, attributes and listing checks." },
        { title: "Orders and returns", text: "Exceptions, refunds and replacements within policy." },
        { title: "Product data for AI", text: "Product images and attributes labelled for search and recommendations." },
      ],
      media: { image: p("rt-p-store"), caption: "Listings kept accurate across every channel" },
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["Online and", "in store."],
      tiles: [
        { ...c("ec-browse"), size: "hero", tag: "E-commerce", title: "E-commerce operations", text: "Catalogue, orders and returns.", href: "/bpo-managed-operations/ecommerce" },
        { ...c("ec-catalog"), size: "tall", tag: "Catalogue", title: "Product content", text: "Images and attributes checked." },
        { image: p("rt-p-grocery"), title: "Product data labelling", text: "Training data for retail AI.", href: "/ai-data-services/data-annotation" },
        { ...c("cx-team"), tag: "CX", title: "Customer support", text: "Seasonal capacity included.", href: "/bpo-managed-operations/customer-experience" },
      ],
    },
  },
  "/industries/mobility": {
    story: {
      eyebrow: "Transportation & mobility",
      lines: ["Sensor data for ADAS,", "support for fleets."],
      text: "Automotive and logistics teams use us for perception data, fleet and customer support, and engineering delivery.",
      points: [
        { title: "ADAS and sensor annotation", text: "Camera, LiDAR and fused data with agreed edge-case rules." },
        { title: "Fleet support workflows", text: "Driver, delivery and customer support queues." },
        { title: "Engineering delivery", text: "Data pipelines and tooling teams." },
      ],
      media: { ...c("mob-truck"), caption: "Fleet and delivery issues handled around the clock" },
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["On the road", "and in the data."],
      tiles: [
        { ...v("ai/lidar-split"), size: "hero", tag: "LiDAR", title: "Perception data", text: "3D cuboids, tracking and sensor fusion.", href: "/ai-data-services/data-annotation" },
        { ...v("ai/seg-crossing"), size: "tall", tag: "Segmentation", title: "Scene understanding", text: "Road, lane and object segmentation." },
        { ...v("ai/aerial-traffic"), tag: "Tracking", title: "Traffic data", text: "Objects tracked across frames." },
        { ...c("ec-van"), tag: "Logistics", title: "Delivery support", text: "Exceptions and customer updates.", href: "/bpo-managed-operations/customer-support" },
      ],
    },
  },
  "/industries/public-sector": {
    story: {
      eyebrow: "Public sector",
      lines: ["Records and service", "requests, handled with care."],
      text: "Public bodies use us to digitise records, triage service requests and support their systems, within agreed access requirements.",
      points: [
        { title: "Records digitisation", text: "Paper records scanned, classified and indexed." },
        { title: "Service request triage", text: "Citizen enquiries categorised and routed to the right team." },
        { title: "Application support", text: "Help desk and application support for staff systems." },
      ],
      media: { image: p("ps-p-civic"), caption: "Work carried out within agreed access requirements" },
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["Paper to digital,", "queue to answer."],
      tiles: [
        { ...c("fa-docs"), size: "hero", tag: "Records", title: "Document intake", text: "Records classified and indexed for search.", href: "/ai-data-services/process-automation" },
        { ...c("ipa-data"), size: "tall", tag: "Automation", title: "Workflow automation", text: "Routine steps automated, with review." },
        { ...c("it-agent"), tag: "Help desk", title: "Staff IT support", text: "L1 and L2 support.", href: "/industries/it-help-desk" },
        { image: p("cx-p-headsets"), title: "Citizen enquiries", text: "Triage and response." },
      ],
    },
  },
  "/industries/energy": {
    story: {
      eyebrow: "Energy & commodities",
      lines: ["Field data, documents", "and the back office."],
      text: "Energy and commodity businesses use us for document processing, field and asset data preparation, technical support and reconciliation.",
      points: [
        { title: "Data quality workflows", text: "Field, asset and sensor data cleaned and validated." },
        { title: "Technical support", text: "Help desk and application support for operations teams." },
        { title: "Reconciliation support", text: "Trades, invoices and accounts matched and checked." },
      ],
      media: { ...c("en-wind"), caption: "Asset and field data prepared for analysis" },
    },
    mosaic: {
      eyebrow: "Where we help",
      lines: ["From the field", "to the ledger."],
      tiles: [
        { image: img("ai/ai-aerial"), size: "hero", title: "Aerial and asset imagery", text: "Imagery labelled for inspection models.", href: "/ai-data-services/ai-data-operations" },
        { ...c("it-rack"), size: "tall", tag: "Support", title: "Technical support", text: "Systems monitored and supported.", href: "/industries/it-help-desk" },
        { ...c("fa-calc"), tag: "Finance", title: "Reconciliation", text: "Accounts matched daily.", href: "/bpo-managed-operations/finance-accounting" },
        { image: p("dt-p-charts"), title: "Reporting", text: "Operational dashboards." },
      ],
    },
  },
};

/* ================================================================ hubs */

export const HUB_EXTRAS: Record<"ai" | "gcc" | "bpo" | "industries" | "company", Extra> = {
  ai: {
    rail: {
      eyebrow: "The AI model lifecycle",
      lines: ["Six services,", "one connected operation."],
      side: "Use one stage or all of them. Each hands clean, documented data to the next.",
      steps: [
        { image: img("ai-data/ego-kitchen"), title: "Data sourcing and collection", text: "Text, image, audio and video collection, web and structured data, multilingual data across 40+ languages, and synthetic data generation.", detail: ["Multimodal", "40+ languages", "Synthetic data"] },
        { image: img("ai/seg-crossing"), title: "Data annotation and labelling", text: "Detection, segmentation, tracking, LiDAR, NLP, audio and document annotation.", detail: ["Vision", "LiDAR", "NLP", "OCR"] },
        { image: p("dt-p-screen"), title: "Generative AI and LLM data", text: "SFT datasets, preference ranking, RLHF and DPO data, hallucination and safety reviews, and RAG evaluation.", detail: ["SFT", "RLHF / DPO", "RAG"] },
        { image: p("dt-p-code"), title: "Model training support", text: "Dataset preparation, balancing and augmentation, benchmarking and human-in-the-loop improvement.", detail: ["Preparation", "Benchmarking", "HITL"] },
        { image: p("dt-p-charts"), title: "Model testing and evaluation", text: "Accuracy, robustness, bias and red-team testing, with regression tests after every update.", detail: ["Red team", "Bias", "Regression"] },
        { image: p("of-p-team"), title: "Managed data operations", text: "Dedicated teams, platform administration, QA audits and dashboards for long-running programmes.", detail: ["Dedicated teams", "QA audit", "Dashboards"] },
      ],
    },
    tools: AI_TOOLS,
  },
  gcc: {
    mosaic: {
      eyebrow: "What centres run",
      lines: ["Engineering, data,", "support and operations."],
      tiles: [
        { ...c("dev-team"), size: "hero", tag: "Engineering", title: "Product engineering", text: "Teams that ship on your roadmap.", href: "/gcc-services/managed-delivery" },
        { ...c("mt-office"), size: "tall", tag: "Operations", title: "Business operations", text: "Finance, HR and customer teams.", href: "/bpo-managed-operations" },
        { ...c("mt-charts"), tag: "Data", title: "Data and analytics", text: "Data engineering and BI.", href: "/gcc-services/dedicated-teams" },
        { ...c("it-agent"), tag: "Support", title: "Technology support", text: "Service desk and app support.", href: "/industries/it-help-desk" },
      ],
    },
  },
  bpo: {
    mosaic: {
      eyebrow: "Our operations",
      lines: ["Customers, finance,", "people and IT."],
      side: "Each practice has its own page with the full scope, platforms and how we start.",
      tiles: [
        { ...c("cx-team"), size: "hero", tag: "CXM", title: "Customer experience", text: "Omnichannel support and retention, with AI assisting agents.", href: "/bpo-managed-operations/customer-experience" },
        { ...c("hr-interview"), size: "tall", tag: "HR", title: "HR Global Services", text: "Recruitment, HR operations and payroll support.", href: "/bpo-managed-operations/hr-services" },
        { ...c("fa-calc"), tag: "F&A", title: "Finance & Accounting", text: "AP, AR, close and FP&A.", href: "/bpo-managed-operations/finance-accounting" },
        { ...c("it-agent"), tag: "IT", title: "IT help desk", text: "L0–L3 support.", href: "/industries/it-help-desk" },
      ],
    },
  },
  industries: {
    story: {
      eyebrow: "How we work across industries",
      lines: ["Same discipline,", "domain-specific detail."],
      text: "The way we run work stays the same in every sector: documented procedures, agreed measures and people accountable for quality. What changes is the domain training, the rules and the systems.",
      points: [
        { title: "Domain training", text: "Teams trained on your terminology, products and regulations before they start." },
        { title: "Your controls", text: "Access, data handling and approvals set by you and built into the workflow." },
        { title: "Shared measures", text: "Quality and turnaround agreed up front and reviewed together." },
      ],
      media: { ...c("mt-team"), caption: "Domain training before every launch" },
    },
  },
  company: {
    mosaic: {
      eyebrow: "How we work",
      lines: ["Accountable teams,", "visible delivery."],
      tiles: [
        { ...v("gcc/floor"), size: "hero", tag: "Delivery", title: "Teams that own the outcome", text: "Every programme has named leads accountable for quality and timelines." },
        { ...c("mt-office"), size: "tall", tag: "Collaboration", title: "Working in your hours", text: "Overlap and rituals agreed with your team." },
        { ...c("mt-charts"), tag: "Reviews", title: "Regular reviews", text: "Findings used to improve the process." },
        { image: p("of-p-team"), title: "Training first", text: "Teams calibrated before production starts." },
      ],
    },
  },
};
