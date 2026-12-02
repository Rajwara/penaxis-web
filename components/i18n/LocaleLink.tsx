"use client";

import Link from "next/link";
import { forwardRef, type ComponentProps } from "react";
import { useHref } from "./LocaleProvider";

// Drop-in replacement for next/link that keeps Arabic visitors on /ar pages
// (links to pages without an Arabic version keep their English URL).
const LocaleLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(function LocaleLink({ href, ...rest }, ref) {
  const loc = useHref();
  const h = typeof href === "string" ? loc(href) : href;
  return <Link ref={ref} href={h} {...rest} />;
});

export default LocaleLink;
