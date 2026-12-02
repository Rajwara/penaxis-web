import type { Metadata } from "next";
import FaqsEn from "@/app/(en)/faqs/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = {
  title: "الأسئلة الشائعة - Penaxis",
  description: "إجابات عن أكثر الأسئلة شيوعًا حول Penaxis وخدماتنا وطريقة عملنا والأسعار.",
  alternates: { canonical: "/ar/faqs", languages: { en: "/faqs", ar: "/ar/faqs" } },
};

export default function Page() {
  return <FaqsEn />;
}
