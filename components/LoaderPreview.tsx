"use client";

import { useState } from "react";
import CuboidLoader from "./CuboidLoader";

// Preview of the (currently disabled) site loader with a replay button.
export default function LoaderPreview() {
  const [run, setRun] = useState(0);
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f8f8f8", fontFamily: "var(--font-body)" }}>
      <div style={{ textAlign: "center", padding: 24 }}>
        <p style={{ fontSize: 14, color: "#6A449A", marginBottom: 8 }}>Loader preview</p>
        <h1 style={{ fontSize: 28, margin: "0 0 12px" }}>The site loader (currently switched off)</h1>
        <p style={{ color: "#555", maxWidth: 460, margin: "0 auto 24px" }}>
          It plays once when the page opens, then fades out. Press the button to watch it again.
        </p>
        <button type="button" onClick={() => setRun((n) => n + 1)} style={{ padding: "12px 22px", borderRadius: 999, background: "#111", color: "#fff", border: 0, cursor: "pointer", fontWeight: 600 }}>
          Replay loader
        </button>
      </div>
      <CuboidLoader key={run} />
    </main>
  );
}
