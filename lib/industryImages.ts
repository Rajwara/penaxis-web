// Uploaded industry images (public/images/industries-page), keyed by the
// navbar industry label. Used by the /industries showcase cards (each card
// takes its image's own shape) and by each single industry page.
import { slugify } from "./data";
import { INDUSTRY_MENU } from "./industryMenu";

const DIR = "/images/industries-page/";

// file slug -> [width, height]
const FILES: Record<string, [number, number]> = {
  "architecture-interiors-and-fit-out": [420, 558],
  "automotive-and-mobility": [420, 415],
  "construction-and-engineering": [420, 558],
  "cybersecurity-and-information-security": [420, 558],
  "education-and-edtech": [420, 415],
  "facilities-management-and-home-services": [420, 639],
  "fashion-beauty-and-lifestyle": [420, 639],
  "food-delivery-and-grocery": [420, 415],
  "sports-fitness-and-wellness": [420, 639], // uploaded as "Healthcare & Medical Clinics" (basketball photo)
  "hospitality-and-tourism": [402, 558],
  "it-and-managed-services": [420, 558],
  "logistics-and-transportation": [420, 558],
  "manufacturing-and-industrial": [420, 558],
  "mental-health-and-psychology": [420, 415],
  "personal-brands-and-professionals": [420, 558],
  "pharmaceuticals-and-life-sciences": [420, 415],
  "physiotherapy-and-rehabilitation": [420, 558],
  "professional-and-business-services": [420, 639],
  "real-estate-and-property-management": [420, 558],
  "recruitment-and-human-resources": [420, 415],
  "retail-and-e-commerce": [420, 558],
  "technology-saas-and-startups": [420, 639],
  "wholesale-and-distribution": [420, 639],
};

// Navbar labels whose file is named differently.
const ALIAS: Record<string, string> = { "Food & Beverage": "food-delivery-and-grocery" };

export type IndustryImage = { src: string; width: number; height: number };

export function industryImageForLabel(label: string): IndustryImage | undefined {
  const slug = ALIAS[label] ?? slugify(label);
  const f = FILES[slug];
  return f ? { src: DIR + slug + ".webp", width: f[0], height: f[1] } : undefined;
}

// For a single industry page: find the navbar entry that links to it.
export function industryImageForPage(pageTitle: string): IndustryImage | undefined {
  const href = `/industries/${slugify(pageTitle)}`;
  const item = INDUSTRY_MENU.flatMap((g) => g.items).find((i) => i.href === href);
  return item ? industryImageForLabel(item.label) : undefined;
}

export const INDUSTRIES_FAQ_IMAGE = DIR + "faq.webp";

// Banner background for each single industry page (public/images/industry-banners/<page slug>.webp).
// Two menu industries share a page, so their extra uploads are kept but unused:
// it-and-managed-services (page: software-it-and-saas) and
// recruitment-and-human-resources (page: consulting-staffing-and-immigration).
const BANNERS = new Set([
  "architecture-interiors-and-fit-out", "automotive-and-auto-care", "construction-and-engineering",
  "consulting-staffing-and-immigration", "cybersecurity-and-information-security", "e-commerce-and-retail",
  "education-and-edtech", "fashion-beauty-and-lifestyle", "food-delivery-and-grocery", "healthcare-and-wellness",
  "home-services-and-maintenance", "hospitality-and-tourism", "logistics-and-transportation",
  "manufacturing-and-industrial", "mental-health-and-psychology", "personal-brands-and-professionals",
  "pharmaceuticals-and-life-sciences", "physiotherapy-and-rehabilitation", "real-estate-and-property",
  "software-it-and-saas", "sports-and-fitness", "wholesale-and-distribution",
]);

export function industryBannerForPage(pageTitle: string): string | undefined {
  const slug = slugify(pageTitle);
  return BANNERS.has(slug) ? `/images/industry-banners/${slug}.webp` : undefined;
}

// FAQ image for each single industry page (public/images/industry-faq/<page slug>.webp).
// it-and-managed-services and recruitment-and-human-resources are spare
// uploads for pages that share one (Software, IT & SaaS; Consulting, Staffing & Immigration).
const FAQ_IMAGES = new Set([
  "hospitality-and-tourism", "food-delivery-and-grocery", "e-commerce-and-retail", "fashion-beauty-and-lifestyle",
  "healthcare-and-wellness", "pharmaceuticals-and-life-sciences", "physiotherapy-and-rehabilitation", "mental-health-and-psychology",
  "real-estate-and-property", "architecture-interiors-and-fit-out", "construction-and-engineering", "home-services-and-maintenance",
  "automotive-and-auto-care", "logistics-and-transportation", "manufacturing-and-industrial", "wholesale-and-distribution",
  "software-it-and-saas", "cybersecurity-and-information-security", "education-and-edtech", "consulting-staffing-and-immigration",
  "personal-brands-and-professionals", "sports-and-fitness",
]);

export function industryFaqImageForPage(pageTitle: string): string | undefined {
  const slug = slugify(pageTitle);
  return FAQ_IMAGES.has(slug) ? `/images/industry-faq/${slug}.webp` : undefined;
}
