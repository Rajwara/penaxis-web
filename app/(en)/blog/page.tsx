import type { Metadata } from "next";
import BlogIndex from "@/components/content/BlogIndex";

// /blog: the content-pages blog design (featured post, category filters,
// paginated grid) with the Penaxis insights from lib/data.ts. The site's
// main blog page; the old /insights address redirects here. The page body
// lives in components/content/BlogIndex.tsx (shared with /ar/blog).
export const metadata: Metadata = {
  title: "Blog - Penaxis",
  description: "Ideas, lessons, and practical advice from the Penaxis team on building software and AI products.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogIndex />;
}
