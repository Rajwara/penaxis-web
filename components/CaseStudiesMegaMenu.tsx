"use client";

import { caseStudies } from "@/lib/data";
import MegaShell from "./MegaShell";
import { useT, useHref } from "./i18n/LocaleProvider";
import { FILTER_MODES } from "@/lib/caseStudyFilters";

// Case Studies mega menu: shared MegaShell layout with the 6 latest real
// case studies as thumbnail cards, plus "Explore" filter shortcuts that open
// /case-studies with that parent filter selected.

const LATEST = caseStudies.slice(0, 6);

// Filter shortcuts: each opens /case-studies scrolled to the grid with that
// parent filter (industry / service / tools & technology / region) selected.
const modeHref = (by: string) => `/case-studies?by=${by}#browse`;

export default function CaseStudiesMegaMenu() {
  const t = useT();
  const loc = useHref();
  return (
    <MegaShell
      eyebrow="Case studies"
      title="Work that speaks for itself"
      text="Projects across logistics, healthcare, SaaS, e-commerce and more."
      cta={{ label: "Talk to us", href: "/case-studies#lets-work-together" }}
      sectionLabel="Latest work"
      viewAll={{ label: "All case studies", href: "/case-studies" }}
      introExtra={
        <div className="mm-intro-filters">
          <span className="mm-intro-filters-label">{t("Explore")}</span>
          {FILTER_MODES.map((m) => (
            <a key={m.id} href={loc(modeHref(m.id))} className="mm-intro-filter">
              {t(m.label)}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          ))}
        </div>
      }
    >
      <div className="mm-grid mm-grid--3">
        {LATEST.map((c) => (
          <a key={c.slug} href={loc(`/case-studies/${c.slug}`)} className="mm-work">
            <span className="mm-work-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.bannerImages[0] || c.gridImage || c.image} alt="" loading="lazy" />
            </span>
            <span className="mm-work-tag">{t(c.industry)}</span>
            <span className="mm-work-title">{t(c.shortTitle)}</span>
          </a>
        ))}
      </div>
    </MegaShell>
  );
}
