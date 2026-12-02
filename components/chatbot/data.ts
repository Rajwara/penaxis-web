import { caseStudies, industries, services, slugify } from "@/lib/data";
import { moreIndustries } from "@/lib/industriesMore";
import { SERVICE_TAGS } from "@/lib/serviceTags";
import { INDUSTRY_CHALLENGES } from "@/lib/industryChallenges";
import { contact } from "@/lib/data";
import { translate } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";
import type { ChatbotData } from "./widget";

// Trimmed, real site data for the chatbot (kept small for the browser bundle).
// caseStudies already hides illustrative drafts at launch.
//
// Arabic (lang "ar"): display text (service titles, descriptions, project
// titles/blurbs, industry names, challenges) is translated here. Identifiers
// stay English (slugs, project.industry, industryPages, challenge keys) so
// matching, case-study filter links and the lead email keep working; the
// English service titles ride along as titleEn/includedEn for leads and
// keyword matching. The English output is unchanged.
export function chatbotData(lang: Lang = "en"): ChatbotData {
  const ar = lang === "ar";
  const tr = (s: string) => (ar ? translate("ar", s) : s);
  const pages = [...industries, ...moreIndustries];
  const data: ChatbotData = {
    services: services.map((s) => {
      const included = SERVICE_TAGS[s.slug] ?? [];
      return {
        slug: s.slug,
        title: tr(s.title),
        desc: tr(s.short),
        included: included.map(tr),
        ...(ar ? { titleEn: s.title, includedEn: included } : {}),
      };
    }),
    projects: caseStudies.map((c) => ({
      slug: c.slug,
      title: tr(c.shortTitle),
      desc: tr(c.blurb),
      industry: c.tags[0] ?? "",
      ...(ar ? { industryLabel: tr(c.tags[0] ?? "") } : {}),
      services: c.services,
      illustrative: c.draftStatus === "illustrative",
    })),
    industryPages: Object.fromEntries(pages.map((p) => [slugify(p.title), p.title])),
    challenges: Object.fromEntries(Object.entries(INDUSTRY_CHALLENGES).map(([k, v]) => [k, v.map((c) => tr(c.title))])),
    contact: { email: contact.email, phone: contact.phone },
  };
  if (ar) {
    data.lang = "ar";
    const names = new Set<string>([...pages.map((p) => p.title), ...Object.keys(INDUSTRY_CHALLENGES), ...caseStudies.map((c) => c.tags[0] ?? "")]);
    data.industryNames = Object.fromEntries([...names].filter(Boolean).map((n) => [n, translate("ar", n)]));
  }
  return data;
}
