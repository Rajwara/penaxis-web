"use client";

import Link from "@/components/i18n/LocaleLink";
import type { ReactNode } from "react";
import { useHref, useT } from "@/components/i18n/LocaleProvider";

// Hero banner from the supplied neuro-home4 layout: dark 6-tile image
// collage with a centred title, intro, frosted "describe what you want to
// build" bar and chip links. Used on /industries and every single industry
// page. Wrap-free: brings its own .nx scope. Styles: .nx-* in globals.css.
// Collage images: Penaxis uploads (public/images/industries-page/hero-1..7).

const CDN = "https://8ded8880.delivery.rocketcdn.me/themes/neuros/wp-content/uploads/";
export const NX_IMG = {
  t1: "/images/industries-page/hero-1.webp",
  t2a: "/images/industries-page/hero-2.webp",
  t2b: "/images/industries-page/hero-3.webp",
  t3: "/images/industries-page/hero-4.webp",
  t4: "/images/industries-page/hero-5.webp",
  t5: "/images/industries-page/hero-6.webp",
  t6: "/images/industries-page/hero-7.webp",
  aboutBg: CDN + "2024/03/Vector.png",
  aboutShape: CDN + "2024/03/2.png",
  waves: CDN + "2024/04/home-4-bg-1.png",
  dashboard: CDN + "2024/04/Dashboard-min-1-1024x994.png",
  cta: CDN + "2024/02/service-video-poster.jpg",
};

type Props = {
  eyebrow?: string;
  title: ReactNode;
  search?: ReactNode; // replaces the default "describe what you want to build" bar
  text: string;
  chipsLabel?: string;
  chips: { label: string; href: string }[];
};

/** Translated text for server pages that pass JSX (e.g. a title with a <br />). */
export function NxT({ k }: { k: string }) {
  const t = useT();
  return <>{t(k)}</>;
}

export default function NxHero({ eyebrow, title, text, search, chipsLabel = "Popular services:", chips }: Props) {
  const t = useT();
  const loc = useHref();
  return (
    <section className="nx-hero" data-nav-theme="dark">
      <div className="nx-collage" aria-hidden="true">
        {/* eslint-disable @next/next/no-img-element */}
        <div className="nx-tile nx-t1"><img src={NX_IMG.t1} alt="" /></div>
        <div className="nx-t2 nx-stack">
          <div className="nx-tile"><img src={NX_IMG.t2a} alt="" /></div>
          <div className="nx-tile"><img src={NX_IMG.t2b} alt="" /></div>
        </div>
        <div className="nx-tile nx-t3"><img src={NX_IMG.t3} alt="" /></div>
        <div className="nx-tile nx-t4"><img src={NX_IMG.t4} alt="" /></div>
        <div className="nx-tile nx-t5"><img src={NX_IMG.t5} alt="" /></div>
        <div className="nx-tile nx-t6"><img src={NX_IMG.t6} alt="" /></div>
        {/* eslint-enable @next/next/no-img-element */}
      </div>
      <div className="nx-hero-content">
        {eyebrow && <span className="nx-label nx-hero-eyebrow">{t(eyebrow)}</span>}
        <h1 className="nx-h1">{typeof title === "string" ? t(title) : title}</h1>
        <p>{t(text)}</p>
        {search ?? (
          <form className="nx-prompt" action={loc("/contact-us")} method="get">
            <input type="text" name="project" placeholder={t("Describe what you want to build")} aria-label={t("Describe what you want to build")} />
            <button type="submit">{t("➚ Get started")}</button>
          </form>
        )}
        <div className="nx-queries">
          <span>{t(chipsLabel)}</span>
          {chips.map((c) => (
            <Link key={c.label} href={c.href}>{t(c.label)}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}
