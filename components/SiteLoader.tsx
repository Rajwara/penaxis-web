"use client";

import { useEffect, useRef, useState } from "react";

// Site loader: the Penaxis logo animation (supplied as a GIF, served as a
// small looping video) on black, shown once per browser session. It stays
// up for at least MIN_MS (logo drawn in + one shine) or until the page has
// loaded, then fades out. Repeat page views in the same session skip it:
// an inline script in the layout adds html.px-loaded before first paint,
// which hides the overlay with CSS so it never flashes.
const KEY = "px-loaded";
const MIN_MS = 2600;
const MAX_MS = 6000;
const FADE_MS = 500;

export const loaderInitScript = `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("${KEY}")}catch(e){}`;

export default function SiteLoader() {
  const [state, setState] = useState<"show" | "fade" | "gone">("show");
  const start = useRef(Date.now());

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains(KEY)) {
      setState("gone");
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let done = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      if (done) return;
      done = true;
      setState("fade");
      timers.push(
        setTimeout(() => {
          setState("gone");
          document.body.style.overflow = prevOverflow;
          root.classList.add(KEY);
        }, FADE_MS)
      );
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    };
    const onLoaded = () => timers.push(setTimeout(finish, Math.max(0, MIN_MS - (Date.now() - start.current))));
    if (document.readyState === "complete") onLoaded();
    else window.addEventListener("load", onLoaded, { once: true });
    timers.push(setTimeout(finish, MAX_MS)); // never hold the page longer than this
    return () => {
      window.removeEventListener("load", onLoaded);
      timers.forEach(clearTimeout);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`px-loader${state === "fade" ? " is-fading" : ""}`} aria-hidden="true">
      <video className="px-loader-video" autoPlay muted loop playsInline preload="auto">
        <source src="/videos/site-loader.webm" type="video/webm" />
        <source src="/videos/site-loader.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
