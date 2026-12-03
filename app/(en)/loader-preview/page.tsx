import type { Metadata } from "next";
import LoaderPreview from "@/components/LoaderPreview";

// Private preview of the site loader (not linked, not indexed).
export const metadata: Metadata = { title: "Loader preview - Penaxis", robots: { index: false, follow: false } };

export default function Page() {
  return <LoaderPreview />;
}
