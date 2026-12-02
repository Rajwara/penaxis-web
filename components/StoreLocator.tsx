"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/data";
import { useT } from "./i18n/LocaleProvider";

// Ported from a reference "Find a Store" popup: floating button, tab row
// for each location, and a card with address/phone/email/hours plus Call
// Now + Get Directions actions.
//
// Jordan office closed — removed that tab entirely. Pakistan uses the
// real contact number and address (from lib/data.ts); Dubai's address is
// the real one already used in the footer and office-location cards. Dubai
// shows no phone number for now (removed at the client's request).
// Hours are Mon–Sat 10am–7pm as given, Sunday closed.

const LOCATIONS = [
  { key: "pk", label: "Pakistan", countryCode: "+92", address: contact.address },
  {
    key: "ae",
    label: "Dubai",
    address: "Leaders Building - Office No. 1 - 409 Sheikh Zayed Rd - Al Qouz First - Al Quoz - Dubai - United Arab Emirates",
  },
];


function CopyBtn({ text, label }: { text: string; label: string }) {
  const t = useT();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  };
  return (
    <button type="button" className={`sl-copy${done ? " is-done" : ""}`} onClick={copy} aria-label={done ? t("Copied") : t(`Copy ${label}`)} title={done ? t("Copied") : t(`Copy ${label}`)}>
      {done ? (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
      )}
    </button>
  );
}

export default function StoreLocator() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [ccCleared, setCcCleared] = useState(false);

  useEffect(() => {
    try {
      setCcCleared(!!window.localStorage.getItem("penaxis_cookie_consent"));
    } catch {
      setCcCleared(false);
    }
    const onResolved = () => setCcCleared(true);
    window.addEventListener("penaxis-cookie-consent-resolved", onResolved);
    return () => window.removeEventListener("penaxis-cookie-consent-resolved", onResolved);
  }, []);

  const location = LOCATIONS[active];
  // Only the Pakistan office shows a phone number (Dubai's is removed for now).
  const phone = location.key === "pk" ? contact.phone : "";
  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
  const mapsHref = `https://www.google.com/maps?q=${encodeURIComponent(location.address)}`;

  return (
    <>
      <button
        type="button"
        className={`sl-tab ${ccCleared ? "cc-cleared" : ""}`}
        onClick={() => setOpen(true)}
        aria-label={t("Find a location")}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" />
          <circle cx="12" cy="9" r="2.4" />
        </svg>
      </button>

      {open && (
        <div className="sl-overlay" onClick={() => setOpen(false)}>
          <div className="sl-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={t("Find a location")}>
            <div className="sl-header">
              <span className="sl-header-title">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.4" />
                </svg>
                {t("Find a Location")}
              </span>
              <button type="button" className="sl-close" onClick={() => setOpen(false)} aria-label={t("Close")}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="sl-tabs">
              {LOCATIONS.map((loc, i) => (
                <button
                  key={loc.key}
                  type="button"
                  className={`sl-tab-btn ${i === active ? "is-active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  {t(loc.label)}
                </button>
              ))}
            </div>

            <div className="sl-card">
              <div className="sl-card-head">
                <span className="sl-pin">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" />
                    <circle cx="12" cy="9" r="2.4" />
                  </svg>
                </span>
                <span className="sl-card-title">{t(`${location.label} Office`)}</span>
                <span className="sl-copy-all">
                  {t("Copy all")}
                  <CopyBtn
                    text={
                      phone
                        ? t("Penaxis {office}\n{address}\nPhone: {phone}\nEmail: {email}\nHours: Mon-Sat 10:00am - 7:00pm, Sunday closed", { office: t(`${location.label} Office`), address: t(location.address), phone, email: contact.email })
                        : t("Penaxis {office}\n{address}\nEmail: {email}\nHours: Mon-Sat 10:00am - 7:00pm, Sunday closed", { office: t(`${location.label} Office`), address: t(location.address), email: contact.email })
                    }
                    label="all details"
                  />
                </span>
              </div>

              <div className="sl-row">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7" />
                </svg>
                <span className="sl-row-text">{t(location.address)}</span>
                <CopyBtn text={t(location.address)} label="address" />
              </div>
              {phone && (
              <div className="sl-row">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2z" />
                </svg>
                <span className="sl-row-text sl-ltr">{phone}</span>
                <CopyBtn text={phone} label="phone number" />
              </div>
              )}
              <div className="sl-row">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <span className="sl-row-text sl-ltr">{contact.email}</span>
                <CopyBtn text={contact.email} label="email" />
              </div>

              <div className="sl-hours">
                <p className="sl-hours-label">{t("Opening Hours")}</p>
                <div className="sl-row">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" strokeLinecap="round" />
                  </svg>
                  <span className="sl-row-text">{t("Mon-Sat: 10:00am - 7:00pm")}</span>
                  <CopyBtn text={t("Mon-Sat: 10:00am - 7:00pm, Sunday: Closed")} label="opening hours" />
                </div>
                <p className="sl-hours-closed">{t("Sunday: Closed")}</p>
              </div>

              <div className="sl-actions">
                {telHref && (
                <a href={telHref} className="btn-grad sl-btn">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2z" />
                  </svg>
                  {t("Call Now")}
                </a>
                )}
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="sl-btn sl-btn--ghost">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 11l18-8-8 18-2-8-8-2z" />
                  </svg>
                  {t("Get Directions")}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
