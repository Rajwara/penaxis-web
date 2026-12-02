"use client";

import { usePathname } from "next/navigation";
import { switchHref } from "@/lib/i18n";
import { useLang } from "./LocaleProvider";

// EN | العربية switch. English and Arabic have separate root layouts, so this
// is a normal link (full page load) to the same page in the other language;
// a page without an Arabic version sends Arabic visitors to /ar.
export default function LanguageSwitch({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const lang = useLang();
  const pathname = usePathname() || "/";
  const opts = [
    { code: "en" as const, label: "EN", aria: "English" },
    { code: "ar" as const, label: "العربية", aria: "العربية" },
  ];
  return (
    <div className={`lang-switch${dark ? " is-dark" : ""} ${className}`.trim()} role="group" aria-label={lang === "ar" ? "اللغة" : "Language"}>
      {opts.map((o) =>
        o.code === lang ? (
          <span key={o.code} className="lang-switch-opt is-active" aria-current="true" lang={o.code}>
            {o.label}
          </span>
        ) : (
          <a key={o.code} className="lang-switch-opt" href={switchHref(pathname, o.code)} hrefLang={o.code} lang={o.code} aria-label={o.aria}>
            {o.label}
          </a>
        )
      )}
    </div>
  );
}
