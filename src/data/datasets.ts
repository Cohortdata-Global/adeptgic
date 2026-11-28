// Ready-to-license datasets. Call-centre and conversation rows come from the Adept dataset sheet;
// UK Consultation Audio from "UK_Consultation_Audio_Dataset_Overview.pdf" (20 Nov 2026); the US doctor–patient
// and infographic rows from the brief. Volumes and specs are as supplied and subject to verification.
// Sample clips (where present) are short excerpts chosen to contain no names, numbers or health details.

export type CategoryId = "call-centre" | "conversation" | "medical" | "image";

export const CATEGORIES: { id: CategoryId; name: string; text: string }[] = [
  { id: "call-centre", name: "Call Centre Speech", text: "Real phone conversations between agents and customers across lending, insurance, e-commerce, telecom, retail and more." },
  { id: "conversation", name: "Conversational Speech", text: "Natural, unscripted phone conversations in Indian languages, several with time-aligned transcripts." },
  { id: "medical", name: "Medical Conversations", text: "Doctor–patient consultation audio for clinical speech recognition, ambient documentation and medical language models." },
  { id: "image", name: "Image Data", text: "Large image collections for document understanding and vision-language models." },
];

export type Dataset = {
  id: string;
  name: string;
  category: CategoryId;
  domains: string[];
  languages: string[];
  qty: string;
  text: string;
  spec: [string, string][];
  transcript: boolean | null;
  sample?: string;
  note?: string;
};

const phone = (o: { format: string; rate: string; dir: string; region: string; tr: string }): [string, string][] => [
  ["Audio format", o.format],
  ["Sample rate", o.rate],
  ["Call direction", o.dir],
  ["Region", o.region],
  ["Transcript", o.tr],
  ["Source", "Phone recordings"],
];

export const DATASETS: Dataset[] = [
  /* -------------------------------------------------- call centre */
  { id: "ADG_AUD_HI_001", name: "Hindi Personal Loan Calls", category: "call-centre", domains: ["Lending", "Collections"], languages: ["Hindi"], qty: "10,000+ hours", transcript: false, text: "Outbound personal-loan calls in Hindi: offers, eligibility questions and follow-ups between agents and customers.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_HI_002", name: "Hindi E-commerce Support Calls", category: "call-centre", domains: ["E-commerce", "Customer support"], languages: ["Hindi"], qty: "10,000+ hours", transcript: false, text: "Inbound customer-support calls for an e-commerce business: orders, deliveries, returns and refunds.", spec: phone({ format: "MP3", rate: "8 kHz", dir: "Inbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_EN_001", sample: "/media/datasets/en-us-callcentre.mp3", name: "US English Call Centre, Mixed Domains", category: "call-centre", domains: ["Multi-domain"], languages: ["English (US)"], qty: "11,000 hours", transcript: true, text: "Inbound and outbound US call-centre conversations across multiple industries, with transcripts.", spec: phone({ format: "FLAC", rate: "16 kHz", dir: "Inbound & outbound", region: "United States", tr: "Included" }) },
  { id: "ADG_AUD_HI_003", name: "Hindi Gold Loan Calls", category: "call-centre", domains: ["Lending"], languages: ["Hindi"], qty: "500+ hours", transcript: false, text: "Outbound gold-loan calls in Hindi covering product information, rates and application follow-up.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_HI_004", name: "Hindi Credit Line Calls", category: "call-centre", domains: ["Lending", "Credit"], languages: ["Hindi"], qty: "500+ hours", transcript: false, text: "Outbound credit-line calls in Hindi: offers, activation and usage questions.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_HI_005", name: "Hindi Loan Recovery Calls", category: "call-centre", domains: ["Collections"], languages: ["Hindi"], qty: "500+ hours", transcript: false, text: "Outbound loan-recovery and payment-reminder calls in Hindi.", spec: phone({ format: "MP3", rate: "8 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_HI_006", name: "Hindi Insurance Calls", category: "call-centre", domains: ["Insurance"], languages: ["Hindi"], qty: "500+ hours", transcript: false, text: "Outbound insurance calls in Hindi: policy offers, renewals and follow-ups.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_HI_007", name: "Hindi Aviation Calls", category: "call-centre", domains: ["Aviation", "Travel"], languages: ["Hindi"], qty: "600 hours", transcript: false, text: "Outbound airline and travel calls in Hindi.", spec: phone({ format: "MP3", rate: "8 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_HI_008", name: "Hindi Retail Calls", category: "call-centre", domains: ["Retail"], languages: ["Hindi"], qty: "180 hours", transcript: false, text: "Outbound retail calls in Hindi: offers, orders and customer follow-ups.", spec: phone({ format: "MP3 / WAV", rate: "16 kHz", dir: "Outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_SI_001", name: "South Indian E-commerce Calls", category: "call-centre", domains: ["E-commerce", "Customer support"], languages: ["Kannada", "Malayalam", "Tamil", "Telugu"], qty: "500+ hours each", transcript: false, text: "Inbound and outbound e-commerce calls in four South Indian languages.", spec: phone({ format: "MP3", rate: "16 kHz", dir: "Inbound & outbound", region: "India", tr: "Not included" }) },
  { id: "ADG_AUD_TA_001", sample: "/media/datasets/ta-retail.mp3", name: "Tamil Retail Calls", category: "call-centre", domains: ["Retail"], languages: ["Tamil"], qty: "200+ hours", transcript: true, text: "Inbound and outbound retail calls in Tamil with code-switched English, with speaker-labelled XML transcripts.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Inbound & outbound", region: "India", tr: "Included (XML)" }) },
  { id: "ADG_AUD_EN_002", name: "US Automobile Support Calls", category: "call-centre", domains: ["Automotive", "Customer support"], languages: ["English (US)"], qty: "185 hours", transcript: true, text: "Inbound automotive customer-support calls with CSV transcripts.", spec: phone({ format: "MP3 / WAV", rate: "8 kHz", dir: "Inbound", region: "United States", tr: "Included (CSV)" }) },
  { id: "ADG_AUD_EN_003", name: "US Telecom Support Calls", category: "call-centre", domains: ["Telecom", "Customer support"], languages: ["English (US)"], qty: "175 hours", transcript: true, text: "Inbound telecom customer-support calls with CSV transcripts.", spec: phone({ format: "MP3 / WAV", rate: "8 kHz", dir: "Inbound", region: "United States", tr: "Included (CSV)" }) },
  { id: "ADG_AUD_EN_004", sample: "/media/datasets/en-insurance.mp3", name: "Insurance Calls with Sentiment Analysis", category: "call-centre", domains: ["Insurance", "Sentiment"], languages: ["English"], qty: "500 hours", transcript: false, text: "Outbound insurance calls with sentiment analysis, Filipino and US English speakers.", spec: phone({ format: "MP3 / WAV", rate: "44.1 kHz", dir: "Outbound", region: "Philippines / United States", tr: "Not included" }) },
  { id: "ADG_AUD_EN_005", name: "Finance Calls with Sentiment Analysis", category: "call-centre", domains: ["Finance", "Sentiment"], languages: ["English"], qty: "160 hours", transcript: false, text: "Outbound finance calls with sentiment analysis, Filipino and US English speakers.", spec: phone({ format: "MP3 / WAV", rate: "44.1 kHz", dir: "Outbound", region: "Philippines / United States", tr: "Not included" }) },
  { id: "ADG_AUD_EN_006", name: "Solar Sales Calls", category: "call-centre", domains: ["Energy", "Sales"], languages: ["English"], qty: "450 hours", transcript: false, text: "Outbound solar sales calls in English, Indian and Australian speakers.", spec: phone({ format: "MP3 / WAV", rate: "8 kHz", dir: "Outbound", region: "India / Australia", tr: "Not included" }) },
  { id: "ADG_AUD_ES_001", sample: "/media/datasets/es-mx-telecom.mp3", name: "Mexican Spanish Telecom Calls", category: "call-centre", domains: ["Telecom"], languages: ["Spanish (Mexico)"], qty: "100 hours", transcript: false, text: "Outbound telecom calls in Mexican Spanish.", spec: phone({ format: "MP3 / WAV", rate: "8 kHz", dir: "Outbound", region: "Mexico", tr: "Not included" }) },
  { id: "ADG_AUD_RU_001", name: "Russian Retail & E-commerce Calls", category: "call-centre", domains: ["Retail", "E-commerce"], languages: ["Russian"], qty: "800 hours", transcript: false, text: "Outbound retail and e-commerce calls in Russian.", spec: phone({ format: "MP3", rate: "16 kHz", dir: "Outbound", region: "Russia", tr: "Not included" }) },

  /* -------------------------------------------------- conversation */
  { id: "ADG_CNV_MR_001", sample: "/media/datasets/mr-conversation.mp3", name: "Marathi General Conversation", category: "conversation", domains: ["General conversation"], languages: ["Marathi"], qty: "500+ hours", transcript: true, text: "Unscripted phone conversations between native Marathi speakers, with XML transcripts.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Two-party", region: "India", tr: "Included (XML)" }) },
  { id: "ADG_CNV_ML_001", name: "Malayalam General Conversation", category: "conversation", domains: ["General conversation"], languages: ["Malayalam"], qty: "300+ hours", transcript: true, text: "Unscripted phone conversations between native Malayalam speakers, with XML transcripts.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Two-party", region: "India", tr: "Included (XML)" }) },
  { id: "ADG_CNV_TA_001", name: "Tamil General Conversation", category: "conversation", domains: ["General conversation"], languages: ["Tamil"], qty: "200+ hours", transcript: true, text: "Unscripted phone conversations between native Tamil speakers, with XML transcripts.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Two-party", region: "India", tr: "Included (XML)" }) },
  { id: "ADG_CNV_KN_001", name: "Kannada General Conversation", category: "conversation", domains: ["General conversation"], languages: ["Kannada"], qty: "130 hours", transcript: false, text: "Unscripted phone conversations between native Kannada speakers.", spec: phone({ format: "WAV", rate: "16 kHz", dir: "Two-party", region: "India", tr: "Not included" }) },

  /* -------------------------------------------------- medical */
  {
    id: "ADG_MED_UK_001",
    name: "UK Consultation Audio",
    category: "medical",
    domains: ["Healthcare", "Clinical speech"],
    languages: ["English (UK)"],
    qty: "Up to 10,000 hours",
    transcript: false,
    text: "UK English doctor–patient conversation recordings, described as authentic clinical interactions rather than scripted or synthetic material. Indicative clinical areas: musculoskeletal and orthopaedic, paediatric concerns and general medical complaints.",
    spec: [
      ["Recording type", "Existing real-world consultations"],
      ["Audio", "Uncompressed WAV, 48 kHz, 16-bit PCM, two channels"],
      ["Volume", "Initial allocation of 1,000 hours; up to 10,000 reported"],
      ["Transcript", "Not included in the current description"],
      ["Samples", "Representative recordings available for evaluation"],
      ["Compliance", "Redacted overview of provenance, consent, de-identification and AI use"],
    ],
    note: "Availability and details are indicative and subject to verification; categories are not yet classified by specialty.",
  },
  {
    id: "ADG_MED_US_001",
    name: "US Doctor–Patient Conversations",
    category: "medical",
    domains: ["Healthcare", "Clinical speech"],
    languages: ["English (US)"],
    qty: "2,000 hours",
    transcript: null,
    text: "Doctor–patient conversation audio from the United States, for clinical speech recognition and ambient documentation models.",
    spec: [
      ["Recording type", "Doctor–patient conversations"],
      ["Region", "United States"],
      ["Volume", "2,000 hours"],
      ["Audio & transcript", "Details on request"],
    ],
    note: "Full specification, samples and compliance documentation shared on request.",
  },

  /* -------------------------------------------------- image */
  {
    id: "ADG_IMG_INF_001",
    name: "Infographic Images",
    category: "image",
    domains: ["Charts & diagrams", "Document understanding"],
    languages: ["—"],
    qty: "200,000 images",
    transcript: null,
    text: "A large collection of infographic images for training and evaluating document understanding, chart reading and vision-language models.",
    spec: [
      ["Data type", "Infographic images"],
      ["Volume", "200,000 images"],
      ["Annotation", "Available as an add-on service"],
      ["Format & licensing", "Details on request"],
    ],
  },
];
