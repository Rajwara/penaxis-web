"use client";

import { createContext, useCallback, useContext } from "react";
import { translateWith, localizeHref, type Dict, type Lang, type Vars } from "@/lib/i18n";

const LocaleContext = createContext<{ lang: Lang; dict: Dict | null }>({ lang: "en", dict: null });

/** `dict` is passed only by the Arabic layout (English pages don't load it). */
export function LocaleProvider({ lang, dict = null, children }: { lang: Lang; dict?: Dict | null; children: React.ReactNode }) {
  return <LocaleContext.Provider value={{ lang, dict }}>{children}</LocaleContext.Provider>;
}

/** Current language ("en" or "ar"). */
export const useLang = () => useContext(LocaleContext).lang;

/** Translator for the current language: t("English text", { vars }). */
export function useT() {
  const { dict } = useContext(LocaleContext);
  return useCallback((text: string | undefined | null, vars?: Vars) => translateWith(dict, text, vars), [dict]);
}

/** Localise an internal href for the current language. */
export function useHref() {
  const lang = useLang();
  return useCallback((href: string) => localizeHref(href, lang), [lang]);
}
