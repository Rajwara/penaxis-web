// Filters for the /case-studies grid. A "parent" filter (industry, service,
// tools & technology or geographical region) decides which options appear in
// the pill bar.
// Only options that match at least one case study are shown.
import { caseStudies, services } from "./data";

type Study = (typeof caseStudies)[number];
export type FilterMode = "industry" | "service" | "tech" | "region";
export type FilterOption = { id: string; label: string; match: (s: Study) => boolean };

export const FILTER_MODES: { id: FilterMode; label: string }[] = [
  { id: "industry", label: "By industry" },
  { id: "service", label: "By service" },
  { id: "tech", label: "By tools & technology" },
  { id: "region", label: "By geographical region" },
];

// Geographical regions: each case study's client location grouped into a region.
export const REGIONS: { label: string; places: string[] }[] = [
  { label: "Middle East & GCC", places: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Gulf region", "Bahrain", "Oman", "Kuwait"] },
  { label: "Europe", places: ["Germany", "Netherlands", "Denmark", "Portugal", "France", "Sweden", "Georgia", "Spain", "Italy"] },
  { label: "United Kingdom & Ireland", places: ["United Kingdom", "Ireland"] },
  { label: "North America", places: ["United States", "Canada"] },
  { label: "Australia & New Zealand", places: ["Australia", "New Zealand"] },
  { label: "South Asia", places: ["Pakistan", "Bangladesh", "India"] },
];

// Which service(s) each case study delivered (from the case study data).
export const CASE_STUDY_SERVICES: Record<string, string[]> = Object.fromEntries(caseStudies.map((c) => [c.slug, c.services]));

// Tools & technology groups, matched against each case study's tech stack.
const TECH: { label: string; re: RegExp }[] = [
  { label: "AI & LLMs", re: /OpenAI|Claude|Gemini|Llama|LangChain|GPT|Whisper|SageMaker|DeepSeek|Qwen|Gemma|Mistral|CrewAI|Dify/i },
  { label: "AI agents & voice", re: /CrewAI|LangGraph|Vapi|Deepgram|ElevenLabs|Retell|voice agent/i },
  { label: "Automation (n8n, Make, Zapier)", re: /\bn8n\b|\bMake\b|Zapier|UiPath|Power Automate/ },
  { label: "React & Next.js", re: /\bReact\b|Next\.js/ },
  { label: "Mobile apps", re: /React Native|Flutter|Kotlin|Swift|iOS|Android/ },
  { label: "Python, Django & FastAPI", re: /Python|FastAPI|Django/ },
  { label: "Node.js & NestJS", re: /Node\.js|NestJS/ },
  { label: "PostgreSQL", re: /PostgreSQL/ },
  { label: "AWS", re: /\bAWS\b|Amazon/ },
  { label: "Azure & Microsoft", re: /Azure|Microsoft|Power BI|Dynamics/ },
  { label: "Google Cloud & Firebase", re: /Google Cloud|Firebase|Cloud Run/ },
  { label: "CRM (Salesforce, HubSpot, Zoho)", re: /Salesforce|HubSpot|Zoho|Monday\.com|Pipedrive/ },
  { label: "WhatsApp & messaging", re: /WhatsApp|Twilio|SMS gateway/ },
  { label: "Stripe & payments", re: /Stripe|Checkout\.com|PayPal|Moyasar|payment gateway/i },
  { label: "Shopify", re: /Shopify/ },
  { label: "WordPress & Webflow", re: /WordPress|Webflow/ },
  { label: "SEO & analytics", re: /Google Analytics|Search Console|Semrush|Ahrefs|Looker Studio/ },
  { label: "3D & WebGL", re: /Three\.js|WebGL|Blender|React Three Fiber/ },
];

const stackText = (s: Study) => [...s.technologies, ...s.techStack.map((g) => g.items)].join(" · ");

const keep = (opts: FilterOption[]) => opts.filter((o) => caseStudies.some(o.match));

// Industries: the ones our case studies are tagged with, most projects first.
const industryCounts = new Map<string, number>();
caseStudies.forEach((s) => s.tags.forEach((t) => industryCounts.set(t, (industryCounts.get(t) ?? 0) + 1)));
const INDUSTRY_OPTIONS: FilterOption[] = [...industryCounts.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([t]) => ({ id: t, label: t, match: (s) => s.tags.includes(t) }));

const SERVICE_OPTIONS: FilterOption[] = keep(
  services.map((sv) => ({ id: sv.slug, label: sv.title, match: (s) => (CASE_STUDY_SERVICES[s.slug] ?? []).includes(sv.slug) }))
);

const TECH_OPTIONS: FilterOption[] = keep(TECH.map((t) => ({ id: t.label, label: t.label, match: (s) => t.re.test(stackText(s)) })));

const REGION_OPTIONS: FilterOption[] = keep(REGIONS.map((r) => ({ id: r.label, label: r.label, match: (s) => r.places.includes(s.region) })));

export const FILTER_OPTIONS: Record<FilterMode, FilterOption[]> = {
  industry: INDUSTRY_OPTIONS,
  service: SERVICE_OPTIONS,
  tech: TECH_OPTIONS,
  region: REGION_OPTIONS,
};
