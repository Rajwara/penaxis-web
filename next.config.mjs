import { allowIndexing } from "./lib/indexing.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Illustrative (research-based) case studies are shown on staging and
  // hidden automatically at launch, when ALLOW_INDEXING=true. Read by
  // lib/caseStudies.ts on the server and in the browser.
  env: {
    PENAXIS_HIDE_ILLUSTRATIVE: allowIndexing ? "1" : "0",
  },
  images: {
    unoptimized: true,
  },
  // Keep every response (pages, images, videos, files) out of search
  // engines until ALLOW_INDEXING=true is set. See lib/indexing.mjs.
  async headers() {
    if (allowIndexing) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      // The legal/blog template pages are now the main ones.
      { source: "/privacy-policy", destination: "/policies/privacy", permanent: true },
      { source: "/terms-conditions", destination: "/policies/terms", permanent: true },
      { source: "/insights", destination: "/blog", permanent: true },
      { source: "/faq", destination: "/faqs", permanent: true },
      { source: "/insights/:slug", destination: "/blog/:slug", permanent: true },
      // Case studies renamed to anonymised titles (no client names in URLs).
      { source: "/case-studies/luxury-furniture-ecommerce", destination: "/case-studies/reimagining-luxury-furniture-shopping-with-ai-room-visualisation", permanent: true },
      { source: "/case-studies/drivelo-logistics-platform", destination: "/case-studies/integrated-digital-logistics-and-fleet-management-ecosystem", permanent: true },
      { source: "/case-studies/hotel-booking-revenue-platform", destination: "/case-studies/custom-booking-engine-and-revenue-management-system-for-a-hotel-operator", permanent: true },
      { source: "/case-studies/patient-care-management-platform", destination: "/case-studies/telehealth-platform-with-escripts-and-pharmacy-fulfilment-for-a-clinic", permanent: true },
      { source: "/case-studies/the-plate-agent-marketplace", destination: "/case-studies/showroom-website-for-a-luxury-private-number-plate-dealer", permanent: true },
      { source: "/case-studies/ai-receptionist-visitor-kiosk", destination: "/case-studies/ai-powered-multilingual-receptionist-and-visitor-kiosk", permanent: true },
      { source: "/case-studies/cybersecurity-hr-platform", destination: "/case-studies/human-resource-management-platform-for-a-software-company", permanent: true },
      { source: "/case-studies/seka-gravel-cycling-platform", destination: "/case-studies/team-website-for-a-gravel-cycling-team", permanent: true },
      { source: "/case-studies/dry-cleaning-delivery-platform", destination: "/case-studies/on-demand-laundry-booking-app-and-operations-console", permanent: true },
      { source: "/case-studies/recruitment-talent-platform", destination: "/case-studies/applicant-tracking-system-with-ai-candidate-matching-for-a-recruitment-agency", permanent: true },
      // Case studies not carried into the case study repository.
      { source: "/case-studies/bidlogics-tender-intelligence", destination: "/case-studies", permanent: true },
      { source: "/case-studies/ai-automotive-search-oktabytes", destination: "/case-studies", permanent: true },
      // The /home-v2 preview is now the homepage.
      { source: "/home-v2", destination: "/", permanent: true },
      // The /contact-v2 design is now the main contact page.
      {
        source: "/contact-v2",
        destination: "/contact-us",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
