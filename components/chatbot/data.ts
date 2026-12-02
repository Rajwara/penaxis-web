import { caseStudies, industries, services, slugify } from "@/lib/data";
import { moreIndustries } from "@/lib/industriesMore";
import { SERVICE_TAGS } from "@/lib/serviceTags";
import { INDUSTRY_CHALLENGES } from "@/lib/industryChallenges";
import { contact } from "@/lib/data";
import type { ChatbotData } from "./widget";

// Trimmed, real site data for the chatbot (kept small for the browser bundle).
// caseStudies already hides illustrative drafts at launch.
export function chatbotData(lang: "en" | "ar" = "en"): ChatbotData {
  void lang; // Arabic chatbot copy: see widget.ts
  const pages = [...industries, ...moreIndustries];
  return {
    services: services.map((s) => ({ slug: s.slug, title: s.title, desc: s.short, included: SERVICE_TAGS[s.slug] ?? [] })),
    projects: caseStudies.map((c) => ({
      slug: c.slug,
      title: c.shortTitle,
      desc: c.blurb,
      industry: c.tags[0] ?? "",
      services: c.services,
      illustrative: c.draftStatus === "illustrative",
    })),
    industryPages: Object.fromEntries(pages.map((p) => [slugify(p.title), p.title])),
    challenges: Object.fromEntries(Object.entries(INDUSTRY_CHALLENGES).map(([k, v]) => [k, v.map((c) => c.title)])),
    contact: { email: contact.email, phone: contact.phone },
  };
}
