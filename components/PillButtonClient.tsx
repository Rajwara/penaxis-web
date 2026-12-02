"use client";

import type { ReactNode } from "react";
import { useT, useHref } from "./i18n/LocaleProvider";

// Client half of components/PillButton.tsx (import from there). Lives in its
// own "use client" file so pillClass() stays callable from server components,
// while string labels are translated (t) and internal links localised (/ar).

type Common = {
  label: ReactNode;
  variant?: "dark" | "light" | "outline";
  block?: boolean; // full width
  className?: string;
};
export type PillLinkProps = Common & { href: string; type?: never; disabled?: never; target?: string; rel?: string };
export type PillButtonProps = Common & { href?: never; type?: "button" | "submit"; disabled?: boolean; onClick?: () => void };

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function PillInner({ label, back }: { label: ReactNode; back?: boolean }) {
  const t = useT();
  return (
    <>
      <span className="hv2-btn-label">{typeof label === "string" ? t(label) : label}</span>
      <span className={`hv2-btn-icon${back ? " is-back" : ""}`}>
        <Arrow />
      </span>
    </>
  );
}

export default function PillButton(props: PillLinkProps | PillButtonProps) {
  const t = useT();
  const loc = useHref();
  const { label, variant = "dark", block, className = "" } = props;
  const cls = `hv2-btn${variant !== "dark" ? ` hv2-btn--${variant}` : ""}${block ? " hv2-btn--block" : ""} ${className}`.trim();
  const inner = (
    <>
      <span className="hv2-btn-label">{typeof label === "string" ? t(label) : label}</span>
      <span className="hv2-btn-icon">
        <Arrow />
      </span>
    </>
  );
  if ("href" in props && props.href) {
    const l = props as PillLinkProps;
    return (
      <a href={loc(l.href)} className={cls} target={l.target} rel={l.rel}>
        {inner}
      </a>
    );
  }
  const b = props as PillButtonProps;
  return (
    <button type={b.type ?? "button"} className={cls} disabled={b.disabled} onClick={b.onClick}>
      {inner}
    </button>
  );
}
