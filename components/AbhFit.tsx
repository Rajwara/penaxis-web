"use client";

import { useEffect, useRef } from "react";

// AboutHeroBanner helper: when the title is so wide that the description on
// the right would be squeezed under 220px, mark the row .is-long so the
// description drops below the title (CSS in globals.css). Re-checks on resize
// and once the display font has loaded.
export default function AbhFit() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const row = ref.current?.parentElement;
    if (!row) return;
    const text = row.querySelector<HTMLElement>(".abh-text");
    const check = () => {
      row.classList.remove("is-long");
      if (window.innerWidth < 992 || !text) return;
      if (text.getBoundingClientRect().width < 220) row.classList.add("is-long");
    };
    check();
    document.fonts?.ready.then(check);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return <span ref={ref} hidden />;
}
