"use client";

import { caseStudies } from "@/lib/data";
import MegaShell from "./MegaShell";
import { FILTER_MODES } from "@/lib/caseStudyFilters";

// Case Studies mega menu: shared MegaShell layout with the 6 latest real
// case studies as thumbnail cards, plus "Explore" filter shortcuts that open
// /case-studies with that parent filter selected.

const LATEST = caseStudies.slice(0, 6);

// Filter shortcuts: each opens /case-studies scrolled to the grid with that
// parent filter (industry / service / tools & technology / region) selected.
const modeHref = (by: string) => `/case-studies?by=${by}#browse`;

export default function CaseStudiesMegaMenu() {
  return (
    <MegaShell
      eyebrow="Case studies"
      title="Work that speaks for itself"
      text="Projects across logistics, healthcare, SaaS, e-commerce and more."
      cta={{ label: "Talk to us", href: "/case-studies#lets-work-together" }}
      sectionLabel="Latest work"
      viewAll={{ label: "All case studies", href: "/case-studies" }}
    >
      <div className="mm-filters">
        <div className="mm-filter-row">
          <span className="mm-filter-label">Explore:</span>
          {FILTER_MODES.map((m) => (
            <a key={m.id} href={modeHref(m.id)} className="svc-tag">
              {m.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mm-grid mm-grid--3">
        {LATEST.map((c) => (
          <a key={c.slug} href={`/case-studies/${c.slug}`} className="mm-work">
            <span className="mm-work-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.bannerImages[0] || c.gridImage || c.image} alt="" loading="lazy" />
            </span>
            <span className="mm-work-tag">{c.industry}</span>
            <span className="mm-work-title">{c.shortTitle}</span>
          </a>
        ))}
      </div>
    </MegaShell>
  );
}
