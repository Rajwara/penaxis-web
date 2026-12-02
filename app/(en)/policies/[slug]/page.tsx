import type { Metadata } from "next";
import { POLICIES, getPolicy } from "@/lib/policies";
import PolicyArticle from "@/components/content/PolicyArticle";

// /policies/privacy and /policies/terms: the site's main legal pages (body in
// components/content/PolicyArticle, shared with /ar/policies/[slug]); the old
// /privacy-policy and /terms-conditions addresses redirect here.

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getPolicy(params.slug);
  if (!p) return {};
  return {
    title: `${p.title} - Penaxis`,
    description: p.intro,
    alternates: { canonical: `/policies/${p.slug}`, languages: { en: `/policies/${p.slug}`, ar: `/ar/policies/${p.slug}` } },
  };
}

export default function PolicyPage({ params }: Props) {
  return <PolicyArticle slug={params.slug} />;
}
