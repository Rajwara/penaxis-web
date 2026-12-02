import { careers, pressLogos } from "@/lib/data";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";
import Reveal from "./Reveal";
import PillButton from "./PillButton";

// Careers page hero, built from a supplied reference layout: centred eyebrow,
// big two-tone headline with an inline icon tile, intro line, then a dark
// "life at Penaxis" card beside a team photo with two stat cards, and a row
// of client logos. Uses Penaxis purple (#6A449A) as the accent and only
// real figures from lib/data.ts (team size, open roles, offices).
// Rendered on the server by /careers (English) and /ar/careers (Arabic):
// text goes through t(); RTL fixes (mirrored arrows) in app/rtl/careers.css.

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7c3 5 8 6 14 4" />
      <path d="m15 7 3 4-4 2" />
    </svg>
  );
}

function UpArrow() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}

export default function CareersHero({ lang = "en" }: { lang?: Lang }) {
  const { t, loc } = serverI18n(lang);
  const openRoles = careers.length;
  const logos = [...pressLogos, ...pressLogos];

  return (
    <section className="crh" aria-labelledby="crh-title">
      <div className="crh-inner">
        <Reveal>
          <p className="crh-eyebrow">
            <ArrowIcon className="crh-eyebrow-icon" />
            {t("Careers at Penaxis")}
          </p>
          <h1 id="crh-title" className="crh-title">
            <span className="crh-line">{t("Your Next Best")}</span>
            <span className="crh-line">
              {t("Career")}
              <a className="crh-tile" href={loc("/careers#open-roles")} aria-label={t("See open roles")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <span className="crh-muted">{t("Move")}</span>
            </span>
            <span className="crh-line crh-muted">{t("Starts Here")}</span>
          </h1>
          <p className="crh-intro">
            {t("Join a small, hands-on team across Pakistan, the UAE and beyond, building AI-powered products, software and growth systems for real clients.")}
          </p>
        </Reveal>

        <div className="crh-grid">
          {/* Dark card */}
          <Reveal delay={0.05} className="crh-dark">
            <p className="crh-label">
              <ArrowIcon className="crh-label-icon" />
              {t("Life at Penaxis")}
            </p>
            <h2 className="crh-dark-title">
              {t("People first.")}
              <br />
              <span className="crh-dark-muted">{t("Always.")}</span>
            </h2>
            <p className="crh-dark-text">
              {t("We work in small teams with real ownership: strategy, design, engineering and growth side by side, with AI and modern tools built into how we deliver every project.")}
            </p>
            <div className="crh-btns">
              <PillButton href="#open-roles" label="See open roles" variant="light" />
              <PillButton href="/who-we-are" label="About us" variant="outline" />
            </div>
          </Reveal>

          {/* Photo card with stats */}
          <Reveal delay={0.1} className="crh-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="crh-photo-img" src="/images/hero/careers-hero.webp" alt={t("Sitara from the Penaxis team")} />
            <div className="crh-stats">
              <div className="crh-stat">
                <div className="crh-stat-value">
                  20<span>+</span>
                </div>
                <div className="crh-stat-label">{t("Passionate professionals")}</div>
                <div className="crh-stat-chip">
                  <UpArrow /> {t("Lahore & Dubai offices")}
                </div>
              </div>
              <div className="crh-stat">
                <div className="crh-stat-value">
                  {openRoles}
                  <span>{t(" roles")}</span>
                </div>
                <div className="crh-stat-label">{t("Open right now")}</div>
                <div className="crh-stat-chip">
                  <UpArrow /> {t("Full-time, on-site")}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="crh-logos" aria-label={t("Clients our team works with")}>
          <ul className="crh-logos-track">
            {logos.map((l, i) => (
              <li key={i} aria-hidden={i >= pressLogos.length}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={i < pressLogos.length ? l.alt : ""} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
