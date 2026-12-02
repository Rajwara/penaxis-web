import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailLayout, { DetailArticle, DetailH2, DetailImage, DetailMeta, DetailNav, DetailP } from "@/components/detail/DetailLayout";
import { AUTHOR, POSTS, formatDate, getPost } from "@/lib/blog";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";

// Single blog post (shared DetailLayout). Rendered by /blog/[slug] (English)
// and /ar/blog/[slug] (Arabic): text goes through t(), translated on the server.

export default function BlogArticle({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
  const { t, loc } = serverI18n(lang);
  const post = getPost(slug);
  if (!post) notFound();

  // POSTS is newest first: "previous" = older, "next" = newer (wrapping).
  const i = POSTS.findIndex((p) => p.slug === post.slug);
  const n = POSTS.length;
  const prev = POSTS[(i + 1) % n];
  const next = POSTS[(i - 1 + n) % n];

  return (
    <>
      <Navbar />
      <main>
        <DetailLayout eyebrow={t(post.category)} title={t(post.title)}>
          <DetailMeta
            items={[
              { label: t("Written by"), value: t(AUTHOR.name) },
              { label: t("Category"), value: t(post.category) },
              { label: t("Published"), value: formatDate(post.date, lang) },
              { label: t("Reading time"), value: t(post.readTime) },
            ]}
          />
          <DetailImage src={post.image} alt="" />

          <DetailArticle>
            {post.body.map((b, k) =>
              b.type === "h3" ? <DetailH2 key={k}>{t(b.text)}</DetailH2> : <DetailP key={k}>{t(b.text)}</DetailP>
            )}
          </DetailArticle>

          <DetailNav
            lang={lang}
            prev={{ href: loc(`/blog/${prev.slug}`), title: t(prev.title), image: prev.image }}
            next={{ href: loc(`/blog/${next.slug}`), title: t(next.title), image: next.image }}
          />
        </DetailLayout>
      </main>
      <Footer />
    </>
  );
}
