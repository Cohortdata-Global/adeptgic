// Copy for the 2027 service pages, from "ADEPT_2027_Services.docx".
// Internal notes in the doc (priorities, phases, partnership checks) are deliberately left out of public copy.

export type Area = {
  id: string;
  name: string;
  short: string;
  sub: string;
  rows: [string, string][]; // traditional → AI-enabled by Adept
  value: string;
  extras: string[];
};
export type Card = { title: string; text: string };
export type Platform = { name: string; use: string };
export type Capability = { title: string; line: string; items: string[] };

/* ------------------------------------------------------- Finance & Accounting */

export const FA = {
  eyebrow: "Finance & Accounting BPO",
  title: "Finance operations, run by people and accelerated by AI",
  text: "From invoice capture to the month-end close, Adept runs your finance back office with trained accountants and AI that extracts, matches, reconciles and flags exceptions. Your team keeps approval authority; we keep the books moving.",
  areas: [
    {
      id: "p2p", name: "Accounts Payable & Procure-to-Pay", short: "AP & P2P", sub: "AI-powered accounts payable",
      rows: [["Invoice processing", "AI invoice capture, OCR and intelligent data extraction"], ["Invoice validation", "AI invoice verification and exception detection"], ["Approval workflows", "Intelligent approval routing and workflow automation"], ["Vendor management", "AI vendor onboarding and master-data validation"], ["Vendor reconciliation", "Automated vendor statement reconciliation"], ["Payment support", "Payment scheduling and cash requirement analysis"], ["Duplicate checks", "AI duplicate invoice and anomaly detection"], ["Fraud checks", "Vendor bank-change risk alerts and suspicious transaction identification"]],
      value: "Reduce manual invoice processing, strengthen financial controls, accelerate approvals, and improve vendor payment visibility.",
      extras: ["Three-way PO and invoice matching", "Contract-to-invoice validation", "Intelligent payment prioritisation", "Early-payment discount identification", "AP performance dashboards", "Unapproved invoice and payment exception monitoring"],
    },
    {
      id: "o2c", name: "Accounts Receivable & Order-to-Cash", short: "AR & O2C", sub: "Intelligent receivables and cash collection",
      rows: [["Customer invoicing", "Automated invoice generation and validation"], ["Payment tracking", "AI-powered payment matching and cash application"], ["Payment follow-up", "Intelligent customer reminders"], ["Outstanding balances", "Predictive receivables monitoring"], ["Account reconciliation", "Automated customer account reconciliation"], ["Collections support", "AI-assisted collections prioritisation"], ["Aging reports", "Predictive AR aging and collection dashboards"]],
      value: "Accelerate cash collections, reduce outstanding receivables, improve cash flow, and minimise revenue leakage.",
      extras: ["AI cash application and remittance matching", "Short-payment and deduction identification", "Customer payment behaviour analysis", "Predictive late-payment alerts", "Dispute classification and resolution workflows", "DSO monitoring", "Cash collection forecasting"],
    },
    {
      id: "r2r", name: "General Accounting & Record-to-Report", short: "R2R", sub: "Intelligent bookkeeping and accounting operations",
      rows: [["Transaction recording", "AI-assisted transaction classification"], ["General ledger", "Intelligent GL coding and posting support"], ["Bank reconciliation", "Automated bank transaction matching"], ["Credit card reconciliation", "AI-based expense and transaction matching"], ["Journal entries", "Suggested journal entries with validation"], ["Trial balance", "Automated trial balance review"], ["Financial statements", "AI-assisted financial statement preparation"]],
      value: "Maintain accurate books, reduce manual accounting work, improve reconciliation speed, and keep financial records continuously updated.",
      extras: ["Automated bank feeds and reconciliation", "AI transaction categorisation", "Unusual transaction identification", "Recurring journal entry automation", "Intercompany reconciliation", "Fixed asset accounting support", "Accounting anomaly detection", "Continuous bookkeeping and close readiness"],
    },
    {
      id: "payroll", name: "Payroll & Workforce Finance", short: "Payroll", sub: "Intelligent payroll processing",
      rows: [["Payroll data", "Automated payroll data validation"], ["Timesheets", "Intelligent time and attendance processing"], ["Payroll reconciliation", "Automated payroll reconciliation"], ["Employee deductions", "Benefits and deduction validation"], ["Payroll reporting", "Automated payroll analytics"], ["Compliance support", "Payroll exception and compliance monitoring"]],
      value: "Improve payroll accuracy, reduce processing delays, identify payroll anomalies, and give better labour-cost visibility.",
      extras: ["Timesheet exception detection", "Overtime and labour-cost analysis", "Payroll variance identification", "AI assistants for employee payroll queries", "Multi-location payroll reporting", "Payroll cost forecasting", "Payroll audit trail management"],
    },
    {
      id: "close", name: "Financial Close, Reporting & Controllership", short: "Close", sub: "Continuous close management",
      rows: [["Monthly closing", "AI-assisted financial close management"], ["P&L statements", "Automated P&L reporting and analysis"], ["Balance sheets", "Balance sheet reconciliation and validation"], ["Cash flow", "Predictive cash flow reporting"], ["Variance analysis", "AI-powered budget-versus-actual analysis"], ["Management reports", "Automated management dashboards"]],
      value: "Shorten month-end closing cycles, improve financial accuracy, and give management timely visibility into performance.",
      extras: ["Continuous close monitoring", "Automated account reconciliation", "Close checklist and task tracking", "Financial statement anomaly detection", "Profitability and margin analysis", "Consolidated management reporting", "AI-generated financial commentary", "CFO reporting packages"],
    },
    {
      id: "credit", name: "Credit Risk & Receivables Recovery", short: "Credit & recovery", sub: "Collections and working capital",
      rows: [["Delinquent follow-up", "Predictive collections prioritisation"], ["Credit control", "AI-assisted customer credit risk analysis"], ["Collections correspondence", "Personalised, AI-assisted communications"], ["Dispute management", "Intelligent dispute classification"], ["Aging reports", "Predictive aging and recovery analytics"]],
      value: "Improve recovery rates, reduce overdue balances, strengthen credit controls, and optimise working capital.",
      extras: ["Customer payment risk scoring", "Credit exposure monitoring", "Collection probability forecasting", "Automated collection work queues", "Dispute root-cause analysis", "Working capital dashboards"],
    },
    {
      id: "fpa", name: "Financial Planning & Analysis", short: "FP&A", sub: "Financial intelligence and decision support",
      rows: [["Budget preparation", "AI-assisted budget development"], ["Financial forecasting", "Predictive financial forecasting"], ["Revenue analysis", "Revenue trend and growth analysis"], ["Expense analysis", "Cost optimisation and expense intelligence"], ["Cash flow forecasting", "Predictive cash flow modelling"], ["Performance dashboards", "Interactive financial intelligence dashboards"], ["Decision support", "AI-assisted management decision intelligence"]],
      value: "Turn accounting data into financial intelligence that helps business owners make better decisions.",
      extras: ["Rolling 12-month forecasts", "Best, base and worst-case scenarios", "Customer and product profitability", "Department cost and margin analysis", "Revenue leakage identification", "Break-even analysis", "Workforce cost modelling", "Management KPI dashboards"],
    },
    {
      id: "tax", name: "Tax Preparation & Compliance Operations", short: "Tax ops", sub: "Support for CPA firms and tax teams",
      rows: [["Tax bookkeeping", "AI-assisted tax-ready bookkeeping"], ["Document preparation", "Intelligent tax document extraction"], ["1099 processing", "Automated 1099 data validation"], ["Sales tax reconciliation", "AI-assisted sales tax reconciliation"], ["Tax workpapers", "Automated workpaper preparation"], ["Audit documentation", "Intelligent document organisation"]],
      value: "Help CPA firms process more engagements, reduce administrative workload, improve document readiness, and add seasonal capacity.",
      extras: ["Tax document collection and classification", "W-2 and 1099 extraction", "Client tax organiser management", "Tax data reconciliation", "Missing-document identification", "Return data validation", "CPA review workflow support", "Deadline tracking and client follow-ups"],
    },
    {
      id: "audit", name: "Audit, Risk & Financial Compliance", short: "Audit & risk", sub: "Financial controls and audit analytics",
      rows: [["Audit workpapers", "AI-assisted audit documentation"], ["Account reconciliation", "Automated reconciliation testing"], ["Internal controls", "Intelligent control monitoring"], ["Transaction testing", "AI-assisted transaction sampling and testing"], ["Data validation", "Automated financial data quality checks"]],
      value: "Improve audit readiness, strengthen financial controls, identify anomalies earlier, and reduce manual compliance documentation.",
      extras: ["Continuous transaction monitoring", "Unusual payment detection", "Vendor fraud risk indicators", "Segregation-of-duties exceptions", "Audit evidence collection", "Policy compliance monitoring", "Exception reporting and escalation"],
    },
    {
      id: "spend", name: "Expense, Travel & Corporate Spend", short: "Expense & spend", sub: "Expense automation and spend analytics",
      rows: [["Expense processing", "AI receipt capture and classification"], ["Receipt verification", "Automated receipt and policy validation"], ["Reimbursements", "Intelligent reimbursement workflows"], ["Corporate cards", "Automated card transaction reconciliation"], ["Travel expenses", "Travel spend analysis and reporting"]],
      value: "Reduce expense administration, control unnecessary spending, improve policy compliance, and see corporate spend in real time.",
      extras: ["Receipt-to-transaction matching", "Duplicate expense detection", "Policy violation identification", "Suspicious expense patterns", "Department spending analysis", "Reimbursement tracking", "Spend forecasting", "Real-time expense dashboards"],
    },
  ] as Area[],
  aiNative: [
    { title: "AI CFO Intelligence", text: "Monthly financial insights, profitability analysis, cash flow forecasting, KPI reporting and management decision support." },
    { title: "Finance AI Agent Operations", text: "AI assistants for invoice queries, vendor follow-ups, reconciliation exceptions, payment status and finance workflow coordination." },
    { title: "Cash Flow & Working Capital Intelligence", text: "Predict cash shortages, overdue receivables, payment requirements and working capital gaps." },
    { title: "Fraud & Anomaly Detection", text: "Identify suspicious transactions, duplicate payments, unusual vendor activity and expense anomalies." },
    { title: "Virtual Finance Teams for CPA Firms", text: "Dedicated offshore accounting teams, supported by AI, for bookkeeping, tax workpapers, reconciliations, document processing and close support." },
    { title: "Finance Analytics & BI", text: "Accounting data in Power BI and other analytics platforms for executive reporting, profitability and performance monitoring." },
  ] as Card[],
  platforms: [
    { name: "QuickBooks Online", use: "SMB bookkeeping, invoicing, AP, AR and reconciliation" },
    { name: "Xero", use: "Cloud accounting, bank reconciliation and reporting" },
    { name: "Sage", use: "Accounting, payroll and financial management" },
    { name: "Oracle NetSuite", use: "ERP, financial management and multi-entity accounting" },
    { name: "Microsoft Dynamics 365", use: "Enterprise financial operations and ERP" },
    { name: "BILL", use: "Payables, receivables and payment workflows" },
  ] as Platform[],
};

/* ----------------------------------------------------------- HR Global Services */

export const HR = {
  eyebrow: "HR Global Services",
  title: "Recruitment, HR operations and payroll support, with AI built in",
  text: "Adept supports your people teams across talent acquisition, HR administration, payroll and benefits support, and HR technology. AI handles the sourcing, screening and routing; trained HR specialists handle the people.",
  areas: [
    {
      id: "rpo", name: "Recruitment Process Outsourcing", short: "RPO", sub: "AI-powered recruitment",
      rows: [["Technical recruitment", "AI-assisted technical talent sourcing and matching"], ["Non-technical recruitment", "AI-powered candidate discovery and screening"], ["Candidate sourcing", "Multi-channel talent sourcing and talent mapping"], ["Resume screening", "AI-assisted resume parsing and qualification matching"], ["Recruitment coordination", "Automated recruitment workflow management"], ["Interview scheduling", "AI-enabled interview scheduling and reminders"], ["Candidate communication", "Automated candidate engagement and follow-ups"], ["Recruitment reporting", "Time-to-hire, conversion and recruitment analytics"]],
      value: "Fill roles faster with better-matched candidates, while recruiters spend their time on conversations rather than coordination.",
      extras: ["Recruitment campaign management", "Candidate rediscovery from your database", "Skills-based candidate matching", "Recruitment CRM administration", "Interview feedback consolidation", "Recruitment funnel optimisation"],
    },
    {
      id: "hrops", name: "HR Operations & Administration", short: "HR operations", sub: "Employee lifecycle and HR helpdesk",
      rows: [["Employee lifecycle administration", "Automated employee lifecycle workflows"], ["Onboarding and offboarding", "Digital onboarding and offboarding management"], ["Employee records", "Intelligent employee document processing"], ["HR helpdesk", "AI-powered HR virtual assistant"], ["Employee queries", "Automated HR ticket classification and routing"], ["HR documentation", "AI-assisted HR policy and document management"], ["Leave administration", "Automated leave request and tracking support"], ["HR compliance administration", "Document tracking and compliance workflow support"]],
      value: "Give employees quick, consistent answers and keep HR records complete, without growing the HR team.",
      extras: ["Employee self-service support", "HR shared services", "Employee document verification", "HR knowledge-base management", "HR workflow automation", "Engagement survey administration"],
    },
    {
      id: "payben", name: "Payroll & Benefits Support", short: "Payroll & benefits", sub: "Payroll inputs, variance checks and benefits admin",
      rows: [["Timesheet processing", "Automated time and attendance validation"], ["Payroll preparation", "AI-assisted payroll input preparation"], ["Payroll reconciliation", "Automated payroll variance detection"], ["Benefits administration", "Benefits enrolment and administration support"], ["Payroll queries", "AI-powered payroll helpdesk"], ["Payroll reporting", "Payroll analytics and exception reporting"], ["Expense administration", "Automated expense document processing"]],
      value: "Catch payroll errors before they reach employees and answer pay and benefits questions without delay.",
      extras: ["Payroll data validation", "Payroll exception management", "Compensation data administration", "Benefits eligibility verification support", "Multi-location workforce administration"],
    },
    {
      id: "hris", name: "HRIS & People Analytics", short: "HRIS & analytics", sub: "HR technology administration and insight",
      rows: [["Workday administration", "Workday configuration and administration support"], ["ADP administration", "ADP workforce platform administration"], ["HR data management", "Intelligent HR data management"], ["Workforce dashboards", "Automated workforce intelligence dashboards"], ["HR reporting", "AI-assisted HR reporting and insights"], ["Employee data management", "HR data quality and validation"], ["Workforce planning", "Predictive workforce analytics"], ["HRIS support", "HRIS application support and managed services"]],
      value: "Keep HR systems clean and turn workforce data into decisions about hiring, attrition and cost.",
      extras: ["Workday and ADP application support", "HRIS data migration and cleansing", "HRIS integration support", "Attrition trend analysis", "Headcount and workforce cost analytics", "HR dashboard development", "AI-enabled workforce planning"],
    },
  ] as Area[],
  extra: [
    { title: "AI Talent Intelligence", text: "Skills mapping, talent pool analytics and candidate rediscovery." },
    { title: "AI Recruitment Marketing", text: "Job advertising optimisation and candidate engagement campaigns." },
    { title: "HR Shared Services", text: "Centralised HR administration and employee support." },
    { title: "HR Compliance Operations", text: "Employee documentation, policy tracking and compliance workflow support." },
    { title: "Learning & Development Operations", text: "Training coordination, LMS administration and skills tracking." },
  ] as Card[],
  note: "Adept provides operational support. Employment-law decisions, payroll tax filings and regulated benefits determinations stay with your qualified professionals and providers.",
  platforms: [
    { name: "Workday", use: "Configuration, administration and reporting" },
    { name: "ADP", use: "Workforce platform administration" },
    { name: "UKG", use: "Time, payroll and HR administration" },
    { name: "Paychex", use: "Payroll and HR operations support" },
    { name: "BambooHR", use: "HRIS administration and data quality" },
  ] as Platform[],
};

/* ------------------------------------------------ Intelligent Process Automation */

export const IPA = {
  eyebrow: "Intelligent Process Automation",
  title: "Automate the repetitive work, keep people on the exceptions",
  text: "Adept combines robotic process automation, intelligent document processing, AI workflows and AI agents with human-in-the-loop operations. We design the automation, run it, and handle what the bots shouldn’t decide.",
  capabilities: [
    { title: "Robotic Process Automation", line: "Automate repetitive, rule-based business tasks.", items: ["Data entry and data transfer", "Invoice processing", "Account reconciliation", "CRM and ERP updates", "Report generation"] },
    { title: "Intelligent Document Processing", line: "Extract, validate, classify and process business documents.", items: ["Invoices and purchase orders", "Medical records", "Insurance documents", "Contracts and applications", "Forms and financial statements"] },
    { title: "AI-Powered Workflow Automation", line: "Automate processes with unstructured information and decisions.", items: ["Email classification and responses", "Customer service workflows", "Data validation", "Exception identification", "Intelligent task routing"] },
    { title: "Generative AI & AI Agents", line: "AI assistants and agents for business operations.", items: ["Customer support agents", "HR recruitment assistants", "Finance and accounting assistants", "Knowledge management assistants", "Internal process agents"] },
    { title: "Business Process Management", line: "Digitise and optimise end-to-end workflows.", items: ["Approval management", "Employee onboarding", "Procurement workflows", "Order processing", "Performance monitoring"] },
    { title: "Automation Managed Services", line: "Ongoing automation support and human oversight.", items: ["Bot monitoring", "Exception handling", "AI output validation", "Workflow optimisation", "Automation maintenance"] },
  ] as Capability[],
  packs: [
    { title: "Healthcare", line: "Front office to revenue cycle", items: ["Patient demographics and registration", "Insurance eligibility verification", "Medical document extraction", "Claims submission workflow", "Denial identification and classification", "AR prioritisation and follow-up", "Payment posting support"] },
    { title: "Finance & Accounting", line: "From invoice to month-end", items: ["Invoice capture and entry", "Vendor statement reconciliation", "Accounts payable processing", "Accounts receivable reminders", "Expense report processing", "Bank reconciliation support", "Month-end reporting preparation"] },
    { title: "HR & Recruitment", line: "From résumé to first day", items: ["Resume parsing and candidate matching", "Job description generation", "Candidate communication workflows", "Interview scheduling", "Background-check coordination", "Employee onboarding", "HR documentation and reporting"] },
  ] as Capability[],
  stack: [
    { name: "Microsoft Power Automate", use: "Workflow automation and RPA" },
    { name: "UiPath", use: "Enterprise RPA and orchestration" },
    { name: "n8n", use: "API and AI workflow integration" },
    { name: "OpenAI APIs", use: "AI assistants, extraction and reasoning" },
    { name: "Microsoft Azure", use: "Cloud infrastructure and integration" },
    { name: "Python", use: "Custom automation and data processing" },
    { name: "Power BI", use: "Operational dashboards and analytics" },
  ] as Platform[],
};

/* ----------------------------------------------- Customer Experience Management */

export const CXM = {
  eyebrow: "AI-enabled Customer Experience",
  title: "Customer experience, from the first ticket to the renewal call",
  text: "Adept runs omnichannel customer support and customer experience programmes, with AI that classifies, summarises, assists agents and checks quality on every interaction.",
  pillars: [
    { title: "Customer Support Services", text: "Inbound calls, outbound support, email, chat, ticket management and customer assistance." },
    { title: "Customer Experience Management", text: "Retention, complaint resolution, customer satisfaction, feedback management and loyalty programmes." },
    { title: "AI-Enabled CX Operations", text: "Chatbots, voice bots, automated ticket classification, knowledge management and agent assistance." },
  ] as Card[],
  lines: [
    { name: "Inbound Customer Support", use: "Product enquiries, order status, complaints, customer assistance" },
    { name: "Outbound Customer Engagement", use: "Follow-ups, surveys, renewals, retention, win-back" },
    { name: "Email & Chat Support", use: "Live chat, email handling, ticket resolution" },
    { name: "Technical Support", use: "SaaS support, troubleshooting, password and account assistance" },
    { name: "Back-office CX", use: "Data updates, CRM management, order processing, documentation" },
    { name: "AI & Automation CX", use: "Chatbots, voice bots, AI agent assistance, automated QA" },
  ] as Platform[],
  extra: ["Customer onboarding and activation", "Appointment scheduling and confirmation", "Retention and churn prevention", "Lead qualification and appointment setting", "Satisfaction surveys and sentiment analysis", "Knowledge base creation and maintenance", "Quality monitoring and interaction analytics"],
  industries: [
    { name: "E-commerce", use: "Order support, returns, chat" },
    { name: "SaaS", use: "Technical support, onboarding" },
    { name: "Healthcare", use: "Patient calls, scheduling, enquiries" },
    { name: "Real estate", use: "Lead qualification, follow-ups" },
    { name: "Professional services", use: "Email, phone and appointment support" },
    { name: "Financial services", use: "Customer support, account enquiries" },
  ] as Platform[],
  ai: ["Call transcription and summarisation", "Automated ticket categorisation and routing", "AI knowledge assistants for agents", "Sentiment and customer-intent analysis", "Automated quality assurance", "Predictive churn identification", "Voice bots and conversational AI", "Agent productivity and performance analytics"],
};

/* --------------------------------------------- IT Help Desk & Technical Support */

export const ITHD = {
  eyebrow: "IT Help Desk & Technical Support",
  title: "Responsive IT support, delivered by people and AI together",
  text: "Reliable, cost-effective IT support for US businesses through a hybrid human-plus-AI model: India-based support teams, AI that resolves and routes the routine, and clear escalation for everything else.",
  segments: [
    { name: "US small and mid-sized businesses", use: "Outsourced IT help desk" },
    { name: "Mid-sized companies", use: "L1 and L2 technical support" },
    { name: "Healthcare organisations", use: "EHR, application and user support" },
    { name: "IT and MSP companies", use: "White-label help desk services" },
    { name: "SaaS companies", use: "Product and application support" },
    { name: "Enterprises", use: "Dedicated support teams and overflow" },
  ] as Platform[],
  services: [
    { title: "L1 First-Level Help Desk", line: "The everyday requests, resolved fast.", items: ["Password resets and account unlocks", "Windows and Microsoft 365 support", "Email and VPN troubleshooting", "Desktop and laptop troubleshooting", "Ticket logging and resolution"] },
    { title: "L2 Advanced Technical Support", line: "Deeper troubleshooting and administration.", items: ["Network connectivity troubleshooting", "Application and software support", "Active Directory and Entra ID administration", "Endpoint and device troubleshooting", "Escalation management"] },
    { title: "IT Infrastructure Monitoring", line: "Eyes on systems before users notice.", items: ["Server and network monitoring", "Backup monitoring", "System availability checks", "Incident identification and escalation", "Basic infrastructure administration"] },
    { title: "Application & SaaS Support", line: "The tools your people use every day.", items: ["Microsoft 365 and Google Workspace", "CRM and ERP application support", "SaaS user assistance", "Application access and configuration", "User onboarding and offboarding"] },
    { title: "IT Security & Access Support", line: "Access done right, alerts triaged.", items: ["MFA and access troubleshooting", "Endpoint security alert triage", "User access administration", "Security incident escalation", "Basic security compliance support"] },
    { title: "AI-Powered IT Support", line: "Automation that clears the queue.", items: ["AI chatbots and virtual agents", "Automated ticket classification", "Knowledge-base recommendations", "Automated password reset workflows", "Predictive incident identification"] },
  ] as Capability[],
  tiers: [
    { name: "L0", use: "AI chatbot and self-service", who: "Automation" },
    { name: "L1", use: "Basic troubleshooting and tickets", who: "Service desk analysts" },
    { name: "L2", use: "Technical troubleshooting", who: "Senior analysts" },
    { name: "L3", use: "Infrastructure and application engineering", who: "Specialist engineers and partners" },
  ],
  coverage: [
    { name: "Business hours", use: "Coverage across US business hours" },
    { name: "Extended hours", use: "12 to 16 hours a day" },
    { name: "Round the clock", use: "24/7 shifts as your programme grows" },
    { name: "Dedicated team", use: "An assigned team for your users" },
    { name: "Shared desk", use: "A multi-client desk, cost-effective for SMBs" },
  ] as Platform[],
  tools: [
    { name: "ServiceNow", use: "Enterprise ITSM and incident management" },
    { name: "Jira Service Management", use: "Requests, escalation and knowledge" },
    { name: "Freshservice", use: "Cloud ITSM and help desk ticketing" },
    { name: "ConnectWise", use: "MSP service desk and RMM" },
    { name: "Microsoft Intune", use: "Endpoint management and compliance" },
  ] as Platform[],
};
