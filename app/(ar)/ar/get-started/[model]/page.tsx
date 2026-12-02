import type { Metadata } from "next";
import GetStartedEn from "@/app/(en)/get-started/[model]/page";
import { ENGAGEMENTS, ENGAGEMENT_META, isEngagementModel } from "@/lib/engagementForms";
import { translate } from "@/lib/i18n/server";

// Arabic version of the engagement enquiry pages: same page in the Arabic
// (RTL) layout; EngagementForm translates its own text (useT).
export function generateStaticParams() {
  return Object.keys(ENGAGEMENTS).map((model) => ({ model }));
}

export function generateMetadata({ params }: { params: { model: string } }): Metadata {
  if (!isEngagementModel(params.model)) return { title: `${translate("ar", "Get started")} - Penaxis` };
  const m = ENGAGEMENT_META[params.model];
  return {
    title: `${translate("ar", m.title)} - Penaxis`,
    description: translate("ar", m.description),
    alternates: { canonical: `/ar/get-started/${params.model}`, languages: { en: `/get-started/${params.model}`, ar: `/ar/get-started/${params.model}` } },
  };
}

export default function Page({ params }: { params: { model: string } }) {
  return <GetStartedEn params={params} />;
}
