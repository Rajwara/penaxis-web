import type { Metadata } from "next";
import { POSTS, getPost } from "@/lib/blog";
import { translate } from "@/lib/i18n/server";
import BlogArticle from "@/components/content/BlogArticle";

// Arabic version of each blog post (text translated on the server).
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: `${translate("ar", p.title)} - Penaxis`,
    description: translate("ar", p.excerpt),
    alternates: { canonical: `/ar/blog/${p.slug}`, languages: { en: `/blog/${p.slug}`, ar: `/ar/blog/${p.slug}` } },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <BlogArticle slug={params.slug} lang="ar" />;
}
