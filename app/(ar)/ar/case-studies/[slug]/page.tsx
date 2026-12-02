import type { Metadata } from "next";
import { caseStudies } from "@/lib/data";
import { translate } from "@/lib/i18n/server";
import CaseStudyArticle from "@/components/case-study/CaseStudyArticle";

// Arabic version of each case study (text translated on the server).
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return { title: "دراسة حالة - Penaxis" };
  return {
    title: `${translate("ar", study.title)} - Penaxis`,
    description: translate("ar", study.blurb),
    alternates: {
      canonical: `/ar/case-studies/${study.slug}`,
      languages: { en: `/case-studies/${study.slug}`, ar: `/ar/case-studies/${study.slug}` },
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <CaseStudyArticle slug={params.slug} lang="ar" />;
}
