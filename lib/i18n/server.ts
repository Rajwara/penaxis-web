// Server-side translation (metadata, server components such as the case
// study and blog article pages). Includes the long-form article dictionary,
// so keep this out of client components.
import { AR } from "./ar";
import { AR_CONTENT } from "./ar/content";
import { translateWith, localizeHref, type Lang, type Vars } from "./index";

const AR_ALL: Record<string, string> = { ...AR, ...AR_CONTENT };

export function translate(lang: Lang, text: string | undefined | null, vars?: Vars): string {
  return translateWith(lang === "ar" ? AR_ALL : null, text, vars);
}

/** Translator + link localiser for a server component. */
export function serverI18n(lang: Lang) {
  return {
    t: (text: string | undefined | null, vars?: Vars) => translate(lang, text, vars),
    loc: (href: string) => localizeHref(href, lang),
  };
}

export { AR };
