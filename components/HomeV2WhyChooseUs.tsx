"use client";

import Reveal from "./Reveal";
import PillButton from "./PillButton";
import HomeV2TestimonialCard from "./HomeV2TestimonialCard";
import { useT } from "@/components/i18n/LocaleProvider";

// /home-v2 "Why Choose Us": side label + heading/intro/CTA on top, then a
// row of three cards — a headline stat, a photo card, and auto-sliding
// client testimonials.
// Copy comes from Penaxis's real stats, whyUs points and testimonials.

export default function HomeV2WhyChooseUs() {
  const t = useT();
  return (
    <section className="hv2-why" aria-labelledby="hv2-why-title">
      <div className="hv2-why-inner">
        <div className="hv2-why-top">
          <Reveal>
            <p className="hv2-why-label">{t("Why Choose Us")}</p>
          </Reveal>

          <div className="hv2-why-intro">
            <Reveal delay={0.05}>
              <h2 id="hv2-why-title" className="hv2-why-heading">
                {t("We Help Businesses Grow With Clarity And Build What Comes Next")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="hv2-why-copy">
                {t(
                  "Penaxis combines AI, software development, digital strategy, and sales expertise to help businesses operate smarter and grow faster. From websites and CRMs to MVPs and sales pipelines, we focus on outcomes that matter: leads, sales, and measurable growth."
                )}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <PillButton href="/who-we-are" label="Our Approach" />
            </Reveal>
          </div>
        </div>

        <div className="hv2-why-cards">
          {/* 1 — headline stat */}
          <Reveal delay={0} className="hv2-card hv2-card--stat">
            <div>
              <div className="hv2-stat-value">100%</div>
              <div className="hv2-stat-label">{t("Milestones delivered on time")}</div>
            </div>
            <p className="hv2-stat-foot">
              {t(
                "We measure our success by the outcomes we deliver and the confidence our clients have in every launch."
              )}
            </p>
          </Reveal>

          {/* 2 — photo card */}
          <Reveal delay={0.08} className="hv2-card hv2-card--photo">
            <img className="hv2-photo-bg" src="/images/hero/smarter-way-card.webp" alt={t("The Penaxis team working together")} loading="lazy" />
            <div className="hv2-photo-shade" aria-hidden="true" />
            <div className="hv2-photo-text">
              <h3>{t("A smarter way to build and grow")}</h3>
              <p>{t("Strategy, design, technology and growth, delivered by one team.")}</p>
            </div>
          </Reveal>

          {/* 3 — auto-sliding client testimonials */}
          <Reveal delay={0.16} className="hv2-card hv2-card--quote">
            <HomeV2TestimonialCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
