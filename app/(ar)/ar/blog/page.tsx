import type { Metadata } from "next";
import BlogEn from "@/app/(en)/blog/page";

// Arabic version of /blog.
export const metadata: Metadata = {
  title: "المدونة - Penaxis",
  description: "أفكار ودروس ونصائح عملية من فريق Penaxis حول بناء البرمجيات ومنتجات الذكاء الاصطناعي.",
  alternates: { canonical: "/ar/blog", languages: { en: "/blog", ar: "/ar/blog" } },
};

export default function Page() {
  return <BlogEn />;
}
