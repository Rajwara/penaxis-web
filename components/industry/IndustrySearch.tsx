"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { searchIndustries, SEARCH_INDEX, type SearchEntry } from "@/lib/industrySearch";
import { useHref, useLang, useT } from "@/components/i18n/LocaleProvider";

// Arabic search: also match the Arabic industry names (letters normalised:
// hamza forms, taa marbuta, alef maqsura, diacritics and tatweel).
const normAr = (s: string) =>
  s
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .toLowerCase()
    .trim();

// "Find your industry…" search for the /industries banner. Live suggestions
// from all 24 industries, their synonyms and business segments (e.g. hotel
// -> Hospitality & Tourism, SOC -> Cybersecurity), each linking straight to
// its page. Keyboard: Up/Down to move, Enter to open, Esc to close. No match
// -> offers the enquiry form (opens the site's "Let's chat" form).
export default function IndustrySearch({ placeholder }: { placeholder: string }) {
  const router = useRouter();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const t = useT();
  const lang = useLang();
  const loc = useHref();
  const results = useMemo(() => {
    const en = searchIndustries(q, 6);
    if (lang !== "ar") return en;
    const nq = normAr(q);
    if (!nq) return en;
    const ar = SEARCH_INDEX.filter((e) => normAr(t(e.label)).includes(nq) || normAr(t(e.group)).includes(nq));
    const seen = new Set<string>();
    return [...ar, ...en].filter((e: SearchEntry) => (seen.has(e.label) ? false : (seen.add(e.label), true))).slice(0, 6);
  }, [q, lang, t]);
  const noMatch = q.trim().length > 1 && results.length === 0;
  const count = results.length + (noMatch ? 1 : 0);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const openEnquiry = () => {
    setOpen(false);
    window.dispatchEvent(new Event("penaxis:open-quote"));
  };
  const choose = (i: number) => {
    if (noMatch) return openEnquiry();
    const r = results[i];
    if (r) {
      setOpen(false);
      router.push(loc(r.href));
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      if (count) setActive((a) => (a + 1) % count);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (count) setActive((a) => (a - 1 + count) % count);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return router.push(loc("/industries#all-industries"));
    choose(active);
  };

  const showList = open && q.trim().length > 0;

  return (
    <div ref={wrapRef} className="nx-search">
      <form className="nx-prompt" onSubmit={onSubmit} role="search">
        <svg className="nx-search-ico" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          type="text"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder={t(placeholder)}
          aria-label={t(placeholder)}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && count ? `${listId}-${active}` : undefined}
          autoComplete="off"
        />
        <button type="submit" className="hv2-btn hv2-btn--light nx-search-btn">
          <span className="hv2-btn-label">{t("Search")}</span>
          <span className="hv2-btn-icon">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </span>
        </button>
      </form>

      {showList && (
        <ul id={listId} className="nx-suggest" role="listbox" aria-label={t("Industry suggestions")}>
          {results.map((r, i) => (
            <li
              key={r.label}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? "is-active" : ""}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(i);
              }}
            >
              <span className="nx-suggest-label">{t(r.label)}</span>
              <span className="nx-suggest-group">{t(r.group)}</span>
              <span className="nx-suggest-arrow" aria-hidden="true">➚</span>
            </li>
          ))}
          {noMatch && (
            <li
              id={`${listId}-0`}
              role="option"
              aria-selected
              className="is-active nx-suggest-none"
              onMouseDown={(e) => {
                e.preventDefault();
                openEnquiry();
              }}
            >
              <span className="nx-suggest-label">{t("No exact match for \u201C{q}\u201D", { q: q.trim() })}</span>
              <span className="nx-suggest-group">{t("Tell us about your industry: open the enquiry form")}</span>
              <span className="nx-suggest-arrow" aria-hidden="true">➚</span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
