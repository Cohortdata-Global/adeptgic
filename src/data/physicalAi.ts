// Physical AI & Humanoid Robotics page. Copy follows "Physical_AI_Website_content_1.docx".
// Short one-line explanations under the lifecycle steps are summarised from the doc's service capabilities.

const S = "/media/services";
const c = (n: string) => ({ video: `${S}/${n}.mp4`, image: `${S}/${n}.jpg` });
const m = (p: string) => ({ video: `/media/${p}.mp4`, image: `/media/${p}.jpg` });

export const PAI = {
  eyebrow: "Physical AI & Humanoid Robotics",
  title: "Scaling data operations for humanoid robotics and Physical AI",
  text: "Adept GIC helps robotics and Physical AI companies build, validate, and scale the data infrastructure required to develop, train, evaluate, and deploy intelligent robotic systems.",
  sub: "From robot learning datasets and multimodal sensor annotation to teleoperation review, human feedback workflows, and robotics benchmarking, we provide the operational backbone that enables engineering teams to focus on innovation and deployment.",
};

/* ---------------------------------------------------------------- hero demo */

export type Episode = {
  id: string;
  label: string;
  kind: string;
  media: { video: string; image: string };
  /** Action segments in seconds, covering the clip. */
  segments: { label: string; from: number; to: number }[];
  checks: string[];
};

export const EPISODES: Episode[] = [
  {
    id: "teleop",
    label: "Robot teleoperation",
    kind: "Manipulation · gripper",
    media: c("pa-chess"),
    segments: [
      { label: "Approach", from: 0, to: 2 },
      { label: "Align", from: 2, to: 4 },
      { label: "Grasp", from: 4, to: 6 },
      { label: "Lift", from: 6, to: 8 },
    ],
    checks: ["Task segmented", "Actions classified", "Grasp quality reviewed", "Model-ready export"],
  },
  {
    id: "demo",
    label: "Human demonstration",
    kind: "Egocentric · hands + trajectory",
    media: m("ai-data/ego-fold"),
    segments: [
      { label: "Pick up", from: 0, to: 5 },
      { label: "Lay flat", from: 5, to: 10 },
      { label: "Fold", from: 10, to: 16 },
      { label: "Place", from: 16, to: 22 },
    ],
    checks: ["Demonstration reviewed", "Hand poses labelled", "Sequence segmented", "Operator consistency checked"],
  },
  {
    id: "multicam",
    label: "Multi-camera rig",
    kind: "Synchronised views · kitchen",
    media: m("ai-data/ego-kitchen"),
    segments: [
      { label: "Reach", from: 0, to: 2.3 },
      { label: "Grasp", from: 2.3, to: 4.6 },
      { label: "Place", from: 4.6, to: 6.9 },
    ],
    checks: ["Camera sync reviewed", "Objects tracked", "Activity labelled", "Quality audited"],
  },
];

/* ---------------------------------------------------------------- lifecycle */

export const LIFECYCLE = [
  { title: "Human demonstration collection and processing", line: "Capture and clean the demonstrations robots learn from." },
  { title: "Robot learning dataset preparation", line: "Structure episodes, actions and metadata for training." },
  { title: "Teleoperation review and segmentation", line: "Split teleop runs into tasks and labelled actions." },
  { title: "Multimodal sensor annotation", line: "Camera, depth and LiDAR labelled consistently." },
  { title: "Human-in-the-loop evaluation", line: "Reviewers judge task success and failure modes." },
  { title: "Safety and behavior validation", line: "Unsafe or inconsistent behaviour flagged early." },
  { title: "Robotics benchmarking", line: "Repeatable scoring across development cycles." },
  { title: "Dataset governance and quality assurance", line: "Audits, versioning and documented standards." },
  { title: "Managed data operations", line: "Dedicated teams that run it all, every batch." },
];

/* ---------------------------------------------------------------- services */

export type PaiService = { id: string; name: string; short: string; text: string; caps: string[]; media: { video: string; image: string } };

export const PAI_SERVICES: PaiService[] = [
  {
    id: "annotation",
    name: "Robotics Data Annotation",
    short: "Perception datasets",
    text: "Build high-quality training datasets for robotic perception, computer vision, and autonomous systems.",
    caps: ["Object detection and tracking", "Semantic segmentation", "Human and pose annotation", "Hand and gesture recognition", "Activity and interaction labeling", "Video and image annotation", "3D bounding boxes and cuboids", "Robotics scene understanding", "Human-worker identification", "Environment-aware labeling"],
    media: m("ai/seg-crossing"),
  },
  {
    id: "sensor",
    name: "Multimodal Sensor Data Processing",
    short: "Camera, depth, LiDAR",
    text: "Support next-generation robotic perception systems through synchronized annotation and validation across sensor modalities.",
    caps: ["Camera data annotation", "Depth sensing data labeling", "LiDAR point cloud annotation", "Sensor fusion validation", "Environmental mapping datasets", "Autonomous navigation datasets", "Multi-camera synchronization review", "Robotic perception validation"],
    media: m("ai/lidar-split"),
  },
  {
    id: "learning",
    name: "Robot Learning Data Operations",
    short: "Imitation & embodied AI",
    text: "Support imitation learning, embodied AI, reinforcement learning, and robot foundation model development through structured data operations.",
    caps: ["Human demonstration processing", "Robot action labeling", "Manipulation task annotation", "Behavioral sequence segmentation", "Task completion scoring", "Dataset quality reviews", "Model training dataset preparation", "Human activity classification", "Robot learning workflow support"],
    media: c("pa-chess"),
  },
  {
    id: "teleop",
    name: "Teleoperation Review & Data Preparation",
    short: "Demos to datasets",
    text: "Transform robot demonstrations into structured datasets ready for machine learning and imitation learning workflows.",
    caps: ["Task segmentation", "Action classification", "Demonstration review", "Robot behavior categorization", "Data quality validation", "Model-ready dataset preparation", "Human demonstration analysis", "Operator consistency review"],
    media: m("ai-data/ego-fold"),
  },
  {
    id: "hitl",
    name: "Human-in-the-Loop Evaluation",
    short: "Structured feedback",
    text: "Improve Physical AI systems through structured human feedback and validation workflows.",
    caps: ["Task success evaluation", "Failure mode analysis", "Safety review workflows", "Preference ranking", "Model output validation", "Robotics performance assessment", "Human feedback collection", "Behavioral quality reviews"],
    media: c("pa-humanoid"),
  },
  {
    id: "bench",
    name: "Robotics Evaluation & Benchmarking",
    short: "Repeatable scoring",
    text: "Evaluate robot performance consistently across development cycles using repeatable assessment frameworks.",
    caps: ["Task success scoring", "Failure categorization", "Human preference ranking", "Safety compliance reviews", "Human-robot interaction scoring", "Benchmark dataset creation", "Model comparison workflows", "Performance trend reporting"],
    media: c("pa-glass"),
  },
  {
    id: "industrial",
    name: "Manufacturing & Warehouse Robotics Support",
    short: "Industrial deployment",
    text: "Enable robotic deployment across industrial and logistics environments through scalable data operations.",
    caps: ["Picking and packing workflows", "Assembly task datasets", "Inspection workflows", "Human-worker tracking", "Warehouse activity datasets", "Manufacturing process annotation", "Safety validation programs", "Robotics deployment support"],
    media: c("pa-factory"),
  },
  {
    id: "managed",
    name: "Managed Data Operations",
    short: "Dedicated teams",
    text: "Scale data production with dedicated operational teams built around quality, governance, and consistency.",
    caps: ["Annotation workforce management", "Quality assurance programs", "Dataset governance", "Productivity monitoring", "Process documentation", "Program management support", "Workflow optimization", "Delivery reporting and analytics"],
    media: m("gcc/floor"),
  },
];

/* ---------------------------------------------------------------- reviewer console (example) */

export const REVIEW = {
  outcomes: ["Success", "Partial", "Failure"] as const,
  failures: ["Grasp slip", "Wrong object", "Collision risk", "Timeout", "Unsafe motion"],
  safety: ["No safety concern", "Near-miss", "Safety violation"] as const,
};

/* ---------------------------------------------------------------- why, trust */

export const WHY = [
  { title: "Specialized Physical AI Expertise", text: "Our teams support complex robotics, embodied AI, and data-intensive machine learning programs requiring consistent quality, scale, and governance." },
  { title: "Flexible Workforce Scaling", text: "Rapidly expand annotation, validation, and evaluation operations without increasing internal headcount." },
  { title: "Quality-First Delivery", text: "Multi-level review workflows, audit mechanisms, and continuous quality monitoring ensure reliable outputs." },
  { title: "Global Delivery Model", text: "24x7 operational support enabling continuous project execution and faster turnaround cycles." },
  { title: "Enterprise-Ready Processes", text: "Built around security, confidentiality, operational transparency, and measurable outcomes." },
];

export const TRUST = {
  title: "Trusted for sensitive AI programs",
  text: "Adept GIC operates under strict confidentiality and security practices designed to support enterprise AI, robotics, and emerging technology programs.",
  approach: ["NDA-compliant workflows", "Controlled access operations", "Secure delivery processes", "Dedicated project teams", "Quality governance frameworks", "Transparent reporting and auditability"],
};

/* ---------------------------------------------------------------- engagements */

export const NDA_NOTE = "Due to NDA and confidentiality obligations, client names, technologies, and project details have been anonymized. The examples below reflect representative engagements and outcomes delivered by Adept GIC.";

export const CASES = [
  {
    title: "Accelerating Robotics Vision Data Production",
    challenge: "A robotics company developing autonomous warehouse solutions faced bottlenecks in dataset preparation and quality consistency, slowing computer vision model development.",
    solutionLead: "Adept GIC established a dedicated annotation team responsible for:",
    solution: ["Object detection and classification", "Human-worker identification", "Occlusion handling", "Annotation quality auditing", "Dataset validation"],
    outcome: ["Reduced annotation turnaround times", "Improved label consistency across datasets", "Increased engineering focus on model development", "Enabled continuous dataset expansion for new deployment environments"],
    caps: ["Robotics Vision", "Dataset Operations", "Computer Vision Annotation", "Quality Assurance"],
    uses: ["Warehouse Robotics", "Manufacturing Robotics", "Autonomous Mobile Robots", "Humanoid Robotics"],
    media: c("pa-warehouse"),
  },
  {
    title: "Human-in-the-Loop Evaluation for Physical AI Systems",
    challenge: "A Physical AI organization required scalable evaluation of robot task execution to identify performance gaps and behavioral inconsistencies.",
    solutionLead: "Adept GIC deployed structured review workflows covering:",
    solution: ["Task completion assessment", "Failure classification", "Safety evaluation", "Human-robot interaction review", "Feedback reporting"],
    outcome: ["Faster identification of recurring issues", "Standardized evaluation procedures", "Improved traceability across development cycles", "Reduced engineering review effort"],
    caps: ["Human Feedback Systems", "Physical AI Evaluation", "Robotics Benchmarking"],
    uses: ["Physical AI Systems", "Embodied AI", "Humanoid Robotics"],
    media: c("pa-humanoid"),
  },
  {
    title: "Multimodal Annotation Program for Autonomous Robotics",
    challenge: "A robotics developer required consistent annotation across multiple sensor streams to support perception model training.",
    solutionLead: "Dedicated annotation specialists performed:",
    solution: ["Camera data labeling", "Object tracking", "3D annotation", "Sensor consistency verification", "Quality audits"],
    outcome: ["Improved dataset consistency", "Reduced rework and correction cycles", "Faster training dataset availability", "Enhanced scalability of data operations"],
    caps: ["Sensor Fusion Datasets", "3D Annotation", "Robotics Perception"],
    uses: ["Autonomous Navigation", "Physical AI", "Robotics Perception Systems"],
    media: m("ai/lidar-split"),
  },
  {
    title: "Robotics Data Operations Center",
    challenge: "A growing robotics software company needed operational support to scale data production while maintaining quality.",
    solutionLead: "Adept GIC established a managed delivery function responsible for:",
    solution: ["Data workflow management", "Workforce coordination", "Quality control", "Reporting and governance", "Documentation management"],
    outcome: ["Predictable delivery cycles", "Improved operational visibility", "Enhanced scalability", "Reduced burden on engineering teams"],
    caps: ["Managed AI Operations", "Robotics Program Support", "Data Governance"],
    uses: ["Robotics Startups", "Enterprise Robotics Programs", "Physical AI Teams"],
    media: m("gcc/floor"),
  },
];

/* ---------------------------------------------------------------- industries, partner */

export const PAI_INDUSTRIES = ["Humanoid Robotics", "Physical AI", "Embodied AI", "Industrial Automation", "Autonomous Systems", "Manufacturing AI", "Warehouse Robotics", "Healthcare Robotics", "Logistics Automation", "Computer Vision Platforms", "AI Research Organizations", "Robotics Foundation Models"];

export const INDUSTRY_TILES = [
  { ...c("pa-humanoid-tall"), size: "tall" as const, tag: "Humanoid", title: "Humanoid robotics", text: "Demonstrations, evaluation and safety review for general-purpose robots." },
  { ...c("pa-factory"), size: "wide" as const, tag: "Manufacturing", title: "Manufacturing AI", text: "Assembly, inspection and process annotation on the factory floor." },
  { ...c("pa-hand"), size: "tall" as const, tag: "Healthcare", title: "Healthcare robotics", text: "Hand, gesture and interaction data." },
  { ...c("pa-warehouse"), tag: "Warehouse", title: "Warehouse robotics", text: "Picking, packing and human-worker tracking." },
  { ...c("pa-rover"), tag: "Logistics", title: "Logistics automation", text: "Autonomous navigation datasets." },
  { ...c("pa-arm"), size: "wide" as const, tag: "Industrial", title: "Industrial automation", text: "Robot cells, safety validation and deployment support." },
  { ...c("pa-barista"), tag: "Embodied AI", title: "Embodied AI", text: "Manipulation in everyday settings." },
  { ...c("pa-chess"), tag: "Research", title: "Robotics foundation models", text: "Datasets and benchmarks for research teams." },
];

export const PARTNER = {
  title: "Partner with Adept GIC",
  text: "Whether you are developing humanoid robots, embodied AI systems, autonomous platforms, robot foundation models, or industrial automation solutions, Adept GIC provides the operational scale and specialized support needed to accelerate development and deployment.",
  ask: "Let's discuss how we can support your robotics and Physical AI initiatives.",
  options: [
    { title: "Discovery Workshop", text: "Map your data, evaluation and robot-learning needs with our team." },
    { title: "Pilot Engagement", text: "Prove quality and throughput on a scoped batch of your data." },
    { title: "Dedicated Delivery Team", text: "A team that works only on your robotics programme." },
    { title: "Managed Data Operations Program", text: "End-to-end operations with governance and reporting." },
  ],
  summit: "Book a Meeting at Humanoids Summit Silicon Valley 2026",
};
