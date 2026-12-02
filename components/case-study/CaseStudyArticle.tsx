import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailLayout, { DetailArticle, DetailGallery, DetailH2, DetailList, DetailNav, DetailP } from "@/components/detail/DetailLayout";
import Link from "next/link";
import { caseStudies, services, slugify } from "@/lib/data";
import CaseStudyStats from "@/components/case-study/CaseStudyStats";
import TechStackTable from "@/components/case-study/TechStackTable";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";

// Single case study in the supplied portfolio-single design (shared
// DetailLayout, also used by blog posts and industries). Order: title ->
// facts (industries, services, built with: as tags) -> hero in a browser
// mockup -> project overview + stats counter -> gallery -> what we built ->
// AI in this project -> tech stack -> impact -> prev/next.
// Content: lib/caseStudies.ts (case study repository, anonymised). Illustrative
// drafts carry a visible notice and are hidden automatically at launch.
// Rendered by /case-studies/[slug] (English) and /ar/case-studies/[slug]
// (Arabic): every text goes through t(), translated on the server.

export default function CaseStudyArticle({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
  const { t, loc } = serverI18n(lang);
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();

  const n = caseStudies.length;
  const prev = caseStudies[(index - 1 + n) % n];
  const next = caseStudies[(index + 1) % n];
  const imgs = study.bannerImages ?? [];
  // Designer hero (public/images/case-studies/hero/px-0xx.webp) when one exists.
  const heroFile = `/images/case-studies/hero/${study.id.toLowerCase()}.webp`;
  const hasHero = fs.existsSync(path.join(process.cwd(), "public", heroFile));
  const hero = hasHero ? heroFile : imgs[0] || study.gridImage || study.image;
  const thumb = (c: (typeof caseStudies)[number]) => c.gridImage || c.image;
  const stack = study.technologies.slice(0, 3);
  const svc = study.services
    .map((id) => services.find((x) => x.slug === id))
    .filter((x): x is (typeof services)[number] => !!x);
  const ai = study.ai;
  const facts: { label: string; tags: { text: string; href?: string }[] }[] = [
    { label: t(study.tags.length > 1 ? "Industries" : "Industry"), tags: study.tags.map((tag) => ({ text: t(tag), href: loc(`/industries/${slugify(tag)}`) })) },
    ...(svc.length ? [{ label: t(svc.length > 1 ? "Services" : "Service"), tags: svc.map((x) => ({ text: t(x.title), href: loc(`/services/${x.slug}`) })) }] : []),
    ...(stack?.length ? [{ label: t("Built with"), tags: stack.map((x) => ({ text: x })) }] : []),
    { label: t("Client"), tags: [{ text: t(study.clientType) }, ...(study.region ? [{ text: t(study.region) }] : [])] },
  ];

  return (
    <>
      <Navbar />
      <main>
        <DetailLayout eyebrow={t("Case study")} title={t(study.title)}>
          <div className="csx-facts pd-reveal" style={{ ["--cols" as string]: facts.length } as React.CSSProperties}>
            {facts.map((f) => (
              <div key={f.label} className="csx-fact">
                <div className="pd-meta-label">{f.label}:</div>
                <div className="csx-fact-tags">
                  {f.tags.map((t) =>
                    t.href ? (
                      <Link key={t.text} href={t.href} className="csx-tag is-link">{t.text}</Link>
                    ) : (
                      <span key={t.text} className="csx-tag">{t.text}</span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          {study.draftStatus === "illustrative" && (
            <p className="csx-draft-note pd-reveal">
              <strong>{t("Illustrative example.")}</strong>{" "}
              {t("A research-based example of a project in this industry, not a delivered Penaxis client project.")}
            </p>
          )}
          {study.draftStatus === "proposal" && (
            <p className="csx-draft-note pd-reveal">
              <strong>{t("Proposal stage.")}</strong> {t("This engagement has been proposed; delivery is not yet confirmed.")}
            </p>
          )}

          {/* Hero image presented in a browser-window mockup */}
          <div className="csx-mockup pd-reveal">
            <div className="csx-mockup-window">
              <div className="csx-mockup-bar" aria-hidden="true">
                <span className="csx-mockup-dots"><i /><i /><i /></span>
                <span className="csx-mockup-url">penaxis.com/case-studies/{study.slug}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero} alt={t(study.title)} />
            </div>
          </div>

          <DetailArticle>
            <DetailH2>{t("Project overview")}</DetailH2>
            <DetailP>{t(study.overview)}</DetailP>
            {study.challenge && <DetailP>{t(study.challenge)}</DetailP>}
            {study.metrics?.length ? <CaseStudyStats metrics={study.metrics} /> : null}

            <DetailGallery images={imgs.slice(1, 3).map((src) => ({ src }))} />

            <DetailH2>{t("What we built")}</DetailH2>
            <DetailP>{t(study.solutionIntro)}</DetailP>
            <DetailList items={study.solutionPoints.map((x) => t(x))} />
            {study.solutionNote && <DetailP>{t(study.solutionNote)}</DetailP>}

            {ai ? (
              <section className="csx-ai pd-reveal" aria-labelledby="csx-ai-title">
                <span className="csx-ai-label">{t(ai.kind === "built" ? "AI in this project" : "AI-ready")}</span>
                <h2 id="csx-ai-title" className="pd-display csx-ai-title">
                  {t(ai.kind === "built" ? "AI in this project" : "Where AI fits next")}
                </h2>
                <p className="csx-ai-intro">{t(ai.intro)}</p>
                <div className="csx-ai-grid">
                  {ai.points.map((pt, i) => (
                    <div key={pt.title} className="csx-ai-card">
                      <span className="csx-ai-num">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{t(pt.title)}</h3>
                      <p>{t(pt.text)}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {study.techStack?.length ? (
              <>
                <DetailH2>{t("Tech stack")}</DetailH2>
                <TechStackTable label={t("Tech stack")} groups={study.techStack.map((g) => ({ label: t(g.label), items: g.items, display: t(g.items) }))} />
              </>
            ) : null}

            <DetailH2>{t("The impact")}</DetailH2>
            <DetailP>{t(study.impactIntro)}</DetailP>
            <DetailList items={study.impactPoints.map((x) => t(x))} />
            {study.impactNote && <DetailP>{t(study.impactNote)}</DetailP>}
          </DetailArticle>

          <DetailNav
            lang={lang}
            prev={{ href: loc(`/case-studies/${prev.slug}`), title: t(prev.title), image: thumb(prev) }}
            next={{ href: loc(`/case-studies/${next.slug}`), title: t(next.title), image: thumb(next) }}
          />
        </DetailLayout>
      </main>
      <Footer />
    </>
  );
}
