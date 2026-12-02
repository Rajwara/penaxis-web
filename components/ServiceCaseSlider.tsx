"use client";

import CardSlider, { type SliderCard } from "./CardSlider";
import { useLang, useT } from "@/components/i18n/LocaleProvider";
import { caseStudies } from "@/lib/data";
import { CASE_STUDY_CAPABILITIES, CASE_STUDY_SHORT_TITLES } from "@/lib/caseStudyCards";
import { CASE_STUDY_SERVICES } from "@/lib/caseStudyFilters";

// Single service page: case studies for this service as a pinned slider
// (same design as the /industries case-study slider). Case studies come from
// the same service mapping as the /case-studies "By service" filter,
// delivered projects first. A service with fewer than 3 mapped projects is
// topped up with other delivered work, and the heading then says "Featured
// work" rather than claiming they were all this service.

type Study = (typeof caseStudies)[number];

const toCard = (c: Study): SliderCard => ({
  key: c.slug,
  href: `/case-studies/${c.slug}`,
  title: CASE_STUDY_SHORT_TITLES[c.slug] ?? c.title,
  blurb: c.blurb,
  image: c.cardImage || c.bannerImages[0] || c.gridImage || c.image,
  highlightTag: c.status === "illustrative" ? "Illustrative" : c.industry,
  tags: (CASE_STUDY_CAPABILITIES[c.slug] ?? []).slice(0, 2),
  metrics: (c.metrics ?? []).slice(0, 2),
});


export default function ServiceCaseSlider({ slug, serviceTitle, subService }: { slug: string; serviceTitle: string; subService?: string }) {
  // caseStudies is already ordered real projects first. On a sub-service
  // page, projects tagged with that sub-service.
  const own = subService
    ? caseStudies.filter((c) => (c.subServices as string[]).includes(subService))
    : caseStudies.filter((c) => (CASE_STUDY_SERVICES[c.slug] ?? []).includes(slug));
  const topUp = own.length >= 3 ? [] : caseStudies.filter((c) => !own.includes(c) && c.status === "delivered").slice(0, 4 - own.length);
  const studies = [...own, ...topUp].slice(0, 8);
  const isOwn = topUp.length === 0;
  const t = useT();
  // Arabic has no lower case: use the translated service name as-is.
  const serviceName = useLang() === "ar" ? t(serviceTitle) : serviceTitle.toLowerCase();

  return (
    <CardSlider
      id="svc-cases-title"
      eyebrow="Case studies"
      title={isOwn ? "Selected projects." : "Featured work."}
      intro={
        isOwn
          ? t("Projects where we brought {service} to life, from strategy to launch.", { service: serviceName })
          : "A selection of projects we have designed, built and delivered for our clients."
      }
      cards={studies.map(toCard)}
      hoverLabel="View case study"
      cta={{ label: "All case studies", href: "/case-studies" }}
      ariaLabel="Case studies"
    />
  );
}
