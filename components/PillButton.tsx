// The "Our Approach" pill button, used for every button on /home-v2 (and
// /home-v3, which recolours it): uppercase label + round icon with a
// diagonal arrow that turns on hover.
//   variant "dark"    black pill, white circle   (on light backgrounds)
//   variant "light"   white pill, black circle   (on dark backgrounds)
//   variant "outline" transparent pill with a border in the text colour
// Pass `href` for a link, or `type` for a <button>.
//
// The components live in ./PillButtonClient ("use client": string labels are
// translated on Arabic pages and internal hrefs point at /ar); this file stays
// server-safe so server components can keep calling pillClass().

export { default, PillInner } from "./PillButtonClient";

// For buttons that need extra attributes (aria-*, tabIndex, onClick on a
// link…): render <PillInner label=… /> inside an element with pillClass(…).
export const pillClass = (variant: "dark" | "light" | "outline" = "dark", extra = "") =>
  `hv2-btn${variant !== "dark" ? ` hv2-btn--${variant}` : ""} ${extra}`.trim();
