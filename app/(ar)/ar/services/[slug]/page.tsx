import type { Metadata } from "next";
import { services } from "@/lib/data";
import { translate } from "@/lib/i18n/server";
import ServiceSlugPageEn, { generateStaticParams } from "@/app/(en)/services/[slug]/page";

export { generateStaticParams };

// Arabic version of each service page.
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: "خدمة - Penaxis" };
  return {
    title: `${translate("ar", service.title)} - Penaxis`,
    description: translate("ar", service.short),
    alternates: {
      canonical: `/ar/services/${service.slug}`,
      languages: { en: `/services/${service.slug}`, ar: `/ar/services/${service.slug}` },
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ServiceSlugPageEn params={params} />;
}
