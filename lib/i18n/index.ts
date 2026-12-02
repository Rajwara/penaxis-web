// Arabic / English support.
//
// English is the source language and stays at the existing URLs. The Arabic
// site lives under /ar and is rendered by the same components inside a
// right-to-left layout (app/(ar)/ar/layout.tsx).
//
// Translations are keyed by the English text itself: t("Get in touch") looks
// the string up in the Arabic dictionary and falls back to the English when
// there is no entry, so an untranslated string never breaks a page. Strings
// with values use {name} placeholders: t("Services for {industry}", { industry }).

export type Lang = "en" | "ar";
export const LANGS: Lang[] = ["en", "ar"];

export type Vars = Record<string, string | number>;

const fill = (s: string, vars?: Vars) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

export type Dict = Record<string, string>;

/**
 * Translate English text with a dictionary (no dictionary = English).
 * Client components use useT() from components/i18n/LocaleProvider, which gets
 * the Arabic dictionary from the Arabic layout only, so English pages never
 * download it. Server code imports the dictionary from lib/i18n/server.
 */
export function translateWith(dict: Dict | null | undefined, text: string | undefined | null, vars?: Vars): string {
  if (text == null) return "";
  if (!dict || text === "") return fill(text, vars);
  const hit = dict[text] ?? dict[text.trim()];
  return fill(hit ?? text, vars);
}

// Pages that exist in Arabic. Links from Arabic pages to these go to /ar/...;
// links to anything else (careers, policies, single industry pages for now)
// keep the English URL.
const AR_EXACT = new Set(["/", "/services", "/industries", "/who-we-are", "/game-changers", "/contact-us", "/faqs", "/case-studies", "/blog"]);
const AR_PREFIXES = ["/services/", "/case-studies/", "/blog/"]; // includes /services/<service>/<sub-service>

const splitHref = (href: string) => {
  const m = href.match(/^([^?#]*)(.*)$/);
  return { path: m?.[1] ?? href, rest: m?.[2] ?? "" };
};

/** True when an English path has an Arabic version. */
export function hasArabic(path: string): boolean {
  const p = path.replace(/\/+$/, "") || "/";
  return AR_EXACT.has(p) || AR_PREFIXES.some((x) => p.startsWith(x));
}

/** Point an internal link at the right language version. */
export function localizeHref(href: string, lang: Lang): string {
  if (lang !== "ar" || !href || !href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/ar" || href.startsWith("/ar/") || href.startsWith("/api/") || href.startsWith("/images/") || href.startsWith("/videos/")) return href;
  const { path, rest } = splitHref(href);
  if (!hasArabic(path)) return href;
  return (path === "/" ? "/ar" : "/ar" + path) + rest;
}

/** English path for a (possibly Arabic) pathname. */
export function englishPath(pathname: string): string {
  if (pathname === "/ar") return "/";
  return pathname.startsWith("/ar/") ? pathname.slice(3) : pathname;
}

/** The other language's version of the current page (falls back to the home page). */
export function switchHref(pathname: string, to: Lang): string {
  const en = englishPath(pathname);
  if (to === "en") return en;
  return hasArabic(en) ? (en === "/" ? "/ar" : "/ar" + en) : "/ar";
}
