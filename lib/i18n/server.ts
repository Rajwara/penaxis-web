// Server-side translation (metadata, server components). Imports the full
// Arabic dictionary, so keep this out of client components.
import { AR } from "./ar";
import { translateWith, type Lang, type Vars } from "./index";

export function translate(lang: Lang, text: string | undefined | null, vars?: Vars): string {
  return translateWith(lang === "ar" ? AR : null, text, vars);
}

export { AR };
