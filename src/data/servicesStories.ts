// Media-led sections for the 2027 service pages. Copy follows "ADEPT_2027_Services.docx";
// media: Pexels clips and Unsplash photos (see public/media/services/CREDITS.md).
import type { Tile } from "@/components/sections/service/ClipMosaic";
import type { Step } from "@/components/sections/service/ProcessRail";

const M = "/media/services";
const clip = (n: string) => ({ video: `${M}/${n}.mp4`, image: `${M}/${n}.jpg` });
const photo = (n: string) => `${M}/${n}.jpg`;

export type Story = {
  eyebrow: string;
  lines: [string, string];
  text: string;
  points?: { title: string; text: string }[];
  items?: string[];
  media: { video?: string; image: string; caption?: string };
  portrait?: boolean;
};
export type Rail = { eyebrow: string; lines: [string, string]; side?: string; steps: Step[] };
export type Mosaic = { eyebrow: string; lines: [string, string]; side?: string; tiles: Tile[] };

/* ------------------------------------------------------------------ Finance */

export const FA_MOSAIC: Mosaic = {
  eyebrow: "The team behind your books",
  lines: ["Accountants and AI,", "on the same ledger."],
  side: "AI reads, matches and flags. Trained accountants review, resolve and keep the books moving. Your team approves.",
  tiles: [
    { ...clip("fa-calc"), size: "hero", tag: "Reconciliation", title: "Every account reconciled, every month", text: "Bank, card, vendor and intercompany accounts matched automatically, with differences investigated by a person." },
    { ...clip("fa-review"), size: "tall", tag: "Review", title: "A person checks the exceptions", text: "Duplicates, missing receipts and bank-detail changes go to an accountant before anything is posted." },
    { ...clip("fa-docs"), tag: "Documents", title: "Paper in, data out", text: "Invoices, receipts, W-2s and 1099s captured and filed." },
    { image: photo("fa-p-charts"), title: "Reporting you can act on", text: "P&L, cash flow and budget-versus-actual, every month." },
  ],
};

export const FA_FOR: Story = {
  eyebrow: "Who we work with",
  lines: ["Small businesses, CPA firms", "and growing finance teams."],
  text: "Whether you need someone to keep the books, extra hands in tax season or a back office for a multi-entity business, we start with the work you already do and the system you already use.",
  points: [
    { title: "Small and mid-sized businesses", text: "Bookkeeping, payables, receivables, payroll support and a monthly close on QuickBooks Online, Xero or Sage." },
    { title: "CPA and accounting firms", text: "Virtual finance teams for bookkeeping, tax workpapers, document collection and reconciliations, with seasonal capacity when deadlines bunch up." },
    { title: "Mid-market and multi-entity companies", text: "AP and AR operations, intercompany reconciliation, close support and controllership reporting on NetSuite or Dynamics 365." },
  ],
  media: { image: photo("fa-p-tax"), caption: "Tax documents classified and checked for what’s missing before review" },
};

export const FA_RAIL: Rail = {
  eyebrow: "How we start",
  lines: ["From one workflow", "to the whole back office."],
  side: "Most clients begin with a single process, usually payables or bookkeeping, and add areas once the first one runs to plan.",
  steps: [
    { image: photo("fa-p-review"), title: "Map the workflow", text: "We walk through how the work is done today: the documents, the systems, the checks and who approves what.", detail: ["Process walkthrough", "Access and controls", "Approval matrix"] },
    { image: photo("fa-p-desk"), title: "Set the baseline", text: "Agree what good looks like before we start: turnaround, exception age and the accuracy of completed checks.", detail: ["Turnaround", "Exception age", "Accuracy"] },
    { image: photo("fa-p-charts"), title: "Run it with AI and people", text: "AI captures and matches; accountants review exceptions and prepare items for your approval. You see progress on a shared dashboard.", detail: ["Daily processing", "Exception queue", "Weekly report"] },
    { image: photo("fa-p-tax"), title: "Add the next area", text: "Once the first workflow is steady, extend to receivables, the close, payroll support or FP&A, with the same team and the same controls.", detail: ["AR & collections", "Month-end close", "FP&A"] },
  ],
};

/* ----------------------------------------------------------------------- HR */

export const HR_MOSAIC: Mosaic = {
  eyebrow: "Recruitment, end to end",
  lines: ["From the first résumé", "to the first day."],
  tiles: [
    { ...clip("hr-interview"), size: "tall", tag: "Interviews", title: "Interviews booked, not chased", text: "AI-enabled scheduling, reminders and feedback collection." },
    { ...clip("hr-candidate"), size: "tall", tag: "Screening", title: "Shortlists that fit the role", text: "Résumés parsed and matched on the skills you actually need." },
    { ...clip("hr-handshake"), size: "tall", tag: "Onboarding", title: "A smooth first week", text: "Offer paperwork, document checks and onboarding tasks handled." },
    { image: photo("hr-p-resume"), title: "Candidate rediscovery", text: "Past applicants in your database matched to new openings." },
    { image: photo("hr-p-team"), title: "Recruitment analytics", text: "Time-to-hire, funnel conversion and source quality." },
  ],
};

export const HR_AI: Story = {
  eyebrow: "Where AI fits",
  lines: ["AI does the sorting.", "People make the calls."],
  text: "In each HR function, AI takes a specific, checkable task. Decisions about people stay with your HR team and the qualified providers you already use.",
  points: [
    { title: "Recruitment", text: "Résumé parsing, skills-based matching and candidate follow-ups." },
    { title: "Payroll", text: "Timesheet validation and anomaly detection before payroll runs." },
    { title: "Benefits", text: "Employee questions classified and routed to the right answer or person." },
    { title: "HR reporting", text: "Workforce dashboards that refresh automatically." },
    { title: "Employee records", text: "Document extraction and data validation for complete files." },
  ],
  media: { image: photo("hr-p-resume"), caption: "Résumés parsed and matched against the role’s must-have skills" },
};

export const HR_RAIL: Rail = {
  eyebrow: "HRIS operations",
  lines: ["Your HR systems,", "kept clean and running."],
  side: "We support implementation, administration, data migration and ongoing operations on Workday, ADP, UKG, Paychex and BambooHR.",
  steps: [
    { image: photo("hr-p-talk"), title: "Implementation support", text: "Configuration help, testing and go-live support alongside your implementation partner.", detail: ["Configuration", "Testing", "Go-live"] },
    { image: photo("hr-p-team"), title: "Data migration and cleansing", text: "Employee data mapped, cleaned and validated before it moves, so the new system starts right.", detail: ["Mapping", "Cleansing", "Validation"] },
    { image: photo("hr-p-interview"), title: "Day-to-day administration", text: "Changes, access requests, integrations and user support handled by a dedicated HRIS team.", detail: ["Employee changes", "Integrations", "User support"] },
    { image: photo("hr-p-resume"), title: "People analytics", text: "Headcount, attrition and workforce cost dashboards, plus AI-enabled workforce planning.", detail: ["Attrition trends", "Workforce cost", "Planning"] },
  ],
};

/* ---------------------------------------------------------------------- IPA */

export const IPA_STORY: Story = {
  eyebrow: "What we combine",
  lines: ["Not just software.", "An operation that runs."],
  text: "Rather than selling automation licences, we help US businesses cut operating costs and modernise processes by combining seven things in one service.",
  items: ["Business process automation", "Robotic process automation (RPA)", "AI-powered workflow automation", "Intelligent document processing (IDP)", "Generative AI and AI agents", "Human-in-the-loop operations", "Automation consulting and managed services"],
  media: { ...clip("ipa-scan"), caption: "Scanned documents classified and extracted in seconds" },
};

export const IPA_MOSAIC: Mosaic = {
  eyebrow: "Inside an automation",
  lines: ["Documents in, decisions out,", "people where it matters."],
  tiles: [
    { ...clip("ipa-data"), size: "tall", tag: "Monitoring", title: "Bots watched around the clock", text: "Every run logged; failures and exceptions raised immediately." },
    { ...clip("ipa-code"), size: "wide", tag: "Integration", title: "Connected to your systems", text: "APIs, RPA and AI workflows linking ERP, CRM, email and spreadsheets." },
    { image: photo("ipa-p-dashboard"), title: "Measured from day one", text: "Turnaround, manual effort and exception rates on a dashboard." },
    { image: photo("ipa-p-analyst"), title: "Human review", text: "Low-confidence results checked by a trained reviewer." },
    { image: photo("ipa-p-bots"), size: "wide", title: "AI agents for operations", text: "Assistants for support, HR, finance and internal knowledge." },
  ],
};

export const IPA_RAIL: Rail = {
  eyebrow: "How a pilot runs",
  lines: ["Start with one process.", "Prove it, then scale."],
  side: "Pick a process that creates repeatable work, such as invoice intake, document classification or email routing.",
  steps: [
    { image: photo("ipa-p-laptop"), title: "Map the process", text: "We document the workflow as it runs today and agree which decisions must stay with a person.", detail: ["Workflow map", "Decision points", "Systems involved"] },
    { image: photo("ipa-p-dashboard"), title: "Agree the baseline", text: "Measure turnaround, manual effort and exception rates before anything is automated, so the results are clear.", detail: ["Turnaround", "Manual effort", "Exception rate"] },
    { image: photo("ipa-p-analyst"), title: "Build and run with review", text: "Rules, RPA and AI steps scoped to the workflow, with a review queue for low-confidence or incomplete items.", detail: ["RPA", "IDP", "AI agents", "Review queue"] },
    { image: photo("ipa-p-bots"), title: "Decide what’s next", text: "Use the pilot results to choose what to automate next and what should remain under human review, then keep it running as a managed service.", detail: ["Pilot report", "Roadmap", "Managed service"] },
  ],
};

/* ---------------------------------------------------------------------- CXM */

export const CX_STORY: Story = {
  eyebrow: "Beyond the call centre",
  lines: ["One conversation,", "on every channel."],
  text: "CX outsourcing is moving from conventional call centres to omnichannel engagement with AI-supported service. Our teams work across voice, email, chat and tickets with the full customer history in front of them.",
  points: [
    { title: "Inbound and outbound", text: "Enquiries, order status and complaints, plus follow-ups, surveys, renewals and win-back." },
    { title: "Written support", text: "Live chat, email handling and ticket resolution, with AI-drafted replies reviewed by agents." },
    { title: "Back-office CX", text: "CRM updates, order processing and documentation, so the front line has accurate data." },
  ],
  media: { ...clip("cx-agents"), caption: "Agents on voice, chat and email, sharing one customer view" },
};

export const CX_MOSAIC: Mosaic = {
  eyebrow: "The people on your queue",
  lines: ["Trained teams,", "supported by AI."],
  tiles: [
    { ...clip("cx-team"), size: "hero", tag: "Live floor", title: "Dedicated teams that learn your product", text: "Agents trained on your knowledge base, tone and escalation rules before go-live." },
    { image: photo("cx-p-agent"), size: "tall", title: "Onboarding and activation", text: "Welcome calls and setup help that get new customers started." },
    { ...clip("cx-floor"), tag: "Retention", title: "Retention and win-back", text: "Churn signals followed up before renewal." },
    { image: photo("cx-p-phone"), title: "Appointments and leads", text: "Scheduling, confirmations and lead qualification." },
  ],
};

export const CX_RAIL: Rail = {
  eyebrow: "Life of an interaction",
  lines: ["What happens between", "‘hello’ and ‘resolved’."],
  steps: [
    { image: photo("cx-p-headsets"), title: "It arrives on any channel", text: "A call, chat, email or ticket lands in one queue. Calls are transcribed as they happen.", detail: ["Voice", "Chat", "Email", "Tickets"] },
    { image: photo("cx-p-office"), title: "AI reads intent and mood", text: "Automated categorisation and routing send it to the right team; sentiment flags the customers at risk.", detail: ["Intent", "Sentiment", "Routing"] },
    { image: photo("cx-p-agent"), title: "The agent resolves it", text: "A knowledge assistant suggests answers and next steps. The agent decides, personalises and closes the case.", detail: ["Knowledge assist", "Suggested reply", "Escalation"] },
    { image: photo("cx-p-phone"), title: "Every case teaches the next", text: "Summaries logged to your CRM, automated QA on interactions, and churn and performance analytics for your team.", detail: ["Summaries", "Automated QA", "Churn prediction"] },
  ],
};

/* ----------------------------------------------------------------------- IT */

export const IT_STORY: Story = {
  eyebrow: "Delivery model",
  lines: ["India-based support,", "US-facing service."],
  text: "A hybrid offshore model: technical support teams in India, with US-based client relationship and escalation coverage as your programme grows. We focus on L1 and L2, and bring in qualified specialists or partners for L3.",
  points: [
    { title: "Start with business hours", text: "Coverage across US business hours, then extend to 12–16 hours a day or 24/7 when you need it." },
    { title: "Dedicated or shared", text: "An assigned team for your users, or a cost-effective shared desk built for SMBs." },
    { title: "White-label for MSPs", text: "We answer as your service desk, inside your ConnectWise or ITSM tools." },
  ],
  media: { ...clip("it-agent"), caption: "Analysts resolving tickets inside your ITSM tool" },
};

export const IT_MOSAIC: Mosaic = {
  eyebrow: "Beyond the help desk",
  lines: ["Users, devices,", "and the systems behind them."],
  tiles: [
    { ...clip("it-rack"), size: "hero", tag: "Monitoring", title: "Infrastructure watched, not waited on", text: "Server, network and backup monitoring, with incidents raised before users notice." },
    { image: photo("it-p-headphones"), size: "tall", title: "L1 service desk", text: "Password resets, Microsoft 365, email, VPN and device issues." },
    { ...clip("it-cables"), tag: "Escalation", title: "L2 troubleshooting", text: "Network, application and Active Directory issues." },
    { image: photo("it-p-monitoring"), title: "Security triage", text: "MFA problems, endpoint alerts and access requests." },
  ],
};

export const IT_TOOLS = [
  { name: "ServiceNow", use: "Enterprise IT service management, incidents and workflow automation", fit: "Enterprise" },
  { name: "Jira Service Management", use: "Tickets, service requests, escalation and knowledge", fit: "SMBs and tech companies" },
  { name: "Freshservice", use: "Cloud ITSM and help desk ticketing", fit: "SMB operations" },
  { name: "ConnectWise", use: "MSP service desk and remote monitoring", fit: "MSPs and white-label" },
  { name: "Microsoft Intune", use: "Endpoint management, device compliance and configuration", fit: "Microsoft 365 estates" },
];

export const IT_RAIL: Rail = {
  eyebrow: "Getting started",
  lines: ["Your desk, live in", "four clear steps."],
  side: "We learn your environment before we take the first call, and agree what the team resolves and what it escalates.",
  steps: [
    { image: photo("it-p-desk"), title: "Learn your environment", text: "Users, devices, applications and the known issues that generate most tickets today.", detail: ["Asset and app list", "Top ticket types", "Known issues"] },
    { image: photo("it-p-monitors"), title: "Agree runbooks and escalation", text: "Your knowledge base becomes our runbooks. We agree which incidents we resolve, who owns higher severities and what users hear while they wait.", detail: ["Runbooks", "Severity matrix", "Escalation contacts"] },
    { image: photo("it-p-headphones"), title: "Go live in your tools", text: "Analysts work inside your ITSM with the access you approve, starting with L1 and adding L2 once the desk is steady.", detail: ["Least-privilege access", "L1 first", "L2 next"] },
    { image: photo("it-p-monitoring"), title: "Report and improve", text: "Response and resolution times, ticket age and routing accuracy reviewed together, with repeat issues turned into self-service fixes.", detail: ["SLA reporting", "Ticket age", "Self-service fixes"] },
  ],
};
