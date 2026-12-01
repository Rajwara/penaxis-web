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

const GENERAL_FAQ = ["Who owns the code and IP once the project is done?", "Do you offer support after launch?", "How do you communicate during a project?", "How are payments structured?"];

export default function ServiceDetail({ slug }: { slug: string }) {
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  if (!service) return null;

  const all = FAQ.flatMap((t) => t.items);
  const own = all.filter((f) => f.link?.href === `/services/${service.slug}`);
  const general = GENERAL_FAQ.map((q) => all.find((f) => f.q === q)).filter((f): f is (typeof all)[number] => !!f);
  const faqs = [...own, ...general.filter((g) => !own.includes(g))].map((f) => ({ ...f, image: "" }));

  // Split the title over the banner's two lines ("Fractional Sales &" / "Growth").
  const amp = service.title.lastIndexOf(" & ");
  const sp = service.title.lastIndexOf(" ");
  const titleLines: [string, string] =
    amp > 0 ? [service.title.slice(0, amp + 2), service.title.slice(amp + 3)] : [service.title.slice(0, sp), service.title.slice(sp + 1)];

  return (
    <>
      {/* Same banner as the About page (AboutHeroBanner), as-is */}
      <AboutHeroBanner label="Our services" line1={titleLines[0]} line2={titleLines[1]} text={service.short} bg={SERVICE_BANNER[service.slug]} pill={false} />


      {/* Why us */}
      <ServiceWhyUs serviceTitle={service.title} />

      {/* Our process */}
      <ServiceOurProcess />

      {/* Our initiative: key benefits and outcomes */}
      <ServiceBenefits slug={service.slug} serviceTitle={service.title} />

      {/* Case studies slider (last section before the FAQs) */}
      <ServiceCaseSlider slug={service.slug} serviceTitle={service.title} />

      {/* FAQs (FAQs page design, numbered) */}
      <div className="fq-solo">
        <FaqSections
          nav={false}
          numbered
          heading="Everything you need to know."
          image={SERVICE_FAQ_IMAGE[service.slug] ?? (("listImage" in service && service.listImage) || service.heroImage)}
          topics={[{ id: "service-faq", title: `${service.title} FAQs`, items: faqs }]}
        />
      </div>

      {/* CTA & enquiry form (same as the Industries page), service pre-selected */}
      <div id="enquiry" className="hv2-page svc-cta-wrap">
        <HomeV2Cta
          source={`Service page — ${service.title}`}
          eyebrow="Let’s build what’s next"
          heading="Your Industry. Your Challenges. Our Expertise."
          intro="Whether you’re modernizing an established business, building a new digital product or exploring the possibilities of AI, we’re here to help you take the next step."
          formTitle="Let’s Discuss Your Project"
          formText="Tell us about your business and what you want to achieve. We’ll get back to you within one business day."
          submitLabel="Let’s Discuss Your Project"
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
