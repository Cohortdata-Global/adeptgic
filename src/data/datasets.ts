// Ready-to-license datasets, from the OTS dataset catalogue workbook (tabs: Call Centre, Podcast, Healthcare Audio,
// Healthcare Imaging, Egocentric, Video, Facial Data), "UK_Consultation_Audio_Dataset_Overview.pdf" and the brief
// (US doctor–patient 2,000 h; infographic images 200,000). Speech is grouped by language; each group lists its parts.
// Volumes and specs are as supplied and subject to verification. Drive sample links and named video samples are not published.
// Sample clips are short excerpts chosen to contain no names, numbers or health details.

export type CategoryId = "speech" | "podcast" | "medical-audio" | "medical-imaging" | "egocentric" | "video" | "facial" | "image";

export const CATEGORIES: { id: CategoryId; name: string; text: string }[] = [
  { id: "speech", name: "Speech & Call Centre", text: "Real phone conversations, grouped by language: call-centre recordings across lending, insurance, e-commerce, telecom and retail, plus natural two-party conversation." },
  { id: "podcast", name: "Radio & Podcast Audio", text: "Studio-quality broadcast and podcast audio in European languages, at 44 kHz." },
  { id: "medical-audio", name: "Medical Audio", text: "Doctor–patient consultations, medical dictation and healthcare calls for clinical speech recognition and ambient documentation." },
  { id: "medical-imaging", name: "Medical Imaging", text: "DICOM studies across MRI, CT, X-ray and ultrasound, covering normal and abnormal cases." },
  { id: "egocentric", name: "Egocentric Video", text: "First-person video of real work and household tasks, for robot learning, activity recognition and embodied AI." },
  { id: "video", name: "Video", text: "Long-form video for multimodal, sports, media and driving models." },
  { id: "facial", name: "Facial Data", text: "Face-recognition image sets across poses, lighting, accessories and distances." },
  { id: "image", name: "Image Data", text: "Large image collections for document understanding and vision-language models." },
];

export type Part = {
  name: string;
  qty: string;
  domains?: string[];
  spec: [string, string][];
  sample?: string;
};

export type Dataset = {
  id: string;
  name: string;
  category: CategoryId;
  domains: string[];
  languages: string[];
  regions: string[];
  qty: string;
  text: string;
  /** Shared spec for the whole dataset; group rows also list parts. */
  spec?: [string, string][];
  parts?: Part[];
  partLabel?: string;
  note?: string;
};

/* ------------------------------------------------------------------ helpers */

const S = (n: string) => `/media/datasets/${n}.mp3`;
const call = (o: { dir: string; format: string; rate: string; region: string; tr: string }): [string, string][] => [
  ["Direction", o.dir],
  ["Format", o.format],
  ["Sample rate", o.rate],
  ["Region", o.region],
  ["Transcript", o.tr],
];

/** Sample clips for parts that have one, used by the "Listen to samples" strip. */
export const samplesOf = (d: Dataset) => (d.parts ?? []).filter((p) => p.sample).map((p) => ({ dataset: d, part: p }));

/* ------------------------------------------------------------------ speech, grouped by language */

const SPEECH: Dataset[] = [
  {
    id: "ADG_SPC_HI",
    name: "Hindi Call Centre Speech",
    category: "speech",
    domains: ["Lending", "Collections", "Insurance", "E-commerce", "Aviation", "Retail"],
    languages: ["Hindi"],
    regions: ["India"],
    qty: "22,780+ hours",
    text: "Eight Hindi call-centre collections recorded on phone lines in India: lending, collections, insurance, e-commerce support, aviation and retail.",
    partLabel: "Collections",
    parts: [
      { name: "Personal loan", qty: "10,000+ h", domains: ["Lending"], spec: call({ dir: "Outbound", format: "WAV", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "E-commerce support", qty: "10,000+ h", domains: ["E-commerce"], spec: call({ dir: "Inbound", format: "MP3", rate: "8 kHz", region: "India", tr: "No" }) },
      { name: "Aviation", qty: "600 h", domains: ["Aviation"], spec: call({ dir: "Outbound", format: "MP3", rate: "8 kHz", region: "India", tr: "No" }) },
      { name: "Gold loan", qty: "500+ h", domains: ["Lending"], spec: call({ dir: "Outbound", format: "WAV", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "Credit line", qty: "500+ h", domains: ["Lending"], spec: call({ dir: "Outbound", format: "WAV", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "Loan recovery", qty: "500+ h", domains: ["Collections"], spec: call({ dir: "Outbound", format: "MP3", rate: "8 kHz", region: "India", tr: "No" }) },
      { name: "Insurance", qty: "500+ h", domains: ["Insurance"], spec: call({ dir: "Outbound", format: "WAV", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "Retail", qty: "180 h", domains: ["Retail"], spec: call({ dir: "Outbound", format: "MP3 / WAV", rate: "16 kHz", region: "India", tr: "No" }) },
    ],
  },
  {
    id: "ADG_SPC_EN",
    name: "English Call Centre Speech",
    category: "speech",
    domains: ["Multi-domain", "Automotive", "Telecom", "Insurance", "Finance", "Energy", "Sentiment"],
    languages: ["English"],
    regions: ["United States", "Philippines", "India", "Australia"],
    qty: "12,470 hours",
    text: "US, Filipino, Indian and Australian English call-centre audio, including 11,000 transcribed hours across mixed domains and two collections labelled for sentiment.",
    partLabel: "Collections",
    parts: [
      { name: "US mixed domains", qty: "11,000 h", domains: ["Multi-domain"], spec: call({ dir: "Inbound & outbound", format: "FLAC", rate: "16 kHz", region: "United States", tr: "Yes" }), sample: S("en-us-callcentre") },
      { name: "Insurance, with sentiment analysis", qty: "500 h", domains: ["Insurance", "Sentiment"], spec: call({ dir: "Outbound", format: "MP3 / WAV", rate: "44.1 kHz", region: "Philippines / US", tr: "No" }), sample: S("en-insurance") },
      { name: "Solar sales", qty: "450 h", domains: ["Energy"], spec: call({ dir: "Outbound", format: "MP3 / WAV", rate: "8 kHz", region: "India / Australia", tr: "No" }) },
      { name: "Automobile support", qty: "185 h", domains: ["Automotive"], spec: call({ dir: "Inbound", format: "MP3 / WAV", rate: "8 kHz", region: "United States", tr: "Yes (CSV)" }) },
      { name: "Telecom support", qty: "175 h", domains: ["Telecom"], spec: call({ dir: "Inbound", format: "MP3 / WAV", rate: "8 kHz", region: "United States", tr: "Yes (CSV)" }) },
      { name: "Finance, with sentiment analysis", qty: "160 h", domains: ["Finance", "Sentiment"], spec: call({ dir: "Outbound", format: "MP3 / WAV", rate: "44.1 kHz", region: "Philippines / US", tr: "No" }) },
    ],
  },
  {
    id: "ADG_SPC_TA",
    name: "Tamil Speech",
    category: "speech",
    domains: ["Retail", "E-commerce", "General conversation"],
    languages: ["Tamil"],
    regions: ["India"],
    qty: "900+ hours",
    text: "Tamil call-centre and natural conversation audio, with speaker-labelled XML transcripts for the retail and conversation collections.",
    partLabel: "Collections",
    parts: [
      { name: "E-commerce calls", qty: "500+ h", domains: ["E-commerce"], spec: call({ dir: "Inbound & outbound", format: "MP3", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "Retail calls", qty: "200+ h", domains: ["Retail"], spec: call({ dir: "Inbound & outbound", format: "WAV", rate: "16 kHz", region: "India", tr: "Yes (XML)" }), sample: S("ta-retail") },
      { name: "General conversation", qty: "200+ h", domains: ["General conversation"], spec: call({ dir: "Two-party", format: "WAV", rate: "16 kHz", region: "India", tr: "Yes (XML)" }) },
    ],
  },
  {
    id: "ADG_SPC_ML",
    name: "Malayalam Speech",
    category: "speech",
    domains: ["E-commerce", "General conversation"],
    languages: ["Malayalam"],
    regions: ["India"],
    qty: "800+ hours",
    text: "Malayalam e-commerce calls and natural two-party conversation with XML transcripts.",
    partLabel: "Collections",
    parts: [
      { name: "E-commerce calls", qty: "500+ h", domains: ["E-commerce"], spec: call({ dir: "Inbound & outbound", format: "MP3", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "General conversation", qty: "300+ h", domains: ["General conversation"], spec: call({ dir: "Two-party", format: "WAV", rate: "16 kHz", region: "India", tr: "Yes (XML)" }) },
    ],
  },
  {
    id: "ADG_SPC_RU",
    name: "Russian Call Centre Speech",
    category: "speech",
    domains: ["Retail", "E-commerce"],
    languages: ["Russian"],
    regions: ["Russia"],
    qty: "800 hours",
    text: "Outbound retail and e-commerce calls in Russian.",
    parts: [{ name: "Retail & e-commerce calls", qty: "800 h", domains: ["Retail", "E-commerce"], spec: call({ dir: "Outbound", format: "MP3", rate: "16 kHz", region: "Russia", tr: "No" }) }],
  },
  {
    id: "ADG_SPC_KN",
    name: "Kannada Speech",
    category: "speech",
    domains: ["E-commerce", "General conversation"],
    languages: ["Kannada"],
    regions: ["India"],
    qty: "630+ hours",
    text: "Kannada e-commerce calls and natural two-party conversation.",
    partLabel: "Collections",
    parts: [
      { name: "E-commerce calls", qty: "500+ h", domains: ["E-commerce"], spec: call({ dir: "Inbound & outbound", format: "MP3", rate: "16 kHz", region: "India", tr: "No" }) },
      { name: "General conversation", qty: "130 h", domains: ["General conversation"], spec: call({ dir: "Two-party", format: "WAV", rate: "16 kHz", region: "India", tr: "No" }) },
    ],
  },
  {
    id: "ADG_SPC_MR",
    name: "Marathi Speech",
    category: "speech",
    domains: ["General conversation"],
    languages: ["Marathi"],
    regions: ["India"],
    qty: "500+ hours",
    text: "Natural two-party Marathi conversation on everyday and civic topics, with XML transcripts.",
    parts: [{ name: "General conversation", qty: "500+ h", domains: ["General conversation"], spec: call({ dir: "Two-party", format: "WAV", rate: "16 kHz", region: "India", tr: "Yes (XML)" }), sample: S("mr-conversation") }],
  },
  {
    id: "ADG_SPC_TE",
    name: "Telugu Speech",
    category: "speech",
    domains: ["E-commerce"],
    languages: ["Telugu"],
    regions: ["India"],
    qty: "500+ hours",
    text: "Telugu e-commerce customer calls.",
    parts: [{ name: "E-commerce calls", qty: "500+ h", domains: ["E-commerce"], spec: call({ dir: "Inbound & outbound", format: "MP3", rate: "16 kHz", region: "India", tr: "No" }) }],
  },
  {
    id: "ADG_SPC_ES",
    name: "Spanish (Mexico) Call Centre Speech",
    category: "speech",
    domains: ["Telecom"],
    languages: ["Spanish"],
    regions: ["Mexico"],
    qty: "100 hours",
    text: "Mexican Spanish telecom calls.",
    parts: [{ name: "Telecom calls", qty: "100 h", domains: ["Telecom"], spec: call({ dir: "Inbound", format: "MP3 / WAV", rate: "8 kHz", region: "Mexico", tr: "No" }), sample: S("es-mx-telecom") }],
  },
];

/* ------------------------------------------------------------------ radio & podcast */

const pod = (code: string, lang: string, hours: string, region: string): Dataset => ({
  id: `ADG_POD_${code}`,
  name: `${lang} Radio & Podcast Audio`,
  category: "podcast",
  domains: ["Broadcast", "Podcast"],
  languages: [lang],
  regions: [region],
  qty: `${hours} hours`,
  text: `Studio-recorded ${lang} radio and podcast audio.`,
  spec: [
    ["Format", "MP3"],
    ["Sample rate", "44 kHz"],
    ["Recording", "Studio"],
    ["Transcript", "On request"],
  ],
});

const PODCAST: Dataset[] = [
  pod("HU", "Hungarian", "407,179", "Hungary"),
  pod("RO", "Romanian", "100,000", "Romania"),
  pod("NB", "Norwegian Bokmål", "49,626", "Norway"),
  pod("BG", "Bulgarian", "38,377", "Bulgaria"),
  pod("UK", "Ukrainian", "35,000", "Ukraine"),
  pod("HR", "Croatian", "1,660", "Croatia"),
];

/* ------------------------------------------------------------------ medical audio */

const MEDICAL_AUDIO: Dataset[] = [
  {
    id: "ADG_MED_EN",
    name: "English Medical Speech",
    category: "medical-audio",
    domains: ["Healthcare", "Clinical speech", "Dictation"],
    languages: ["English"],
    regions: ["United Kingdom", "United States", "Philippines"],
    qty: "Up to 13,760 hours",
    text: "Doctor–patient consultations from the UK and US, medical dictation and healthcare calls. The UK collection is described as authentic clinical interactions rather than scripted or synthetic material.",
    partLabel: "Collections",
    parts: [
      {
        name: "UK consultation audio",
        qty: "Up to 10,000 h",
        domains: ["Clinical speech"],
        spec: [
          ["Recording", "Existing real-world doctor–patient consultations"],
          ["Audio", "Uncompressed WAV, 48 kHz, 16-bit PCM, two channels"],
          ["Volume", "Initial allocation of 1,000 h; up to 10,000 h reported"],
          ["Clinical areas", "Indicative: musculoskeletal & orthopaedic, paediatric, general medical"],
          ["Transcript", "Not included in the current description"],
          ["Compliance", "Redacted overview of provenance, consent, de-identification and AI use"],
        ],
      },
      { name: "US doctor–patient conversations", qty: "2,000 h", domains: ["Clinical speech"], spec: [["Region", "United States"], ["Audio & transcript", "Details on request"]] },
      { name: "Medical dictation", qty: "1,200 h", domains: ["Dictation"], spec: call({ dir: "Outbound", format: "MP3 / WAV", rate: "16 kHz", region: "United States", tr: "Yes (JSON)" }) },
      { name: "Medical device promotion calls", qty: "300 h", domains: ["Healthcare"], spec: call({ dir: "Outbound", format: "MP3 / WAV", rate: "8 kHz", region: "Philippines / US", tr: "Yes (JSON)" }) },
      { name: "Patient–doctor conversation", qty: "180 h", domains: ["Clinical speech"], spec: call({ dir: "Inbound", format: "MP3 / WAV", rate: "44.1 kHz", region: "United States", tr: "No" }) },
      { name: "Product order calls", qty: "80 h", domains: ["Healthcare"], spec: call({ dir: "Inbound", format: "MP3 / WAV", rate: "8 kHz", region: "United States", tr: "Yes (JSON)" }) },
    ],
    note: "UK collection details are indicative and subject to verification; categories are not yet classified by specialty.",
  },
];

/* ------------------------------------------------------------------ medical imaging */

const scan = (name: string, qty: string, reports = "Can be prepared on request"): Part => ({ name, qty, spec: [["Format", "DICOM"], ["Cases", "Normal and abnormal"], ["Region", "India"], ["Reports", reports]] });

const MEDICAL_IMAGING: Dataset[] = [
  {
    id: "ADG_IMG_XR",
    name: "X-ray Studies",
    category: "medical-imaging",
    domains: ["Radiology", "X-ray"],
    languages: ["—"],
    regions: ["India"],
    qty: "1,000,000 per study type",
    text: "Seven X-ray study types including chest and mammography, in DICOM, across normal and abnormal cases. Chest X-rays include reports.",
    partLabel: "Study types",
    parts: [scan("Chest", "1,000,000", "Included"), scan("Mammography", "1,000,000"), scan("Cervical spine", "1,000,000"), scan("Lumbar spine", "1,000,000"), scan("Abdomen & pelvis", "1,000,000"), scan("Knee", "1,000,000"), scan("Pelvis with both hips", "1,000,000")],
  },
  {
    id: "ADG_IMG_MR",
    name: "MRI Studies",
    category: "medical-imaging",
    domains: ["Radiology", "MRI"],
    languages: ["—"],
    regions: ["India"],
    qty: "10,000 per study type",
    text: "Ten MRI study types across brain, spine, joints, prostate and breast, in DICOM, across normal and abnormal cases.",
    partLabel: "Study types",
    parts: [scan("Brain plain with contrast", "10,000"), scan("Brain angiography", "10,000"), scan("Cervical spine", "10,000"), scan("Lumbar spine", "10,000"), scan("Prostate", "10,000"), scan("Breast", "10,000"), scan("Orbit", "10,000"), scan("Knee", "10,000"), scan("Shoulder", "10,000"), scan("Fistula", "10,000")],
  },
  {
    id: "ADG_IMG_CT",
    name: "CT Studies",
    category: "medical-imaging",
    domains: ["Radiology", "CT"],
    languages: ["—"],
    regions: ["India"],
    qty: "10,000 per study type",
    text: "Ten CT study types across brain, spine, chest, abdomen and pelvis, in DICOM, across normal and abnormal cases.",
    partLabel: "Study types",
    parts: [scan("Brain plain with contrast", "10,000"), scan("Cervical spine", "10,000"), scan("Lumbar spine", "10,000"), scan("Abdomen & pelvis", "10,000"), scan("Pelvis", "10,000"), scan("Pulmonary angiography", "10,000"), scan("Triple phase", "10,000"), scan("PNS", "10,000"), scan("Chest with contrast", "10,000"), scan("HRCT", "10,000")],
  },
  {
    id: "ADG_IMG_US",
    name: "Cardiac Ultrasound",
    category: "medical-imaging",
    domains: ["Radiology", "Ultrasound"],
    languages: ["—"],
    regions: ["India"],
    qty: "500",
    text: "Cardiac ultrasound (USG) studies in DICOM, with reports, across normal and abnormal cases.",
    spec: [["Format", "DICOM"], ["Cases", "Normal and abnormal"], ["Region", "India"], ["Reports", "Included"]],
  },
];

/* ------------------------------------------------------------------ egocentric */

const ego = (o: { id: string; name: string; text: string; env: string; hours: string; device: string; lens: string; res: string; fps: string; narration: string; imu: string; regions: string[] }): Dataset => ({
  id: `ADG_EGO_${o.id}`,
  name: o.name,
  category: "egocentric",
  domains: [o.env],
  languages: ["—"],
  regions: o.regions,
  qty: `${o.hours} hours`,
  text: o.text,
  spec: [
    ["Environment", o.env],
    ["Device", o.device],
    ["Lens", o.lens],
    ["Resolution", o.res],
    ["Frame rate", `${o.fps} fps`],
    ["Narration", o.narration],
    ["IMU", o.imu],
    ["Country", o.regions.join(", ")],
  ],
});

const EGOCENTRIC: Dataset[] = [
  ego({ id: "IND", name: "Industrial & Manufacturing Work", text: "Diamond, furniture, pharmacy, lighting, garments, electronics, semiconductor, paper, textile, metal-polishing and sheet-metal work, covering assembly, machinery operation, inspection, finishing and packing.", env: "Commercial", hours: "68,128", device: "Custom", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "Yes", regions: ["India"] }),
  ego({ id: "HH", name: "Household Tasks, Large Collection", text: "Packing, appliance handling, organisation, furniture care and other domestic activities.", env: "Household", hours: "35,000", device: "iPhone", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "No", regions: ["Indonesia", "India", "Nigeria", "Kenya", "Philippines"] }),
  ego({ id: "STR", name: "Stereo Two-Lens Capture", text: "Household, commercial and hobby tasks captured with two-lens stereo devices.", env: "Household & commercial", hours: "2,446", device: "Stereo camera", lens: "Stereo", res: "1920 × 1200", fps: "30", narration: "No", imu: "Yes", regions: ["India"] }),
  ego({ id: "COM", name: "Commercial Services Work", text: "Automotive service, electronics repair, cleaning, construction, manufacturing, food preparation and electric two-wheeler production.", env: "Commercial", hours: "1,325", device: "iPhone", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "No", regions: ["India", "Indonesia"] }),
  ego({ id: "4CAM", name: "Warehouse, Retail & Repair, 4-Camera", text: "Occupational tasks in warehouse/godown, retail and electrical-repair environments, recorded with four synchronised cameras.", env: "Commercial", hours: "1,200", device: "GoPro", lens: "4 cameras", res: "1920 × 1080", fps: "30 / 50", narration: "No", imu: "Yes", regions: ["India"] }),
  ego({ id: "CON", name: "Construction, Trades & Lab Tasks", text: "Construction, renovation, woodworking, machinery, blacksmithing, handyman, electronics and laboratory tasks.", env: "Commercial", hours: "698", device: "iPhone", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "No", regions: ["United States", "India", "Italy"] }),
  ego({ id: "NAR", name: "Narrated Household & Hobby Tasks", text: "Household, handyman, hobby and personal-care activities with spoken narration.", env: "Household", hours: "621", device: "Custom", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "Yes", imu: "Yes", regions: ["India"] }),
  ego({ id: "BAM", name: "Bamboo Craft", text: "Bamboo preparation, splitting, trimming, weaving and finishing, with a small household subset.", env: "Commercial", hours: "207", device: "DJI", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "No", regions: ["India"] }),
  ego({ id: "ELX", name: "Electronics Assembly", text: "Electronics manufacturing, component assembly, inspection, soldering and packing.", env: "Commercial", hours: "200", device: "GoPro", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "No", regions: ["India"] }),
  ego({ id: "TLR", name: "Tailoring, Cooking & Laundry", text: "Tailoring, sewing, cooking, laundry and related household activities.", env: "Household", hours: "110", device: "Custom", lens: "Mono", res: "1920 × 1080", fps: "30", narration: "No", imu: "No", regions: ["India"] }),
];

/* ------------------------------------------------------------------ video */

const VIDEO: Dataset[] = [
  { id: "ADG_VID_DASH", name: "Truck Dashcam Video", category: "video", domains: ["Driving", "Dashcam"], languages: ["—"], regions: ["—"], qty: "30,000 hours", text: "Forward-facing truck dashcam footage for driving, perception and fleet-safety models.", spec: [["Resolution", "1920 × 1080"], ["Clip length", "Variable"]] },
  { id: "ADG_VID_BBALL", name: "Basketball Match Footage", category: "video", domains: ["Sports"], languages: ["English"], regions: ["—"], qty: "10,000 hours", text: "Full professional basketball games for sports analytics, tracking and event-detection models.", spec: [["Resolution", "1920 × 1080 / 4K"], ["Average duration", "2 hours"]] },
  { id: "ADG_VID_HIPOD", name: "Hindi Single-Speaker Podcasts", category: "video", domains: ["Podcast", "Wellness"], languages: ["Hindi"], regions: ["India"], qty: "3,000+ hours", text: "Single-speaker Hindi video podcasts on astrology, wellness, finance and lifestyle, for talking-head and multimodal speech models.", spec: [["Resolution", "1920 × 1080"], ["Average duration", "25 min"]] },
  { id: "ADG_VID_HITV", name: "Vintage Hindi TV Serials & Reality Shows", category: "video", domains: ["TV", "Entertainment"], languages: ["Hindi"], regions: ["India"], qty: "100 hours", text: "Archival Hindi television serials and reality shows.", spec: [["Resolution", "640 × 360"], ["Average duration", "20 min"]] },
];

/* ------------------------------------------------------------------ facial */

const face = (o: { id: string; name: string; text: string; people: string; profiles: string; dpi: string; acc: string; gender: string; env: string }): Dataset => ({
  id: `ADG_FACE_${o.id}`,
  name: o.name,
  category: "facial",
  domains: ["Face recognition"],
  languages: ["—"],
  regions: ["—"],
  qty: `${o.people} people`,
  text: o.text,
  spec: [
    ["Image profiles", o.profiles],
    ["Environment", o.env],
    ["Camera", "Android / iPhone"],
    ["Resolution", o.dpi],
    ["Accuracy", o.acc],
    ["Gender ratio", o.gender],
    ["Age mix", "18–25: 40–45% · 26–40: 30–35% · 41–60: 20–25%"],
  ],
});

const FACIAL: Dataset[] = [
  face({ id: "29", name: "Face Set, 29 Profiles", text: "Frontal, tilted and 45° views with and without eye contact, glasses, closed eyes and visible teeth, indoors and outdoors in normal, low, extra-bright and back light.", people: "4,920", profiles: "29 per person", dpi: "72 dpi", acc: "99%", gender: "50 / 50", env: "Indoor & outdoor" }),
  face({ id: "22", name: "Face Set, 22 Capture Conditions", text: "Beauty lens, covered forehead or jaw, dim and night light, near and far (3–8 m back light), highlights from different sides, mirror reflection and plain backgrounds.", people: "1,027", profiles: "22 per person", dpi: "72 dpi", acc: "98%", gender: "—", env: "Indoor" }),
  face({ id: "15", name: "Face Set, 15 Profiles", text: "Front, side and back profiles with and without eye contact, face covers, hand activity and 2–10 m distances, indoors and outdoors.", people: "642", profiles: "15 per person", dpi: "72 dpi", acc: "99%", gender: "50 / 50", env: "Indoor & outdoor" }),
  face({ id: "07", name: "Face Set, Head Coverings", text: "Seven styles of head covering and veil (al-amira, burka, chador, hijab, khimar, niqab, shayla), all female participants.", people: "187", profiles: "7 per person", dpi: "96 dpi", acc: "99%", gender: "100% female", env: "Indoor" }),
  face({ id: "26", name: "Face Set, Glasses & Expressions", text: "Front, left and right profiles with and without glasses, closed eyes and visible teeth, in normal, low, very low and bright light.", people: "114", profiles: "26 per person", dpi: "72 dpi", acc: "99%", gender: "50 / 50", env: "Indoor & outdoor" }),
];

/* ------------------------------------------------------------------ image */

const IMAGE: Dataset[] = [
  { id: "ADG_IMG_INF", name: "Infographic Images", category: "image", domains: ["Charts & diagrams", "Document understanding"], languages: ["—"], regions: ["—"], qty: "200,000 images", text: "A large collection of infographic images for training and evaluating document understanding, chart reading and vision-language models.", spec: [["Data type", "Infographic images"], ["Volume", "200,000 images"], ["Format & licensing", "Details on request"]] },
];

export const DATASETS: Dataset[] = [...SPEECH, ...PODCAST, ...MEDICAL_AUDIO, ...MEDICAL_IMAGING, ...EGOCENTRIC, ...VIDEO, ...FACIAL, ...IMAGE];
