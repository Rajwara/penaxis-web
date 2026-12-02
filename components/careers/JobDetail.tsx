import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobApplyForm from "@/components/JobApplyForm";
import { careers } from "@/lib/data";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";
import { jobText } from "./jobText";

// Single job page, from the supplied single-job template: job details on the
// left (3/5), a sticky application form on the right (2/5). Content comes
// from `careers` in lib/data.ts. Sections only show what the data has:
// "Good to have" requirements are listed under "Nice to have" (./jobText);
// the role's note is shown as "Good to know".
// Rendered by /careers/[slug] (English) and /ar/careers/[slug] (Arabic): text
// goes through t(), translated on the server (lib/i18n/ar/content/careers.ts).
// The form gets the English title (submissions stay English).

export default function JobDetail({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
  const { t, loc } = serverI18n(lang);
  const role = careers.find((c) => c.slug === slug);
  if (!role) notFound();

  const { required, nice, kind, hours } = jobText(role);

  return (
    <>
      <Navbar />
      <main className="job-page">
        <div className="job-container">
          <div className="job-grid">
            <div className="job-main">
              <a href={loc("/careers#open-roles")} className="job-back">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                {t("Back to all jobs")}
              </a>

              <h1 className="job-title">{t(role.title)}</h1>

              <div className="job-meta">
                <span className="item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                  {t(role.location)}
                </span>
                <span className="sep" />
                <span className="item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  {hours ? `${t(kind)} · ${t(hours)}` : t(kind)}
                </span>
              </div>

              <div className="job-chips">
                <span className="job-chip">{t(role.department)}</span>
                <span className="job-chip">{t(role.experience)}</span>
                <span className="job-chip">{t(kind)}</span>
              </div>

              <div className="job-content">
                <section>
                  <h2>{t("About the role")}</h2>
                  <p className="job-lead">{t(role.summary)}</p>
                  {role.about?.map((para) => (
                    <p key={para}>{t(para)}</p>
                  ))}
                </section>
                {role.responsibilities && (
                  <section>
                    <h2>{t("What you'll do")}</h2>
                    <ul>
                      {role.responsibilities.map((r) => (
                        <li key={r}>{t(r)}</li>
                      ))}
                    </ul>
                  </section>
                )}
                <section>
                  <h2>{t("Requirements")}</h2>
                  <ul>
                    {required.map((r) => (
                      <li key={r}>{t(r)}</li>
                    ))}
                  </ul>
                </section>
                {nice.length > 0 && (
                  <section>
                    <h2>{t("Nice to have")}</h2>
                    <ul>
                      {nice.map((r) => (
                        <li key={r}>{t(r)}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {role.success && (
                  <section>
                    <h2>{t("What success looks like")}</h2>
                    <p>{t(role.success)}</p>
                  </section>
                )}
                {role.offer && (
                  <section>
                    <h2>{t("What we offer")}</h2>
                    <ul>
                      {role.offer.map((o) => (
                        <li key={o}>{t(o)}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {role.note && (
                  <section>
                    <h2>{t("Good to know")}</h2>
                    <p>{t(role.note)}</p>
                  </section>
                )}
              </div>
            </div>

            <aside className="job-aside">
              <div className="job-sticky">
                <JobApplyForm roleTitle={role.title} />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
