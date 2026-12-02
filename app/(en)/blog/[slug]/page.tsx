import type { Metadata } from "next";
import { POSTS, getPost } from "@/lib/blog";
import BlogArticle from "@/components/content/BlogArticle";

// /blog/[slug]: single post in the supplied portfolio-single design (shared
// DetailLayout). Old /insights/[slug] addresses redirect here.

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  return { title: `${p.title} - Penaxis`, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}`, languages: { en: `/blog/${p.slug}`, ar: `/ar/blog/${p.slug}` } } };
}

export default function BlogPostPage({ params }: Props) {
  return <BlogArticle slug={params.slug} />;
}
