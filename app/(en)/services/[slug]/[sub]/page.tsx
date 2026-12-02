import type { Metadata } from "next";
import { SUB_SERVICES, getSubService } from "@/lib/subServices";
import SubServicePage from "@/components/SubServicePage";

type Props = { params: { slug: string; sub: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return SUB_SERVICES.map((s) => ({ slug: s.parent, sub: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = getSubService(params.slug, params.sub);
  if (!s) return { title: "Service - Penaxis" };
  const url = `/services/${s.parent}/${s.slug}`;
  return { title: `${s.title} - Penaxis`, description: s.short, alternates: { canonical: url, languages: { en: url, ar: `/ar${url}` } } };
}

export default function Page({ params }: Props) {
  return <SubServicePage slug={params.slug} sub={params.sub} />;
}
