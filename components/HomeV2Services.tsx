"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { services } from "@/lib/data";
import PillButton from "./PillButton";
import { useHref, useLang, useT } from "@/components/i18n/LocaleProvider";
import { animUnits } from "@/lib/i18n/split";
// Same fonts as the supplied section (self-hosted, used only here).
import "@fontsource-variable/big-shoulders/opsz.css";
import "@fontsource-variable/wix-madefor-display/index.css";

// /home-v2 services list. Ported from a client-supplied "Creative Portfolio"
// section (static HTML/CSS/JS) and filled with Penaxis's real services data:
// dark inset panel, animated eyebrow + top rule, letter-by-letter heading
// reveal, and a list of rows where the hovered row "opens" its image,
// brightens its number and fills its arrow.
// Fonts, font sizes and colours match the supplied section exactly.

const HEADING = "Services Built For Growth";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M18.256 23.076l-0.944-0.959 5.451-5.451h-16.097v-1.333h16.097l-5.451-5.451 0.944-0.959 7.077 7.077-7.077 7.077z" />
    </svg>
  );
}

export default function HomeV2Services() {
  const t = useT();
  const lang = useLang();
  const loc = useHref();
  const heading = t(HEADING);
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // Rows' "scrolled into view" state lives in React (not a manually added
  // class) so re-rendering on hover can't wipe it and replay the reveal.
  const [rowsVisible, setRowsVisible] = useState<boolean[]>(() => services.map(() => false));

  // Scroll-in animations: add .in-view once each target enters the viewport.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("hv2s-js");
    const targets = root.querySelectorAll("[data-anim]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("in-view"));
      setRowsVisible(services.map(() => true));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const row = (e.target as HTMLElement).dataset.row;
          if (row !== undefined) {
            const idx = Number(row);
            setRowsVisible((prev) => (prev[idx] ? prev : prev.map((v, k) => (k === idx ? true : v))));
          } else {
            e.target.classList.add("in-view");
          }
          io.unobserve(e.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  let letterIndex = 0;

  return (
    <section ref={rootRef} className="hv2s-wrap" data-nav-theme="dark" aria-labelledby="hv2s-title">
      <div className="hv2s-inner">
        <div className="hv2s-container">
          {/* Top bar: eyebrow + "View all services" */}
          <div className="hv2s-top">
            <div className="hv2s-sub" data-anim>
              <span className="hv2s-dot is-start" />
              <span className="hv2s-sub-mask">
                <span className="hv2s-sub-track">
                  <span>{t("Our Services")}</span>
                  <span className="hv2s-dot is-end" />
                </span>
              </span>
            </div>

            <PillButton href="/services" label="View all services" variant="light" />

            <div className="hv2s-top-line" data-anim aria-hidden="true" />
          </div>

          {/* Heading + description */}
          <div className="hv2s-head">
            <h2 id="hv2s-title" className="hv2s-heading" data-anim aria-label={heading}>
              {heading.split(" ").map((word, w) => (
                <Fragment key={w}>
                  {w > 0 && " "}
                  <span className="hv2s-word" aria-hidden="true">
                    {animUnits(word, lang).map((ch, c) => (
                      <span key={c} className="hv2s-letter" style={{ ["--i" as string]: letterIndex++ }}>
                        {ch}
                      </span>
                    ))}
                  </span>
                </Fragment>
              ))}
            </h2>
            <p className="hv2s-desc" data-anim>
              {t("From AI-powered MVPs to fractional sales support, everything you need to launch, scale and grow, under one team.")}
            </p>
          </div>

          {/* Service rows */}
          <div className="hv2s-list">
            {services.map((s, i) => {
              // Max two tags per row, as in the supplied design.
              const shown = s.pillars.slice(0, 2).map((p) => p.title);
              return (
                <a
                  key={s.slug}
                  href={loc(`/services/${s.slug}`)}
                  className={`hv2s-row${active === i ? " is-active" : ""}${rowsVisible[i] ? " in-view" : ""}`}
                  style={{ ["--d" as string]: `${i * 0.08}s` }}
                  // Same as the zip: the hovered/focused row becomes active
                  // immediately and stays active until another row is hovered.
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-anim
                  data-row={i}
                >
                  <div className="hv2s-media">
                    <img className="hv2s-img" src={s.listImage ?? s.heroImage} alt="" />
                  </div>
                  <div className="hv2s-body">
                    <div className="hv2s-info">
                      <div className="hv2s-num">{s.number}</div>
                      <h3 className="hv2s-title">{t(s.title)}</h3>
                    </div>
                    <div className="hv2s-bottom">
                      <span className="hv2s-arrow">
                        <Arrow className="hv2s-arrow-icon" />
                      </span>
                      <div className="hv2s-tags">
                        {shown.map((x) => (
                          <span key={x} className="hv2s-tag">
                            {t(x)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
