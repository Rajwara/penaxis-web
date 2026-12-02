import type { Metadata } from "next";
import { POLICIES, getPolicy } from "@/lib/policies";
import { translate } from "@/lib/i18n/server";
import PolicyArticle from "@/components/content/PolicyArticle";

// Arabic version of each policy page (text translated on the server; the
// English version prevails, as the page notes).
export const dynamicParams = false;

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPolicy(params.slug);
  if (!p) return {};
  return {
    title: `${translate("ar", p.title)} - Penaxis`,
    description: translate("ar", p.intro),
    alternates: { canonical: `/ar/policies/${p.slug}`, languages: { en: `/policies/${p.slug}`, ar: `/ar/policies/${p.slug}` } },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <PolicyArticle slug={params.slug} lang="ar" />;
}
