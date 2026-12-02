"use client";

import { useEffect, useRef } from "react";
import "@fontsource-variable/big-shoulders/opsz.css";
import "@fontsource-variable/wix-madefor-display/index.css";
import PillButton from "@/components/PillButton";
import { useHref, useLang, useT } from "@/components/i18n/LocaleProvider";
import { animUnits } from "@/lib/i18n/split";

// About page "Why choose us", ported as-is from the supplied
// why-choose-us-section template: animated eyebrow, scroll-scrubbed title,
// rolling-label button, lead text, two big stats sliding in from the left,
// and a round image with a spinning text badge sliding in from the right.
// Penaxis facts instead of the template's (stats from lib/data.ts `stats`),
// Penaxis mark in the badge, purple accent.


const MEDIA_IMG = "/images/who-we-are/why-choose-us.webp"; // already purple-graded, so no extra blend
const TITLE = "Growth powered by AI & technology";
const BADGE = "STRATEGY • DESIGN • TECHNOLOGY • GROWTH •";

const STATS = [
  { num: "50+", label: "Platforms launched", text: "Websites, platforms and CRMs shipped for clients across 12+ industries." },
  { num: "100%", label: "Milestones on time", text: "Clear scopes, fast feedback and delivery you can plan around." },
];

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function BtnArrow() {
  return (
    <span className="wc-btn-icon">
      <svg fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M18.256 23.076l-.944-.959 5.451-5.451H6.666v-1.333h16.097l-5.451-5.451.944-.959 7.077 7.077z" />
      </svg>
    </span>
  );
}

export default function AboutWhyChoose() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const t = useT();
  const lang = useLang();
  const loc = useHref();
  const title = t(TITLE);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("wc-js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-wc-anim]"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -15% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const chars = Array.from(titleRef.current?.querySelectorAll<HTMLElement>(".c") ?? []);
    let cur = 0;
    let raf = 0;
    const tick = () => {
      const t = titleRef.current;
      if (t && chars.length) {
        const vh = window.innerHeight;
        const b = t.getBoundingClientRect();
        const target = reduce ? 1 : clamp((vh * 0.85 - b.top) / (vh * 0.45 + b.height));
        cur += (target - cur) * 0.12;
        const n = chars.length, d = 0.2662, s = 0.05324, tt = cur * (d + (n - 1) * s);
        for (let i = 0; i < n; i++) {
          const p = clamp((tt - i * s) / d);
          chars[i].style.opacity = String(0.3 + 0.7 * p);
          chars[i].style.transform = `translateX(${(10 * (1 - p)).toFixed(2)}px)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={rootRef} className="wc-section" aria-labelledby="wc-title">
      <div className="wc-container">
        <div className="wc-head-split">
          <div className="wc-head">
            <div className="wc-sub" data-wc-anim>
              <span className="wc-sub-dot is-start" />
              <span className="wc-sub-mask">
                <span className="wc-sub-track">
                  <span>{t("Why choose us")}</span>
                  <span className="wc-sub-dot is-end" />
                </span>
              </span>
            </div>
            <h2 ref={titleRef} id="wc-title" className="wc-title" aria-label={title}>
              {title.split(" ").map((w, wi) => (
                <span key={wi}>
                  {wi > 0 && " "}
                  <span className="w" aria-hidden="true">
                    {animUnits(w, lang).map((ch, ci) => (
                      <span key={ci} className="c">
                        {ch}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <PillButton href={loc("/careers")} label={t("Join us now")} className="wc-cta" />
        </div>

        <div className="wc-grid" data-wc-anim>
          <div>
            <p className="wc-lead">
              {t("Penaxis combines AI, software development, digital strategy and sales expertise to help businesses operate smarter, win trust and grow faster.")}
            </p>
            <div className="wc-stats">
              {STATS.map((s) => (
                <div key={s.label} className="wc-stat">
                  <div className="wc-stat-num">{s.num}</div>
                  <div className="wc-stat-label">{t(s.label)}</div>
                  <p>{t(s.text)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="wc-media is-graded">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA_IMG} alt="" loading="lazy" />
            <div className="wc-badge">
              <div className="wc-badge-ring">
                <svg viewBox="0 0 160 160" fill="currentColor" role="img" aria-label={t("Strategy, design, technology, growth")}>
                  <defs>
                    <path id="wc-badge-path" d="M80 80 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0" />
                  </defs>
                  <text fontSize={lang === "ar" ? 17 : 13} fontWeight="600" letterSpacing="3">
                    {/* Arabic: stretch whole glyphs (not the gaps) so joined letters stay joined */}
                    <textPath href="#wc-badge-path" textLength="382" lengthAdjust={lang === "ar" ? "spacingAndGlyphs" : undefined}>
                      {t(BADGE)}
                    </textPath>
                  </text>
                </svg>
              </div>
              <div className="wc-badge-icon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo/penaxis-mark.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
