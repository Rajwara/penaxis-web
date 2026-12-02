"use client";

import Link from "@/components/i18n/LocaleLink";
import { caseStudies } from "@/lib/data";
import { REGIONS } from "@/lib/caseStudyFilters";
import { useT } from "@/components/i18n/LocaleProvider";

// Geographical coverage (on /industries and /case-studies): the regions we
// work in, with our offices / regional growth partners and the number of
// case studies from each region. Counts come from the case study data, so
// at launch (illustrative drafts hidden) they only count real projects.
// Each region links to /case-studies filtered by that region.

const PRESENCE: Record<string, string> = {
  "South Asia": "Head office in Lahore, Pakistan",
  "Middle East & GCC": "Office in Dubai, UAE",
  Europe: "Regional growth partners in Germany, Portugal and Georgia",
  "North America": "Regional growth partner for North America",
};

// linkTo "industries": cards filter the /industries showcase (same page) by
// region; default: cards open /case-studies filtered by region.
export default function GeoCoverage({ title = "Working across borders.", linkTo = "case-studies" }: { title?: string; linkTo?: "case-studies" | "industries" }) {
  const t = useT();
  const regions = REGIONS.map((r) => {
    const projects = caseStudies.filter((c) => r.places.includes(c.region));
    const countries = [...new Set(projects.map((c) => c.region))].filter((c) => c !== "Gulf region");
    return { ...r, count: projects.length, countries, presence: PRESENCE[r.label] };
  }).filter((r) => r.count > 0 || r.presence);
  const countryTotal = new Set(caseStudies.map((c) => c.region).filter((c) => c !== "Gulf region")).size;

  return (
    <section className="geo" data-nav-theme="dark" aria-labelledby="geo-title">
      <div className="geo-inner">
        <div className="geo-head">
          <div>
            <span className="geo-eyebrow">{t("Geographical coverage")}</span>
            <h2 id="geo-title" className="geo-title">{t(title)}</h2>
          </div>
          <div className="geo-side">
            <p className="geo-intro">
              {t(
                "From our offices in Lahore and Dubai and our regional growth partners in Europe and North America, we work with clients across {regions} regions and {countries} countries.",
                { regions: regions.length, countries: countryTotal }
              )}
            </p>
            <div className="geo-stats">
              <span><b>{regions.length}</b> {t("regions")}</span>
              <span><b>{countryTotal}</b> {t("countries")}</span>
              <span><b>2</b> {t("offices")}</span>
            </div>
          </div>
        </div>

        <div className="geo-grid">
          {regions.map((r) => (
            <Link
              key={r.label}
              href={linkTo === "industries" ? `/industries?region=${encodeURIComponent(r.label)}#all-industries` : `/case-studies?by=region&filter=${encodeURIComponent(r.label)}#browse`}
              data-region={linkTo === "industries" ? r.label : undefined}
              className="geo-card"
              onClick={linkTo === "industries" ? undefined : (e) => {
                // Already on /case-studies: switch the grid's filter in place.
                if (window.location.pathname !== "/case-studies") return;
                e.preventDefault();
                window.history.pushState(null, "", `/case-studies?by=region&filter=${encodeURIComponent(r.label)}#browse`);
                window.dispatchEvent(new Event("csv2:filter"));
              }}
            >
              <span className="geo-card-top">
                <span className="geo-pin" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                </span>
                <span className="geo-count"><b>{r.count}</b> {t(r.count === 1 ? "project" : "projects")}</span>
              </span>
              <span className="geo-name">{t(r.label)}</span>
              {r.presence && <span className="geo-presence">{t(r.presence)}</span>}
              {r.countries.length > 0 && <span className="geo-countries">{r.countries.map((c) => t(c)).join(" · ")}</span>}
              <span className="geo-link">
                {t(linkTo === "industries" ? "View industries" : "View projects")}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
