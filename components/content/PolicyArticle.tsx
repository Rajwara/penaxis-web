import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentShell from "@/components/content/ContentShell";
import PolicyToc from "@/components/content/PolicyToc";
import { contact } from "@/lib/data";
import { POLICIES, getPolicy, type Inline, type PolicyBlock, type PolicyIcon } from "@/lib/policies";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";
import "@/app/(en)/policies/policies.css";
import "@/components/content/home-v2-theme.css";

// Policy page body (/policies/privacy, /policies/terms): the content-pages
// policy design (grey hero with tabs, key-point cards, sticky contents list,
// numbered sections) with the Penaxis policy text from lib/policies.ts.
// Rendered by /policies/[slug] (English) and /ar/policies/[slug] (Arabic):
// text goes through t(), translated on the server (lib/i18n/ar/content/policies.ts;
// tab names and section titles in lib/i18n/ar/policiesUi.ts for PolicyToc).
// The Arabic page adds a note that the English version prevails.

const ICONS: Record<PolicyIcon, React.ReactNode> = {
  shield: <><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  file: <><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  chart: <><path d="M4 20h16" /><path d="M7 16v-4M12 16V8M17 16v-7" /></>,
};

const PHONE_HREF = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;
const EMAIL_HREF = `mailto:${contact.email}`;

// Arabic: month names in Arabic, Western digits (ar-u-nu-latn), as on the blog.
const date = (iso: string, lang: Lang) => new Date(iso + "T00:00:00Z").toLocaleDateString(lang === "ar" ? "ar-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

type I18n = ReturnType<typeof serverI18n>;

function Runs({ parts, i18n: { t, loc } }: { parts: Inline[]; i18n: I18n }) {
  return (
    <>
      {parts.map((r, k) =>
        typeof r === "string" ? (
          t(r)
        ) : "b" in r ? (
          <strong key={k}>{t(r.b)}</strong>
        ) : "a" in r ? (
          <a key={k} href={loc(r.href)}>
            {t(r.a)}
          </a>
        ) : (
          <br key={k} />
        ),
      )}
    </>
  );
}

function Block({ block, i18n }: { block: PolicyBlock; i18n: I18n }) {
  const { t } = i18n;
  if (typeof block === "string") return <p>{t(block)}</p>;
  if ("p" in block)
    return (
      <p>
        <Runs parts={block.p} i18n={i18n} />
      </p>
    );
  if ("h3" in block) return <h3>{t(block.h3)}</h3>;
  return (
    <ul>
      {block.list.map((li) => (
        <li key={li}>{t(li)}</li>
      ))}
    </ul>
  );
}

export default function PolicyArticle({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
  const i18n = serverI18n(lang);
  const { t, loc } = i18n;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <>
      <Navbar />
      <main>
        <ContentShell>
          <div className="pol">
            <section className="pol-hero">
              <nav className="pol-tabs" aria-label={t("Policies")}>
                {POLICIES.map((p) => (
                  <Link key={p.slug} href={loc(`/policies/${p.slug}`)} className={p.slug === policy.slug ? "on" : undefined} aria-current={p.slug === policy.slug ? "page" : undefined}>
                    {t(p.tab)}
                  </Link>
                ))}
              </nav>
              <span className="pol-label">{t("Policies")}</span>
              <h1>{t(policy.title)}</h1>
              <p className="pol-intro">{t(policy.intro)}</p>
              <span className="pol-updated">{t("Last updated: {date}", { date: date(policy.updated, lang) })}</span>
              {lang === "ar" && (
                <p className="pol-note">
                  {t("This is a translation provided for reference; in the event of any discrepancy, the English version prevails.")}{" "}
                  <a href={`/policies/${policy.slug}`} hrefLang="en">
                    {t("Read the English version")}
                  </a>
                </p>
              )}
            </section>

            {policy.points.length > 0 && (
              <section className="pol-points pol-container" aria-label={t("Key points")}>
                {policy.points.map((pt, i) => (
                  <article className="pol-point" key={pt.title}>
                    <div className="pol-point-top">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONS[pt.icon]}
                      </svg>
                      <b>{String(i + 1).padStart(2, "0")}</b>
                    </div>
                    <h3>{t(pt.title)}</h3>
                    <p>{t(pt.text)}</p>
                  </article>
                ))}
              </section>
            )}

            <div className="pol-body pol-container">
              <aside className="pol-toc">
                <span className="pol-label">{t("On this page")}</span>
                <PolicyToc items={policy.sections.map((s) => ({ id: s.id, title: s.title }))} />
                <div className="pol-help">
                  <b>{t("Need help?")}</b>
                  <p>{t("Email our team or give us a call.")}</p>
                  <a href={EMAIL_HREF}>{contact.email}</a>
                  <a href={PHONE_HREF}>{contact.phone}</a>
                </div>
              </aside>
              <article className="pol-article">
                {policy.lead.length > 0 && (
                  <div className="pol-lead">
                    {policy.lead.map((b, j) => (
                      <Block key={j} block={b} i18n={i18n} />
                    ))}
                  </div>
                )}
                {policy.sections.map((s, i) => (
                  <section className="pol-section" id={s.id} key={s.id}>
                    <span className="pol-num">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h2>{t(s.title)}</h2>
                      {s.body.map((b, j) => (
                        <Block key={j} block={b} i18n={i18n} />
                      ))}
                    </div>
                  </section>
                ))}
              </article>
            </div>
          </div>
        </ContentShell>
      </main>
      <Footer />
    </>
  );
}
