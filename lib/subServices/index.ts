// Sub-service pages: one page per tag in lib/serviceTags.ts, at
// /services/<parent>/<slug>, in the same layout as the main service pages
// (components/ServiceDetail.tsx). Content per parent in this folder.
import { SERVICE_TAGS } from "../serviceTags";
import type { SubServiceContent } from "./types";
import aiMvp from "./ai-mvp";
import digitalTransformation from "./digital-transformation";
import salesGrowth from "./sales-growth";
import webCrmSoftware from "./web-crm-software";

export type SubService = SubServiceContent & { parent: string };

const BY_PARENT: Record<string, SubServiceContent[]> = {
  "ai-mvp": aiMvp,
  "digital-transformation": digitalTransformation,
  "sales-growth": salesGrowth,
  "web-crm-software": webCrmSoftware,
};

/** All sub-services, in menu order (only those with content). */
export const SUB_SERVICES: SubService[] = Object.entries(SERVICE_TAGS).flatMap(([parent, tags]) =>
  tags
    .map((title) => BY_PARENT[parent]?.find((s) => s.title === title))
    .filter((s): s is SubServiceContent => !!s)
    .map((s) => ({ ...s, parent }))
);

export const getSubService = (parent: string, slug: string) =>
  SUB_SERVICES.find((s) => s.parent === parent && s.slug === slug);

export { subServiceHref } from "../serviceTags";

/** Banner / FAQ images: /images/services/sub/<slug>-banner.webp and -faq.webp. */
export const subServiceImages = (slug: string) => ({
  banner: `/images/services/sub/${slug}-banner.webp`,
  faq: `/images/services/sub/${slug}-faq.webp`,
});
