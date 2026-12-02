// Frequently asked questions per page. Kept in its own small module so the visible FAQ block (PageFaq) can render
// in the main bundle without pulling in the rest of the SEO data. Answers restate what each page already says.
export type Faq = [question: string, answer: string];

export const FAQ: Record<string, Faq[]> = {
  "/ai-data-services": [
    [
      "What does Adept GIC do for AI teams?",
      "We prepare the data models learn from (sourcing, curation, labelling and speech data), organise human review of model outputs, and apply AI to workflows such as document intake and ticket triage.",
    ],
    [
      "Can we license datasets instead of collecting new data?",
      "Yes. The catalogue lists ready-to-license datasets across speech and call-centre audio, podcasts, medical audio and imaging, egocentric video, video, facial and image data. Add any to a quote request to get specifications and terms.",
    ],
    [
      "How is quality managed?",
      "Reviewers are calibrated against examples, completed work is sampled, disagreements are resolved, and recurring errors are tracked by category. Each delivery includes quality findings and a record of exceptions.",
    ],
    [
      "How does a project start?",
      "Most teams start with a pilot: share sample data and your requirements, agree on instructions and the checks each batch must pass, then scale once the pilot meets them.",
    ],
  ],
  "/ai-data-services/physical-ai": [
    [
      "What is Physical AI training data?",
      "It is the data robots learn physical tasks from: teleoperation recordings, egocentric (first-person) video, multi-camera captures and sensor streams, segmented into actions and checked for quality.",
    ],
    [
      "Which parts of the robot data lifecycle does Adept GIC cover?",
      "Robot learning datasets, multimodal sensor annotation, teleoperation review, human feedback workflows and robotics benchmarking, so engineering teams can focus on training and deployment.",
    ],
    [
      "How are robot episodes reviewed?",
      "Each episode is split into action segments on a timeline and checked against agreed criteria before delivery. Reviewers score episodes and flag failures for re-recording or exclusion.",
    ],
    [
      "Do you have ready-made egocentric video?",
      "Yes. The data catalogue includes egocentric collections of industrial, commercial and household tasks, including stereo and four-camera captures.",
    ],
  ],
  "/ai-data-services/data-annotation": [
    [
      "What annotation types do you support?",
      "Image classification, bounding boxes, segmentation, object tracking, LiDAR and sensor annotation, and text tagging, scoped around your data and model need.",
    ],
    [
      "How do you make sure labels follow our guidelines?",
      "We turn your taxonomy into clear instructions and examples, calibrate annotators against a sample, and review labels before delivery.",
    ],
    ["Do you handle ADAS and mobility data?", "Yes. For ADAS and mobility projects we agree sensor coverage and how edge cases are handled during the pilot."],
  ],
  "/ai-data-services/audio-speech-data": [
    [
      "Which languages are available?",
      "Ready-to-license speech covers Hindi, English, Tamil, Malayalam, Russian, Kannada, Marathi, Telugu and Spanish, with podcast audio in further European languages. Custom collection can cover other languages.",
    ],
    [
      "What speech annotation do you provide?",
      "Transcription, speaker labels, timestamps and tagging according to your project guidelines, with transcription conventions agreed before production.",
    ],
    ["Can I hear samples?", "Yes. The data catalogue includes short sample clips, chosen to contain no names, numbers or health details."],
  ],
  "/ai-data-services/model-evaluation": [
    [
      "How does model evaluation work?",
      "We turn your quality expectations into a review rubric. Reviewers score responses against it, compare outputs, flag recurring errors and route disagreements for expert review.",
    ],
    ["What do we get from an evaluation?", "Findings your team can use to refine prompts, curate datasets and decide which cases to test next."],
    ["How do we start?", "Share example outputs and the behaviours you want to test, then agree on the review categories together."],
  ],
  "/ai-data-services/process-automation": [
    [
      "Which processes suit automation?",
      "Processes that generate repeatable work, such as invoice intake, document classification, or email and ticket routing.",
    ],
    ["Do people stay in the loop?", "Yes. We agree which decisions require human review, and low-confidence or incomplete records go to a review queue."],
    [
      "How is a pilot measured?",
      "We agree a baseline for turnaround, manual effort and exception rates, then use the results to decide what to automate next.",
    ],
  ],
  "/gcc-services": [
    [
      "What is a Global Capability Centre?",
      "A GCC is an enterprise's own offshore centre, often in India, that owns engineering, data, technology support or business operations work for its global teams.",
    ],
    [
      "How does Adept GIC help set up a GCC?",
      "We help define what the centre will own, plan its structure and phased hiring, launch the first team, and set up how work is governed and reported.",
    ],
    ["Can we start small?", "Yes. Start with a dedicated team, then plan a broader centre as demand grows and the first team proves out."],
    ["Where are your India delivery centres?", "Vijayawada (Andhra Pradesh) and Hyderabad (Telangana)."],
  ],
  "/bpo-managed-operations": [
    [
      "What can we outsource to Adept GIC?",
      "Recurring workflows such as customer support queues, finance processes, HR operations and IT support, run by trained teams with documented procedures.",
    ],
    [
      "How is performance agreed?",
      "Before launch we agree what the team owns, how exceptions are handled, the service levels and how performance is reported.",
    ],
    [
      "Do you use AI in operations?",
      "Where agreed, AI assists with triage, drafting and quality checks, and AI voice agents can handle calls, with people on complex and sensitive cases.",
    ],
  ],
  "/bpo-managed-operations/finance-accounting": [
    ["Which finance workflows can you run?", "Invoice intake and matching, accounts payable and receivable support, reconciliation and exception reporting."],
    ["Who approves payments?", "Your finance team retains approval authority for payments and adjustments; we prepare items for review and route exceptions."],
    ["How is delivery measured?", "We agree on turnaround, exception age and the accuracy of completed checks."],
  ],
  "/bpo-managed-operations/hr-services": [
    ["What HR services do you provide?", "Talent acquisition, HR administration, payroll and benefits support, and HR technology."],
    ["Where does AI help?", "AI assists with candidate sourcing, screening and routing HR requests, with people making the decisions."],
  ],
  "/bpo-managed-operations/customer-experience": [
    ["Which channels do you cover?", "Omnichannel support across voice, chat, email and tickets, run as one customer experience programme."],
    [
      "How is AI used in CX?",
      "AI classifies and summarises interactions, assists agents with responses and checks quality, while agents handle complex cases.",
    ],
  ],
  "/industries/it-help-desk": [
    [
      "Which support levels do you cover?",
      "L0 to L3 help desk, from self-service and first-line ticket intake to escalation coordination, for SMBs, MSPs, SaaS and healthcare.",
    ],
    [
      "How do you work with our knowledge base?",
      "The team handles intake, classification and follow-up using your knowledge base and escalation rules, and you define which incidents it can resolve.",
    ],
    ["How is the help desk measured?", "We agree on response times, routing accuracy, ticket age and escalation turnaround."],
  ],
};
