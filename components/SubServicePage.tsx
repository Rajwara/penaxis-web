import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceDetail from "@/components/ServiceDetail";
import { getSubService, subServiceImages } from "@/lib/subServices";

// Sub-service page (/services/<parent>/<sub>, and /ar/...): same layout as
// the main service pages. Uses the sub-service's own banner / FAQ images once
// they're uploaded to public/images/services/sub/, otherwise the parent's.
const exists = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

export default function SubServicePage({ slug, sub }: { slug: string; sub: string }) {
  const s = getSubService(slug, sub);
  if (!s) notFound();
  const img = subServiceImages(s.slug);
  return (
    <>
      <Navbar />
      <main>
        <ServiceDetail
          slug={slug}
          sub={sub}
          bannerImage={exists(img.banner) ? img.banner : undefined}
          faqImage={exists(img.faq) ? img.faq : undefined}
        />
      </main>
      <Footer />
    </>
  );
}
