"use client";

import AboutHeroBanner from "./AboutHeroBanner";
import ServiceWhyUs from "./ServiceWhyUs";
import ServiceOurProcess from "./ServiceOurProcess";
import ServiceBenefits from "./ServiceBenefits";
import ServiceCaseSlider from "./ServiceCaseSlider";
import FaqSections from "./FaqSections";
import { FAQ } from "@/lib/faq";
import { services } from "@/lib/data";
import HomeV2Cta from "./HomeV2Cta";
import { INDUSTRY_MENU } from "@/lib/industryMenu";
import { useLang, useT } from "@/components/i18n/LocaleProvider";
import { getSubService } from "@/lib/subServices";

// Single service page: About-page banner, Why us, Our process, Key benefits,
// case studies slider, FAQs (from the FAQs page: this service's questions
// first, then general ones) and the enquiry form.

// General questions shown on every service page after the service's own.
// Per-service banner and FAQ images (others fall back to the shared banner /
// the service's list image).
const SERVICE_BANNER: Record<string, string> = {
  "ai-mvp": "/images/services/ai-mvp-banner.webp",
  "web-crm-software": "/images/services/web-crm-software-banner.webp",
  "digital-transformation": "/images/services/digital-transformation-banner.webp",
  "sales-growth": "/images/services/sales-growth-banner.webp",
};
const SERVICE_FAQ_IMAGE: Record<string, string> = {
  "ai-mvp": "/images/services/ai-mvp-faq.webp",
  "web-crm-software": "/images/services/web-crm-software-faq.webp",
  "digital-transformation": "/images/services/digital-transformation-faq.webp",
  "sales-growth": "/images/services/sales-growth-faq.webp",
};

// Arabic banner title: split over two lines at the word break that balances
// the lines best (Latin words such as "(MVP)" or "CRM" stay with the word
// before them; ties keep the longer first line, as in English).
function splitArabicTitle(title: string): [string, string] {
  const words: string[] = [];
  for (const w of title.split(" ")) {
    if (words.length && /^[\x00-\x7F]/.test(w)) words[words.length - 1] += " " + w;
    else words.push(w);
  }
  if (words.length < 2) return [title, ""];
  let best: [string, string] = [title, ""];
  let diff = Infinity;
  for (let k = 1; k < words.length; k++) {
    const a = words.slice(0, k).join(" ");
    const b = words.slice(k).join(" ");
    const d = Math.abs(a.length - b.length);
    if (d < diff || (d === diff && a.length > b.length)) {
      best = [a, b];
      diff = d;
    }
  }
  return best;
}

const GENERAL_FAQ = ["Who owns the code and IP once the project is done?", "Do you offer support after launch?", "How do you communicate during a project?", "How are payments structured?"];

// `sub`: a sub-service page (/services/<slug>/<sub>) in the same layout, with
// its own banner text, benefits, FAQs and case studies. Images come from the
// page (sub-service images when uploaded, otherwise the parent's).
export default function ServiceDetail({ slug, sub, bannerImage, faqImage }: { slug: string; sub?: string; bannerImage?: string; faqImage?: string }) {
  const t = useT();
  const lang = useLang();
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  const subService = sub ? getSubService(slug, sub) : undefined;
  if (!service || (sub && !subService)) return null;
  const pageTitle = subService?.title ?? service.title;

  const all = FAQ.flatMap((t) => t.items);
  const own = all.filter((f) => f.link?.href === `/services/${service.slug}`);
  const general = GENERAL_FAQ.map((q) => all.find((f) => f.q === q)).filter((f): f is (typeof all)[number] => !!f);
  const ownFaqs = subService ? subService.faqs.map((f) => ({ q: f.q, a: f.a })) : own;
  const faqs = [...ownFaqs, ...general.filter((g) => !ownFaqs.some((o) => o.q === g.q))].map((f: { q: string; a: string; link?: { href: string; label: string } }) => ({
    ...f,
    q: t(f.q),
    a: t(f.a),
    ...(f.link ? { link: { ...f.link, label: t(f.link.label) } } : {}),
    image: "",
  }));

  // Split the title over the banner's two lines ("Fractional Sales &" / "Growth").
  const amp = pageTitle.lastIndexOf(" & ");
  const sp = pageTitle.lastIndexOf(" ");
  const titleLines: [string, string] =
    lang === "ar"
      ? splitArabicTitle(t(pageTitle))
      : amp > 0 ? [pageTitle.slice(0, amp + 2), pageTitle.slice(amp + 3)] : sp > 0 ? [pageTitle.slice(0, sp), pageTitle.slice(sp + 1)] : [pageTitle, ""];

  return (
    <>
      {/* Same banner as the About page (AboutHeroBanner), as-is */}
      <AboutHeroBanner label={subService ? service.title : "Our services"} line1={titleLines[0]} line2={titleLines[1]} text={subService?.short ?? service.short} bg={bannerImage ?? SERVICE_BANNER[service.slug]} pill={false} />


      {/* Why us */}
      <ServiceWhyUs serviceTitle={pageTitle} />

      {/* Our process */}
      <ServiceOurProcess />

      {/* Our initiative: key benefits and outcomes */}
      <ServiceBenefits slug={service.slug} serviceTitle={pageTitle} items={subService?.benefits} />

      {/* Case studies slider (last section before the FAQs) */}
      <ServiceCaseSlider slug={service.slug} serviceTitle={pageTitle} subService={subService?.title} />

      {/* FAQs (FAQs page design, numbered) */}
      <div className="fq-solo">
        <FaqSections
          nav={false}
          numbered
          heading={t("Everything you need to know.")}
          image={faqImage ?? SERVICE_FAQ_IMAGE[service.slug] ?? (("listImage" in service && service.listImage) || service.heroImage)}
          topics={[{ id: "service-faq", title: t("{service} FAQs", { service: t(pageTitle) }), items: faqs }]}
        />
      </div>

      {/* CTA & enquiry form (same as the Industries page), service pre-selected */}
      <div id="enquiry" className="hv2-page svc-cta-wrap">
        <HomeV2Cta
          source={`Service page — ${pageTitle}`}
          eyebrow={t("Let’s build what’s next")}
          heading={t("Your Industry. Your Challenges. Our Expertise.")}
          intro={t("Whether you’re modernizing an established business, building a new digital product or exploring the possibilities of AI, we’re here to help you take the next step.")}
          formTitle={t("Let’s Discuss Your Project")}
          formText={t("Tell us about your business and what you want to achieve. We’ll get back to you within one business day.")}
          submitLabel={t("Let’s Discuss Your Project")}
          extended={{
            industries: INDUSTRY_MENU.flatMap((g) => g.items.map((i) => i.label)),
            services: ["AI-Powered MVP Development", "Digital Transformation", "Fractional Sales & Growth", "Web, CRM & Software Solutions", "Not Sure Yet"],
            defaultService: service.title,
          }}
        />
      </div>
    </>
  );
}
