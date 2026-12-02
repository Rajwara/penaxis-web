"use client";

import { careers } from "@/lib/data";
import { useT, useHref } from "@/components/i18n/LocaleProvider";

// /careers page (below CareersHero): the list of open roles
// (condensed from the team's real LinkedIn postings — see lib/data.ts).
// Each role links to its own /careers/[slug] page, which has the
// application form (sent to the careers inbox via /api/contact).
// Arabic (/ar/careers): text through t() (lib/i18n/ar/careers.ts), links to /ar.

export default function CareersHub() {
  const t = useT();
  const loc = useHref();
  return (
    <>
      <section id="open-roles" className="car-roles car-roles--list" aria-labelledby="car-roles-title">
        <div className="car-roles-inner" data-nav-theme="dark">
          <div className="car-roles-head">
            <div>
              <span className="car-roles-pill">{t("Open roles")}</span>
              <h2 id="car-roles-title" className="car-roles-title">{t("Open roles")}</h2>
            </div>
            <p className="car-roles-note">
              {t("These are the roles we're hiring for right now. Open a role to see the full details and apply for it directly.")}
            </p>
          </div>

          <ul className="car-list">
            {careers.map((role) => {
              const kind = role.type.split(" - ")[0];
              return (
                <li key={role.slug} className="car-row">
                  <a href={loc(`/careers/${role.slug}`)} className="car-row-head">
                    <span className="car-row-text">
                      <span className="car-row-title">{t(role.title)}</span>
                      <span className="car-row-meta">
                        {t(role.location)} &middot; {t(kind)} &middot; {t(role.experience)}
                      </span>
                      <span className="car-row-desc">{t(role.summary)}</span>
                    </span>
                    <span className="car-row-cta">
                      {t("View role")}
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
