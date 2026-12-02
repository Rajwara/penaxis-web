import type { Lang } from "./index";

/**
 * Pieces of one word for letter-by-letter heading animations. Arabic letters
 * join to their neighbours, so in Arabic each word animates as one piece.
 */
export function animUnits(word: string, lang: Lang): string[] {
  return lang === "ar" ? [word] : Array.from(word);
}
