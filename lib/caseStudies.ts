// Case studies (generated from "Penaxis Case Study Content Repository",
// internal draft v6, 30 November 2026). 69 drafts, anonymised: no client or
// product names. Ordered confirmed -> details to confirm -> scope assumed ->
// proposal -> illustrative.
//
// draftStatus "illustrative" = research-based examples, NOT delivered Penaxis
// work. They are shown (labelled) while the site is in staging and hidden
// automatically at launch: when ALLOW_INDEXING=true (see lib/indexing.mjs and
// next.config.mjs -> PENAXIS_HIDE_ILLUSTRATIVE).
//
// Do not edit by hand; regenerate from the repository document.

export type CaseStudyDraftStatus = "confirmed" | "details" | "assumed" | "proposal" | "illustrative";
export type CaseStudyAI = { kind: "built" | "next"; intro: string; points: { title: string; text: string }[] };
export type CaseStudy = {
  id: string;
  slug: string;
  draftStatus: CaseStudyDraftStatus;
  title: string;
  shortTitle: string;
  industry: string;
  tags: string[];
  services: string[];
  subServices: string[];
  technologies: string[];
  clientType: string;
  region: string;
  blurb: string;
  status: "delivered" | "concept" | "illustrative";
  overview: string;
  challenge: string;
  solutionIntro: string;
  solutionPoints: string[];
  solutionNote: string;
  ai: CaseStudyAI | null;
  techStack: { label: string; items: string }[];
  impactIntro: string;
  impactPoints: string[];
  impactNote: string;
  metrics: { value: string; label: string }[];
  cardImage: string;
  image: string;
  gridImage: string;
  bannerImages: string[];
};

export const ALL_CASE_STUDIES: CaseStudy[] = [
  {
    "id": "PX-007",
    "slug": "reimagining-luxury-furniture-shopping-with-ai-room-visualisation",
    "draftStatus": "confirmed",
    "title": "Reimagining Luxury Furniture Shopping with AI Room Visualisation",
    "shortTitle": "Reimagining Luxury Furniture Shopping with AI Room Visualisation",
    "industry": "Retail & E-commerce",
    "tags": [
      "E-Commerce & Retail",
      "Architecture, Interiors & Fit-Out"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "SaaS & MVP Development"
    ],
    "technologies": [
      "Shopify",
      "Three.js",
      "WebGL"
    ],
    "clientType": "Luxury furniture retailer",
    "region": "Canada",
    "blurb": "An immersive Shopify experience with 360-degree product views and AI-assisted placement in the customer's own room.",
    "status": "delivered",
    "overview": "A Canadian retailer of collectible contemporary furniture sells pieces for premium homes and professionally designed interiors. Buying at this level online takes more confidence than a product photograph can give.",
    "challenge": "Customers needed to understand craftsmanship, proportions and finish, and to see how a piece would sit in their own interior before committing to a significant purchase.",
    "solutionIntro": "Penaxis delivered a premium, mobile-responsive Shopify storefront featuring:",
    "solutionPoints": [
      "",
      "Interactive 360-degree product exploration",
      "AI-powered \"View in Your Room\": room-image upload, realistic placement and rotation",
      "Saved visualisations connected to checkout, plus bespoke-product and white-glove delivery enquiries"
    ],
    "solutionNote": "Curated collections with rich craftsmanship, material, dimension and finish information The result turns product browsing into a personalised interior-design experience that leads directly to purchase.",
    "ai": {
      "kind": "built",
      "intro": "Computer vision and image processing power the room visualisation.",
      "points": [
        {
          "title": "Room understanding",
          "text": "The uploaded photo is analysed to estimate floor plane and scale so furniture sits at a believable size."
        },
        {
          "title": "Realistic placement",
          "text": "The selected piece is rendered into the scene with rotation and repositioning controls."
        },
        {
          "title": "From preview to purchase",
          "text": "Saved visualisations stay attached to the product and configuration, so the customer can move straight to checkout."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Shopify · Liquid · JavaScript · WebGL · Three.js"
      },
      {
        "label": "Integrations",
        "items": "Shopify Payments · computer-vision and AI image-processing services"
      }
    ],
    "impactIntro": "Customers can inspect products from every angle, preview them at home and buy from the same journey.",
    "impactPoints": [
      "",
      "Greater buyer confidence on high-value pieces",
      "A clear difference from conventional furniture stores",
      "Bespoke and delivery enquiries captured in context"
    ],
    "impactNote": "Craftsmanship communicated more effectively than photography alone",
    "metrics": [
      {
        "value": "360°",
        "label": "Product exploration"
      },
      {
        "value": "2",
        "label": "Immersive experiences"
      },
      {
        "value": "1",
        "label": "Connected journey: discover, visualise, purchase"
      },
      {
        "value": "AI",
        "label": "Room visualisation from a customer photo"
      }
    ],
    "cardImage": "/images/case-studies/px/px-007-card.webp",
    "image": "/images/case-studies/px/px-007-1.webp",
    "gridImage": "/images/case-studies/px/px-007-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-007-1.webp",
      "/images/case-studies/px/px-007-2.webp",
      "/images/case-studies/px/px-007-3.webp"
    ]
  },
  {
    "id": "PX-029",
    "slug": "custom-website-with-3d-product-views-and-a-bespoke-enquiry-builder-for-a-furniture-manufacturer",
    "draftStatus": "confirmed",
    "title": "Custom Website with 3D Product Views and a Bespoke-Enquiry Builder for a Furniture Manufacturer in Pakistan",
    "shortTitle": "Custom Website with 3D Product Views and a Bespoke-Enquiry Builder for a Furniture Manufacturer",
    "industry": "Architecture, Interiors & Fit-Out",
    "tags": [
      "Architecture, Interiors & Fit-Out",
      "Manufacturing & Industrial"
    ],
    "services": [
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "SEO, AEO & GEO",
      "Custom Software Development"
    ],
    "technologies": [
      "Next.js",
      "Three.js",
      "Node.js"
    ],
    "clientType": "Bespoke and contract furniture manufacturer",
    "region": "Pakistan",
    "blurb": "A fully custom site with 3D and 360-degree views that turns custom-furniture interest into a structured brief for sales.",
    "status": "delivered",
    "overview": "A manufacturer producing bespoke and contract furniture had a website with static imagery, no way to explore a product and no route for custom work. Buyers arrived by WhatsApp and showroom visit, and sales calls began with basic discovery.",
    "challenge": "The client wanted the site to act as credible evidence of capability and a source of qualified enquiries, with products shown in 3D, dimensions on every page, and a custom-furniture flow that gives the sales team full context before the first call.",
    "solutionIntro": "Penaxis is delivering a custom build rather than a CMS theme:",
    "solutionPoints": [
      "Interactive 3D and 360-degree product presentation, tiered by product importance",
      "Catalogue with categories, grid and list views, cart, dimensions and a single published price per product",
      "Structured custom-furniture brief stored as a record and handed to sales by WhatsApp with a link to the full brief",
      "Testimonials, capability, partner and blog sections supporting local SEO"
    ],
    "solutionNote": "Product keys are shared with the client's ERP design catalogue, so the website and operations use one product list.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · React · Three.js (React Three Fiber) · Node.js · PostgreSQL"
      },
      {
        "label": "Integrations",
        "items": "WhatsApp click-to-chat with pre-filled context · object storage for uploads · Google Search Console · analytics"
      }
    ],
    "impactIntro": "The site is designed to send better-prepared enquiries to the channels where this client actually sells.",
    "impactPoints": [
      "Products explorable in 3D rather than static photos",
      "Custom requests arrive as complete briefs",
      "Every product path ends in a WhatsApp or showroom hand-off",
      "Price display controllable without a rebuild",
      "Search groundwork laid through product data and articles"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "3D",
        "label": "Interactive views on flagship pieces"
      },
      {
        "value": "360°",
        "label": "Section and product views"
      },
      {
        "value": "2-10",
        "label": "Reference files per custom brief"
      },
      {
        "value": "0",
        "label": "CMS platform dependencies (fully custom build)"
      }
    ],
    "cardImage": "/images/industries-page/architecture-interiors-and-fit-out.webp",
    "image": "/images/industry-banners/architecture-interiors-and-fit-out.webp",
    "gridImage": "/images/industry-banners/architecture-interiors-and-fit-out.webp",
    "bannerImages": [
      "/images/industry-banners/architecture-interiors-and-fit-out.webp"
    ]
  },
  {
    "id": "PX-041",
    "slug": "integrated-digital-logistics-and-fleet-management-ecosystem",
    "draftStatus": "confirmed",
    "title": "Integrated Digital Logistics and Fleet Management Ecosystem",
    "shortTitle": "Integrated Digital Logistics and Fleet Management Ecosystem",
    "industry": "Logistics & Transportation",
    "tags": [
      "Logistics & Transportation"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "Custom Software Development",
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "React Native",
      "React",
      "TypeScript"
    ],
    "clientType": "Logistics company",
    "region": "Gulf region",
    "blurb": "Four connected apps - customer, driver, dispatch and corporate site - replacing fragmented workflows with one on-demand logistics experience.",
    "status": "delivered",
    "overview": "A Gulf-based logistics company needed a unified digital ecosystem to replace fragmented workflows, manual driver coordination and limited delivery visibility.",
    "challenge": "The goal was an on-demand logistics experience - similar to ride-hailing platforms, but purpose-built for commercial freight operations.",
    "solutionIntro": "Penaxis developed four connected digital products covering the complete delivery lifecycle:",
    "solutionPoints": [
      "Customer app for booking deliveries, tracking drivers and accessing documents",
      "Driver app for assignments, navigation, status updates and proof of delivery",
      "Web-based dispatch platform for job allocation, live fleet monitoring and document management",
      "Responsive corporate website for services, credentials and customer enquiries"
    ],
    "solutionNote": "The ecosystem incorporates real-time GPS tracking, route navigation, in-app communication, automated notifications, role-based access and centralised delivery documentation.",
    "ai": {
      "kind": "next",
      "intro": "The live platform runs on real-time tracking and automation rather than AI. Its delivery, driver and GPS data give a strong base for AI, and this is where it adds value next:",
      "points": [
        {
          "title": "Smarter dispatch",
          "text": "Suggest the best driver for each job based on location, load and history."
        },
        {
          "title": "Delivery-time predictions",
          "text": "More accurate ETAs from past journeys and live traffic."
        },
        {
          "title": "Operations assistant",
          "text": "Let dispatchers ask questions about jobs and fleet status in plain language."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React Native · React · TypeScript · Node.js · Express.js · PostgreSQL · Redis · AWS · Docker · NGINX"
      },
      {
        "label": "Integrations",
        "items": "Google Maps Platform · Firebase Cloud Messaging · Apple Push Notification Service · Twilio · Directions API · Geolocation APIs · WebSockets · cloud object storage"
      }
    ],
    "impactIntro": "The solution created a single operational environment connecting customers, drivers and dispatch teams throughout the delivery lifecycle.",
    "impactPoints": [
      "Centralised fleet visibility across the whole operation",
      "Direct customer tracking for every delivery",
      "Reduced dependence on calls, spreadsheets and messaging apps",
      "Faster job coordination between dispatch and drivers",
      "Traceable proof-of-delivery records"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "4",
        "label": "Digital products"
      },
      {
        "value": "1,000",
        "label": "Concurrent users"
      },
      {
        "value": "≤15-second",
        "label": "Live tracking"
      },
      {
        "value": "99.5%",
        "label": "Platform availability"
      }
    ],
    "cardImage": "/images/case-studies/px/px-041-card.webp",
    "image": "/images/case-studies/px/px-041-1.webp",
    "gridImage": "/images/case-studies/px/px-041-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-041-1.webp",
      "/images/case-studies/px/px-041-2.webp",
      "/images/case-studies/px/px-041-3.webp"
    ]
  },
  {
    "id": "PX-045",
    "slug": "production-tracking-erp-from-work-order-to-delivery-for-a-furniture-manufacturer",
    "draftStatus": "confirmed",
    "title": "Production Tracking ERP from Work Order to Delivery for a Furniture Manufacturer in Pakistan",
    "shortTitle": "Production Tracking ERP from Work Order to Delivery for a Furniture Manufacturer",
    "industry": "Manufacturing & Industrial",
    "tags": [
      "Manufacturing & Industrial"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "CRM & ERP Solutions",
      "Custom Software Development",
      "Business Process Consulting"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    "clientType": "Bespoke and contract furniture manufacturer",
    "region": "Pakistan",
    "blurb": "A work-order-to-delivery production system with QR handovers and a picture-led floor screen, delivered first as an interactive demo.",
    "status": "delivered",
    "overview": "A bespoke furniture manufacturer ran several large work orders at once, some with 80 to 90 items, from PDFs and messaging groups. Items were allocated from memory and sometimes twice, changes meant re-issuing the whole work order, and nobody could say where a piece was or why it had stopped.",
    "challenge": "The owner wanted the system to start where the work order reaches the factory: one live work order, clear ownership at every stage, and a screen simple enough for the shop floor. An earlier in-house module had been abandoned because it was too hard to use.",
    "solutionIntro": "Penaxis mapped the workflow with the client and delivered a working front end of the full system for supervisors to test before the backend is built:",
    "solutionPoints": [
      "Live, versioned work orders built from structured data, with changes flagged to everyone affected",
      "Drag-and-drop allocation with one owner per item per stage, time-boxed stages and a mandatory completion photo",
      "A QR tag for every physical piece and a two-scan handover between departments, with an exceptions report for pieces in transit",
      "Design catalogue, workforce, attendance and payables, finished goods, sales and accounts, and reports"
    ],
    "solutionNote": "Spare pieces and stock reuse were added after client feedback: extra pieces can be made on purpose, tracked on their own tags and used to fill later orders from stock.",
    "ai": {
      "kind": "next",
      "intro": "The demo tracks production with scans, photos and rules rather than AI. Once live data exists, AI can add:",
      "points": [
        {
          "title": "Delay prediction",
          "text": "Flag items likely to miss their stage deadline, based on past cycle times."
        },
        {
          "title": "Photo checks",
          "text": "Compare completion photos with the design image and flag obvious mismatches."
        },
        {
          "title": "Voice updates in Urdu",
          "text": "Let supervisors record a spoken update that becomes a status note."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React · TypeScript · Vite · Tailwind CSS · Vercel"
      },
      {
        "label": "Integrations",
        "items": "QR scanning (simulated in the demo) · attendance device feed (simulated) · WhatsApp notices (simulated) · accounting package posting (simulated)"
      }
    ],
    "impactIntro": "The client can test the whole production flow before the backend build. The design gives:",
    "impactPoints": [
      "One owner and one status for every item at each stage",
      "Work-order changes that reach the floor without re-issuing files",
      "Department handovers recorded by two scans",
      "A floor screen designed for workers who respond to pictures rather than text",
      "A phased build keyed to the client's own design ID catalogue"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "12",
        "label": "Modules in the interactive demo"
      },
      {
        "value": "4",
        "label": "Production departments tracked"
      },
      {
        "value": "2",
        "label": "Scans to sign off each handover"
      },
      {
        "value": "2",
        "label": "Floor-screen languages (English, Urdu)"
      }
    ],
    "cardImage": "/images/industries-page/manufacturing-and-industrial.webp",
    "image": "/images/industry-banners/manufacturing-and-industrial.webp",
    "gridImage": "/images/industry-banners/manufacturing-and-industrial.webp",
    "bannerImages": [
      "/images/industry-banners/manufacturing-and-industrial.webp"
    ]
  },
  {
    "id": "PX-003",
    "slug": "custom-booking-engine-and-revenue-management-system-for-a-hotel-operator",
    "draftStatus": "details",
    "title": "Custom Booking Engine and Revenue Management System for a Hotel Operator",
    "shortTitle": "Custom Booking Engine and Revenue Management System for a Hotel Operator",
    "industry": "Hospitality & Tourism",
    "tags": [
      "Hospitality & Tourism"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Web & E-Commerce Development",
      "Data & Business Intelligence",
      "Systems & API Integration"
    ],
    "technologies": [
      "Python",
      "Django",
      "PostgreSQL"
    ],
    "clientType": "Hotel operator",
    "region": "United Arab Emirates",
    "blurb": "A custom-built direct booking and revenue system covering rates, availability, reservations and reporting.",
    "status": "delivered",
    "overview": "A hotel operator took direct bookings through enquiry forms and phone calls, and managed rates and availability in spreadsheets alongside its online travel agency extranets. Occupancy and revenue reports were assembled by hand.",
    "challenge": "The operator wanted its own booking engine and one place to manage rates, availability and revenue reporting, built around how its team works rather than adapted from an off-the-shelf product.",
    "solutionIntro": "Penaxis built a custom system with connected parts:",
    "solutionPoints": [
      "Guest booking engine with room types, rate plans, extras and online payment",
      "Rate and availability calendar with restrictions and seasonal pricing",
      "Reservations desk for confirmations, changes, cancellations and guest records",
      "Revenue dashboard for occupancy, average rate, revenue and booking pace"
    ],
    "solutionNote": "Because the system is custom, booking rules and reports follow the operator's own policies. Confirmation and pre-arrival messages are sent by n8n workflows.",
    "ai": {
      "kind": "built",
      "intro": "Pricing suggestions and guest answers are assisted by AI, with the revenue manager in control.",
      "points": [
        {
          "title": "Rate suggestions",
          "text": "A forecasting model built with LightGBM proposes daily rates from booking pace, season and events."
        },
        {
          "title": "Guest questions",
          "text": "GPT-5.5 answers booking questions on the website from the hotel's own policies."
        },
        {
          "title": "Manager approval",
          "text": "Suggested rates are applied only when the revenue manager accepts them."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · Django · PostgreSQL · React · Redis · n8n · AWS"
      },
      {
        "label": "Integrations",
        "items": "Payment gateway · channel manager connection · email and SMS confirmations · LightGBM · GPT-5.5"
      }
    ],
    "impactIntro": "The operator sells rooms directly and manages rates and reporting in one system.",
    "impactPoints": [
      "Direct bookings taken online at any hour",
      "Rates and availability changed in one place",
      "Revenue and occupancy visible without manual reports",
      "Booking rules that match hotel policy"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "1",
        "label": "Custom-built system"
      },
      {
        "value": "3",
        "label": "Core modules (booking, rates, revenue reporting)"
      },
      {
        "value": "2",
        "label": "User sides (guests, hotel team)"
      },
      {
        "value": "24/7",
        "label": "Direct booking availability"
      }
    ],
    "cardImage": "/images/case-studies/px/px-003-card.webp",
    "image": "/images/case-studies/px/px-003-1.webp",
    "gridImage": "/images/case-studies/px/px-003-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-003-1.webp",
      "/images/case-studies/px/px-003-2.webp",
      "/images/case-studies/px/px-003-3.webp"
    ]
  },
  {
    "id": "PX-004",
    "slug": "delivery-app-growth-and-profitability-platform-for-restaurants",
    "draftStatus": "details",
    "title": "Delivery-App Growth and Profitability Platform for Restaurants in Saudi Arabia",
    "shortTitle": "Delivery-App Growth and Profitability Platform for Restaurants",
    "industry": "Food & Beverage",
    "tags": [
      "Food Delivery & Grocery"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "SaaS & MVP Development",
      "Data & Business Intelligence",
      "Systems & API Integration",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Python",
      "React",
      "PostgreSQL"
    ],
    "clientType": "Restaurant-technology company",
    "region": "Saudi Arabia",
    "blurb": "A SaaS platform that brings delivery-app sales, campaigns and compensation claims for restaurant branches into one dashboard.",
    "status": "delivered",
    "overview": "Restaurants in Saudi Arabia sell through several delivery apps at once. Each app has its own portal, promotions and statements, so owners could not see true profitability by branch and channel, and incorrect discounts and deductions went unclaimed.",
    "challenge": "The client, a restaurant-technology company, wanted a single platform for its restaurant customers: one view of delivery performance, tools to plan offers, and a managed process to recover money owed by delivery apps.",
    "solutionIntro": "Penaxis built the platform's four modules:",
    "solutionPoints": [
      "Performance dashboard with revenue, orders, ad spend and returns by app and branch",
      "Campaign tools to choose timing, channel and discount level for targeted offers",
      "Compensation recovery workflow that flags incorrect deductions and tracks each claim",
      "Profitability calculator that estimates delivery profit and opportunities for a restaurant"
    ],
    "solutionNote": "Data from each delivery app is normalised into one model, so every screen compares branches and channels on the same basis. Scheduled imports and claim follow-ups run as n8n workflows.",
    "ai": {
      "kind": "built",
      "intro": "Recommendations and claim handling are assisted by machine learning.",
      "points": [
        {
          "title": "Offer recommendations",
          "text": "A model trained on each restaurant's order history suggests the timing, channel and discount level for the next campaign."
        },
        {
          "title": "Deduction checks",
          "text": "Order lines are compared with delivery-app statements to flag deductions that look incorrect."
        },
        {
          "title": "Plain-language insights",
          "text": "GPT-5.5 summarises each week's results for owners in Arabic or English."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · PostgreSQL · React · TypeScript · n8n · AWS (Middle East region)"
      },
      {
        "label": "Integrations",
        "items": "Delivery-app data connections · statement and payout imports · email and WhatsApp notifications · LightGBM · GPT-5.5"
      }
    ],
    "impactIntro": "Restaurant teams manage delivery-app performance from one place.",
    "impactPoints": [
      "Sales, orders and ad spend compared across apps and branches",
      "Offers planned from data rather than guesswork",
      "Incorrect deductions identified and followed through to recovery",
      "A clear profitability picture for owners and operations managers"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "4",
        "label": "Platform modules"
      },
      {
        "value": "2",
        "label": "Interface languages (Arabic, English)"
      },
      {
        "value": "1",
        "label": "Dashboard across delivery apps"
      },
      {
        "value": "Multi-branch",
        "label": "Reporting by branch and delivery channel"
      }
    ],
    "cardImage": "/images/industries-page/food-delivery-and-grocery.webp",
    "image": "/images/industry-banners/food-delivery-and-grocery.webp",
    "gridImage": "/images/industry-banners/food-delivery-and-grocery.webp",
    "bannerImages": [
      "/images/industry-banners/food-delivery-and-grocery.webp"
    ]
  },
  {
    "id": "PX-014",
    "slug": "telehealth-platform-with-escripts-and-pharmacy-fulfilment-for-a-clinic",
    "draftStatus": "details",
    "title": "Telehealth Platform with eScripts and Pharmacy Fulfilment for a Clinic in Australia",
    "shortTitle": "Telehealth Platform with eScripts and Pharmacy Fulfilment for a Clinic",
    "industry": "Healthcare & Medical Clinics",
    "tags": [
      "Healthcare & Wellness"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "SaaS & MVP Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Telehealth clinic",
    "region": "Australia",
    "blurb": "Four connected web apps for patients, doctors, pharmacies and administrators, from booking to dispensed order.",
    "status": "delivered",
    "overview": "An Australian telehealth clinic was running consultations, prescriptions and pharmacy orders across separate tools. Patients had no single place to book, see their scripts and follow an order, and the clinic had no joined-up view across doctors and pharmacies.",
    "challenge": "The clinic wanted one platform covering the journey from onboarding and consent to consultation, electronic prescription, pharmacy choice, payment and order status, built to its own compliance guidance.",
    "solutionIntro": "Penaxis built Phase 1 as four web apps on one platform:",
    "solutionPoints": [
      "Patient app: onboarding and consent forms, booking with reminders, video consult link, scripts with status and repeats, pharmacy choice, ordering, card payment and order status",
      "Doctor app: consult workspace, patient records, notes and availability, with electronic prescriptions and repeats",
      "Pharmacy app: incoming scripts, order queue and status updates",
      "Admin app: dashboard and reports across doctors, pharmacies, consults and orders, with two-step login, role-based access and audit logs"
    ],
    "solutionNote": "The clinic keeps responsibility for clinical, prescribing and regulatory decisions, and the platform is built to its guidance. Later phases cover clinic operations and further connections.",
    "ai": {
      "kind": "next",
      "intro": "Phase 1 runs on forms, workflows and integrations rather than AI. The later phases are where AI comes in:",
      "points": [
        {
          "title": "Consult note-taking",
          "text": "Draft consultation notes prepared for the doctor to review, planned for a later phase."
        },
        {
          "title": "Script assistance",
          "text": "Suggested script details drawn from the consult record, always confirmed by the prescriber."
        },
        {
          "title": "Clinical control",
          "text": "Any AI feature stays under the clinic's own clinical and compliance decisions."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · FastAPI · PostgreSQL · AWS (Sydney)"
      },
      {
        "label": "Integrations",
        "items": "Parchment eScripts · Stripe · SMS and email · Google Meet or Zoom · Calendly · Google Calendar"
      }
    ],
    "impactIntro": "Patients, doctors, pharmacies and administrators work from one platform.",
    "impactPoints": [
      "One patient journey from consent to order status",
      "Electronic prescriptions issued inside the consult workflow",
      "Pharmacies receive scripts and update orders in the same system",
      "Audit logs and role-based access across every user type"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "4",
        "label": "Connected web apps"
      },
      {
        "value": "6",
        "label": "Connected services"
      },
      {
        "value": "2-step",
        "label": "Login with role-based access and audit logs"
      },
      {
        "value": "3",
        "label": "Delivery phases planned"
      }
    ],
    "cardImage": "/images/case-studies/px/px-014-card.webp",
    "image": "/images/case-studies/px/px-014-1.webp",
    "gridImage": "/images/case-studies/px/px-014-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-014-1.webp",
      "/images/case-studies/px/px-014-2.webp",
      "/images/case-studies/px/px-014-3.webp"
    ]
  },
  {
    "id": "PX-015",
    "slug": "clinic-website-and-custom-patient-crm-for-a-dental-clinic",
    "draftStatus": "details",
    "title": "Clinic Website and Custom Patient CRM for a Dental Clinic in Karachi",
    "shortTitle": "Clinic Website and Custom Patient CRM for a Dental Clinic",
    "industry": "Healthcare & Medical Clinics",
    "tags": [
      "Healthcare & Wellness"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "CRM & ERP Solutions",
      "Custom Software Development",
      "AI Chatbots & Voice Agents"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Dental clinic",
    "region": "Pakistan",
    "blurb": "A clinic website with online appointment requests feeding a custom CRM for patients, treatments and follow-ups.",
    "status": "delivered",
    "overview": "A dental clinic in Karachi relied on phone calls, WhatsApp messages and a paper diary. Patient history, treatment plans and recall dates lived in different places, and the website did little beyond listing a phone number.",
    "challenge": "The clinic wanted a professional website that brings in appointment requests and a CRM built around its own front-desk routine rather than a generic package.",
    "solutionIntro": "Penaxis built the website and CRM as one system:",
    "solutionPoints": [
      "Clinic website with treatments, dentist profiles and appointment requests",
      "Patient records with contact details, history and treatment plans",
      "Appointment calendar with status tracking and reminders",
      "Follow-up and recall lists, with basic reporting for the owner"
    ],
    "solutionNote": "Appointment requests from the website arrive in the CRM, so the front desk works from one list. Appointment reminders and recall messages are sent by n8n workflows.",
    "ai": {
      "kind": "built",
      "intro": "A WhatsApp assistant handles routine appointment requests.",
      "points": [
        {
          "title": "Appointment requests",
          "text": "Built with n8n and GPT-5.5, the assistant offers available slots and records the request in the CRM."
        },
        {
          "title": "Reminders and recalls",
          "text": "Messages are worded for each treatment type and sent at the right interval."
        },
        {
          "title": "No clinical advice",
          "text": "Questions about symptoms or treatment are passed to the clinic team."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · Python · Django · PostgreSQL · n8n · DigitalOcean"
      },
      {
        "label": "Integrations",
        "items": "WhatsApp reminders · SMS gateway · Google Business Profile · Google Analytics 4 · GPT-5.5"
      }
    ],
    "impactIntro": "The clinic manages enquiries, appointments and patient follow-up in one place.",
    "impactPoints": [
      "Appointment requests captured online at any hour",
      "Patient history and treatment plans in one record",
      "Recalls and follow-ups worked from a list rather than memory",
      "A website that reflects the standard of the clinic"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "2",
        "label": "Deliverables (website, custom CRM)"
      },
      {
        "value": "1",
        "label": "Record per patient"
      },
      {
        "value": "3",
        "label": "User roles (front desk, dentist, admin)"
      },
      {
        "value": "1",
        "label": "Appointment calendar across dentists"
      }
    ],
    "cardImage": "/images/industry-banners/healthcare-and-wellness.webp",
    "image": "/images/industry-banners/healthcare-and-wellness.webp",
    "gridImage": "/images/industry-banners/healthcare-and-wellness.webp",
    "bannerImages": [
      "/images/industry-banners/healthcare-and-wellness.webp"
    ]
  },
  {
    "id": "PX-016",
    "slug": "clinic-website-doctor-portal-and-paid-acquisition-for-a-telehealth-clinic",
    "draftStatus": "details",
    "title": "Clinic Website, Doctor Portal and Paid Acquisition for a Telehealth Clinic in Australia",
    "shortTitle": "Clinic Website, Doctor Portal and Paid Acquisition for a Telehealth Clinic",
    "industry": "Healthcare & Medical Clinics",
    "tags": [
      "Healthcare & Wellness"
    ],
    "services": [
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Performance Marketing",
      "Custom Software Development"
    ],
    "technologies": [
      "Next.js",
      "Meta Ads",
      "Google Ads"
    ],
    "clientType": "Telehealth clinic",
    "region": "Australia",
    "blurb": "A clinic website and doctor portal supported by Meta and Google advertising to bring in new patients.",
    "status": "delivered",
    "overview": "An Australian telehealth clinic needed a public presence that explained its service clearly and turned visitors into booked consultations. Its doctors also needed a place to sign in and manage their appointments.",
    "challenge": "The clinic wanted a website, a doctor portal and paid campaigns run as one programme by one partner, with advertising kept inside Australian rules for health services.",
    "solutionIntro": "Penaxis delivered connected pieces of work:",
    "solutionPoints": [
      "Clinic website with service pages, practitioner profiles and a booking path",
      "Doctor portal for sign-in, appointments and availability",
      "Meta and Google Ads campaigns with landing pages and conversion tracking",
      "Ongoing marketing support covering creative, budgets and reporting"
    ],
    "solutionNote": "Ad copy and landing pages follow the clinic's compliance guidance on health advertising. Leads from Meta and Google forms are routed into the booking flow by Make scenarios.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · FastAPI · PostgreSQL · Vercel"
      },
      {
        "label": "Integrations",
        "items": "Meta Ads · Google Ads · Google Analytics 4 · Google Tag Manager · Calendly · Make"
      }
    ],
    "impactIntro": "The clinic has one partner for its website, doctor portal and patient acquisition.",
    "impactPoints": [
      "A clear path from advert to booked consultation",
      "Doctors able to manage appointments online",
      "Campaign performance reported by channel",
      "Website and campaigns aligned to the clinic's compliance guidance"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "2",
        "label": "Paid channels (Meta, Google)"
      },
      {
        "value": "3",
        "label": "Workstreams (website, doctor portal, marketing)"
      },
      {
        "value": "1",
        "label": "Booking path from advert to consultation"
      },
      {
        "value": "1",
        "label": "Partner for build and campaigns"
      }
    ],
    "cardImage": "/images/industry-banners/healthcare-and-wellness.webp",
    "image": "/images/industry-banners/healthcare-and-wellness.webp",
    "gridImage": "/images/industry-banners/healthcare-and-wellness.webp",
    "bannerImages": [
      "/images/industry-banners/healthcare-and-wellness.webp"
    ]
  },
  {
    "id": "PX-018",
    "slug": "corporate-website-for-a-plant-based-medicines-producer",
    "draftStatus": "details",
    "title": "Corporate Website for a Plant-Based Medicines Producer in Australia",
    "shortTitle": "Corporate Website for a Plant-Based Medicines Producer",
    "industry": "Pharmaceuticals & Life Sciences",
    "tags": [
      "Pharmaceuticals & Life Sciences"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "Webflow",
      "JavaScript",
      "Cloudflare"
    ],
    "clientType": "Plant-based medicines producer",
    "region": "Australia",
    "blurb": "A corporate website presenting research, cultivation and manufacturing for a licensed plant-based medicines producer.",
    "status": "delivered",
    "overview": "An Australian producer of plant-based medicines works in a tightly regulated field. Its website needed to explain research, cultivation and manufacturing to partners and the healthcare sector without making therapeutic claims.",
    "challenge": "The company wanted a credible, modern corporate site that its own team could keep up to date.",
    "solutionIntro": "Penaxis designed and built the website:",
    "solutionPoints": [
      "Information architecture and page design for a regulated audience",
      "Company, process and facility pages",
      "Partnership and contact enquiry forms",
      "Content management set-up and training for the client team"
    ],
    "solutionNote": "Wording is kept factual and free of therapeutic claims.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Webflow · JavaScript · Cloudflare"
      },
      {
        "label": "Integrations",
        "items": "Google Analytics 4 · Google Search Console · enquiry forms to email"
      }
    ],
    "impactIntro": "The company has a website that matches the standard of its operations.",
    "impactPoints": [
      "A clear account of what the company does and how",
      "Enquiries from partners captured in a structured form",
      "Content the client team can update without a developer",
      "Wording suited to a regulated sector"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "1",
        "label": "Corporate website"
      },
      {
        "value": "3",
        "label": "Business areas presented (research, cultivation, manufacturing)"
      },
      {
        "value": "2",
        "label": "Audiences (partners, healthcare sector)"
      },
      {
        "value": "CMS",
        "label": "Content managed by the client team"
      }
    ],
    "cardImage": "/images/industries-page/pharmaceuticals-and-life-sciences.webp",
    "image": "/images/industry-banners/pharmaceuticals-and-life-sciences.webp",
    "gridImage": "/images/industry-banners/pharmaceuticals-and-life-sciences.webp",
    "bannerImages": [
      "/images/industry-banners/pharmaceuticals-and-life-sciences.webp"
    ]
  },
  {
    "id": "PX-026",
    "slug": "database-reactivation-and-outbound-email-programme-for-a-luxury-brokerage",
    "draftStatus": "details",
    "title": "Database Reactivation and Outbound Email Programme for a Luxury Brokerage in South Florida",
    "shortTitle": "Database Reactivation and Outbound Email Programme for a Luxury Brokerage",
    "industry": "Real Estate & Property Management",
    "tags": [
      "Real Estate & Property"
    ],
    "services": [
      "digital-transformation",
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Fractional Sales & Lead Generation",
      "CRM & ERP Solutions",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Instantly",
      "Zoho Mail",
      "Cloudflare"
    ],
    "clientType": "Luxury waterfront real-estate brokerage",
    "region": "United States",
    "blurb": "A dormant contact database cleaned, segmented and re-engaged through a warmed sending infrastructure.",
    "status": "delivered",
    "overview": "A brokerage specialising in waterfront property in South Florida held more than 30,000 contacts gathered over years. Most had not heard from the firm in a long time, and sending to the whole list from the main domain risked its email reputation.",
    "challenge": "The principals wanted to revive the database carefully and to be seen as the authority on their local market, not just another agent's mailing.",
    "solutionIntro": "Penaxis set up the infrastructure and runs the programme in stages:",
    "solutionPoints": [
      "",
      "Secondary sending domain with authentication records and a gradual warm-up",
      "Sequenced outreach built around market insight, with replies routed to agents",
      "Supporting carousel and email content positioning the principals as market authorities"
    ],
    "solutionNote": "List verification, de-duplication and segmentation by relationship and recency Unsubscribes and bounces are synced back so the database stays clean.",
    "ai": {
      "kind": "built",
      "intro": "AI helps personalise at volume and sort replies.",
      "points": [
        {
          "title": "Segment-aware drafts",
          "text": "Claude Sonnet 5.5 drafts email variants for each contact segment from the brokerage's listings and tone."
        },
        {
          "title": "Reply sorting",
          "text": "Replies are tagged as interested, later or unsubscribe so agents call the warm ones first."
        },
        {
          "title": "Human send-off",
          "text": "Every sequence is approved by the brokerage before it goes out."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Instantly · Zoho Mail · Cloudflare DNS · Google Sheets and CRM export"
      },
      {
        "label": "Integrations",
        "items": "Email verification service · SPF, DKIM and DMARC · Instagram · calendar booking links · Claude Sonnet 5.5"
      }
    ],
    "impactIntro": "The brokerage can now contact its own database safely and with something worth reading.",
    "impactPoints": [
      "",
      "Contacts segmented so messages fit the relationship",
      "Replies handled by agents with context",
      "A repeatable routine instead of a one-off blast"
    ],
    "impactNote": "Main domain protected by separate sending infrastructure",
    "metrics": [
      {
        "value": "30,000+",
        "label": "Contacts in the database"
      },
      {
        "value": "4",
        "label": "Audience segments"
      },
      {
        "value": "3",
        "label": "Channels (email, Instagram, outbound)"
      },
      {
        "value": "1",
        "label": "Separate sending domain warmed"
      }
    ],
    "cardImage": "/images/industries-page/real-estate-and-property-management.webp",
    "image": "/images/industry-banners/real-estate-and-property.webp",
    "gridImage": "/images/industry-banners/real-estate-and-property.webp",
    "bannerImages": [
      "/images/industry-banners/real-estate-and-property.webp"
    ]
  },
  {
    "id": "PX-032",
    "slug": "b2b-social-media-content-programme-for-a-construction-estimating-firm",
    "draftStatus": "details",
    "title": "B2B Social Media Content Programme for a Construction Estimating Firm in Australia",
    "shortTitle": "B2B Social Media Content Programme for a Construction Estimating Firm",
    "industry": "Construction & Engineering",
    "tags": [
      "Construction & Engineering"
    ],
    "services": [
      "sales-growth"
    ],
    "subServices": [
      "Social Media Marketing"
    ],
    "technologies": [
      "LinkedIn",
      "Canva",
      "Meta Business Suite"
    ],
    "clientType": "B2B construction estimating company",
    "region": "Australia",
    "blurb": "Three months of publication-ready content calendars for a firm selling estimating services to builders.",
    "status": "delivered",
    "overview": "An Australian firm providing estimating and take-off services to builders and subcontractors had expert knowledge but an irregular social presence. Posts appeared when someone had time, and looked different each month.",
    "challenge": "The firm wanted a planned, consistent programme it could publish from directly, written for an Australian trade audience and tied to local dates.",
    "solutionIntro": "Penaxis produced the full programme:",
    "solutionPoints": [
      "Content pillars covering cost control, tender readiness, process and company credibility",
      "Monthly calendars on a fixed 19-post structure",
      "Captions, visual direction and formats for every post",
      "Australian observances and industry dates built into the schedule"
    ],
    "solutionNote": "Each month is delivered ready to schedule, so the client's team only needs to approve and publish.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "LinkedIn · Facebook · Instagram · Canva · Meta Business Suite"
      },
      {
        "label": "Integrations",
        "items": "Scheduling tool · shared approval sheet"
      }
    ],
    "impactIntro": "The firm now publishes to a plan instead of as time allows.",
    "impactPoints": [
      "Consistent voice and look across three months",
      "Posts written for builders and subcontractors",
      "Local dates and observances covered",
      "A reusable structure for future months"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "3",
        "label": "Months of calendars delivered"
      },
      {
        "value": "19",
        "label": "Posts per month (fixed structure)"
      },
      {
        "value": "57",
        "label": "Publication-ready posts"
      },
      {
        "value": "3",
        "label": "Post formats"
      }
    ],
    "cardImage": "/images/industries-page/construction-and-engineering.webp",
    "image": "/images/industry-banners/construction-and-engineering.webp",
    "gridImage": "/images/industry-banners/construction-and-engineering.webp",
    "bannerImages": [
      "/images/industry-banners/construction-and-engineering.webp"
    ]
  },
  {
    "id": "PX-039",
    "slug": "showroom-website-for-a-luxury-private-number-plate-dealer",
    "draftStatus": "details",
    "title": "Showroom Website for a Luxury Private Number Plate Dealer in the UK",
    "shortTitle": "Showroom Website for a Luxury Private Number Plate Dealer",
    "industry": "Automotive & Mobility",
    "tags": [
      "Automotive & Auto Care"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "WordPress",
      "PHP",
      "MySQL"
    ],
    "clientType": "Private number plate dealer",
    "region": "United Kingdom",
    "blurb": "A premium website for a dealer in high-value private registrations, built around search, presentation and private enquiry.",
    "status": "delivered",
    "overview": "A UK dealer in high-value private registrations sells plates that can cost as much as the cars they sit on. Buyers at this level expect discretion and presentation, yet most plate websites are built for volume and bargain-hunting.",
    "challenge": "The dealer wanted a website that presents each registration as a luxury item and leads to a private enquiry rather than a basket.",
    "solutionIntro": "Penaxis designed and built the website:",
    "solutionPoints": [
      "Luxury visual design with large plate renders and minimal navigation",
      "Stock listing with search by letters, numbers and style",
      "Enquiry and sell-your-registration forms routed to the dealer",
      "Guides on transfers and ownership written for search visibility"
    ],
    "solutionNote": "The dealer adds and removes registrations without a developer. Each enquiry is passed by Zapier to the dealer's inbox, WhatsApp and lead sheet.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "WordPress · PHP · MySQL · JavaScript · Cloudflare"
      },
      {
        "label": "Integrations",
        "items": "Zapier · enquiry forms to email and WhatsApp · Google Analytics 4 · Google Search Console"
      }
    ],
    "impactIntro": "The dealer has an online showroom that suits the value of its stock.",
    "impactPoints": [
      "Registrations presented as premium items",
      "Enquiries arrive with the registration and buyer details attached",
      "Stock kept current by the dealer's own team",
      "Content that answers buyers' transfer questions"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "1",
        "label": "Showroom website"
      },
      {
        "value": "UK",
        "label": "Market served"
      },
      {
        "value": "3",
        "label": "Routes to enquiry (form, phone, WhatsApp)"
      },
      {
        "value": "1",
        "label": "Stock list managed by the dealer"
      }
    ],
    "cardImage": "/images/case-studies/px/px-039-card.webp",
    "image": "/images/case-studies/px/px-039-1.webp",
    "gridImage": "/images/case-studies/px/px-039-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-039-1.webp",
      "/images/case-studies/px/px-039-2.webp",
      "/images/case-studies/px/px-039-3.webp"
    ]
  },
  {
    "id": "PX-046",
    "slug": "production-workforce-and-payroll-erp-for-an-embroidery-exporter",
    "draftStatus": "details",
    "title": "Production, Workforce and Payroll ERP for an Embroidery Exporter in Bangladesh",
    "shortTitle": "Production, Workforce and Payroll ERP for an Embroidery Exporter",
    "industry": "Manufacturing & Industrial",
    "tags": [
      "Manufacturing & Industrial"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "CRM & ERP Solutions",
      "Custom Software Development",
      "Business Process Consulting"
    ],
    "technologies": [
      "Django",
      "PostgreSQL",
      "React"
    ],
    "clientType": "Embroidery factory exporting to international buyers",
    "region": "Bangladesh",
    "blurb": "An ERP that tracks each embroidery order from design to dispatch and manages machines, shifts, payroll and the buyer ledger.",
    "status": "delivered",
    "overview": "An embroidery factory in Bangladesh producing for international buyers tracked orders, machine allocation and wages across registers and spreadsheets. Managers could not see where an order stood, which operators were on which machines, or what each buyer owed without asking several people.",
    "challenge": "The owners wanted one system that follows each order through the design and production process, assigns people to machines by shift, calculates salaries and bonuses, and keeps a ledger for every export customer.",
    "solutionIntro": "Penaxis built the ERP around the factory's own process:",
    "solutionPoints": [
      "Order and design tracking that shows each job's stage from design approval to dispatch",
      "Allocation of operators to machines, with shift planning and attendance",
      "Payroll with salaries, overtime and bonuses",
      "Customer ledger with invoices, receipts and outstanding balances for export buyers"
    ],
    "solutionNote": "The production flow uses the same stage-and-ownership approach Penaxis applies to made-to-order manufacturing, adapted to embroidery machines and shifts.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Django · PostgreSQL · React · TypeScript · Docker · AWS"
      },
      {
        "label": "Integrations",
        "items": "Accounting export · SMS notifications · email reports"
      }
    ],
    "impactIntro": "Owners and managers run orders, people and money from one system.",
    "impactPoints": [
      "Every order's position in the process visible at a glance",
      "Operators and machines planned by shift",
      "Wages and bonuses calculated from recorded attendance",
      "A current balance for every export buyer"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "5",
        "label": "Modules (orders, production, workforce, payroll, ledger)"
      },
      {
        "value": "1",
        "label": "Ledger per export buyer"
      },
      {
        "value": "3",
        "label": "Pay components (salary, overtime, bonus)"
      },
      {
        "value": "1",
        "label": "Live view of where each order stands"
      }
    ],
    "cardImage": "/images/industries-page/manufacturing-and-industrial.webp",
    "image": "/images/industry-banners/manufacturing-and-industrial.webp",
    "gridImage": "/images/industry-banners/manufacturing-and-industrial.webp",
    "bannerImages": [
      "/images/industry-banners/manufacturing-and-industrial.webp"
    ]
  },
  {
    "id": "PX-049",
    "slug": "b2b-trade-portal-for-a-general-trading-company",
    "draftStatus": "details",
    "title": "B2B Trade Portal for a General Trading Company in Dubai",
    "shortTitle": "B2B Trade Portal for a General Trading Company",
    "industry": "Wholesale & Distribution",
    "tags": [
      "Wholesale & Distribution"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Custom Software Development"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "General trading company",
    "region": "United Arab Emirates",
    "blurb": "A trade portal for a general trading company covering services, products, global reach and structured enquiries.",
    "status": "delivered",
    "overview": "A Dubai-based general trading company with supply and procurement operations across many countries had no digital front door that matched the scale of its business. Buyers could not see what it trades or raise a structured enquiry.",
    "challenge": "The company wanted a trade portal that presents its services, products and reach, and captures serious enquiries in a form its team can act on.",
    "solutionIntro": "Penaxis designed and built the portal:",
    "solutionPoints": [
      "Brand-led design with a dark, premium look and an animated global-reach map",
      "Services, products and global reach sections",
      "Trade enquiry and contact flows routed to the sales team",
      "Responsive build, performance tuning and handover"
    ],
    "solutionNote": "The portal has been built and handed over; public launch follows the client's final approval.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · Django · PostgreSQL · Vercel"
      },
      {
        "label": "Integrations",
        "items": "Enquiry routing with n8n · email notifications · Google Analytics 4 · interactive map library"
      }
    ],
    "impactIntro": "The company has a portal ready to present its trading business online.",
    "impactPoints": [
      "Services and product categories set out clearly for buyers",
      "Enquiries captured with the details the sales team needs",
      "A design that reflects an established trading group",
      "Content the client can extend as its range grows"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "6",
        "label": "Service lines presented"
      },
      {
        "value": "6",
        "label": "Site sections"
      },
      {
        "value": "1",
        "label": "Structured trade enquiry flow"
      },
      {
        "value": "Dubai",
        "label": "Trading hub the portal represents"
      }
    ],
    "cardImage": "/images/industries-page/wholesale-and-distribution.webp",
    "image": "/images/industry-banners/wholesale-and-distribution.webp",
    "gridImage": "/images/industry-banners/wholesale-and-distribution.webp",
    "bannerImages": [
      "/images/industry-banners/wholesale-and-distribution.webp"
    ]
  },
  {
    "id": "PX-053",
    "slug": "service-marketplace-saas-with-wallet-and-escrow-payments",
    "draftStatus": "details",
    "title": "Service Marketplace SaaS with Wallet and Escrow Payments in Qatar",
    "shortTitle": "Service Marketplace SaaS with Wallet and Escrow Payments",
    "industry": "Technology, SaaS & Startups",
    "tags": [
      "Software, IT & SaaS",
      "Home Services & Maintenance"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "SaaS & MVP Development",
      "Custom Software Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "React",
      "Node.js",
      "MongoDB"
    ],
    "clientType": "Service marketplace start-up",
    "region": "Qatar",
    "blurb": "A two-sided platform where service providers such as plumbers register, apply for jobs and are paid through a wallet and escrow system.",
    "status": "delivered",
    "overview": "People in Qatar looking for a plumber, electrician or other tradesperson relied on word of mouth and classifieds, while providers had no steady source of work. Neither side had protection once money changed hands.",
    "challenge": "The founders wanted a SaaS platform for service providers and service receivers: providers register and apply for jobs, customers choose who to hire, and payment is held safely until the work is done.",
    "solutionIntro": "Penaxis built the marketplace end to end:",
    "solutionPoints": [
      "",
      "Job posting and applicant selection for customers",
      "Wallet for top-ups and payouts, with escrow holding funds until a job is completed",
      "Admin console for users, jobs, disputes and transactions"
    ],
    "solutionNote": "Provider registration, profiles and job applications across service categories Images and documents are stored and optimised through a cloud media service, and the platform runs on a virtual private server.",
    "ai": {
      "kind": "next",
      "intro": "The platform runs on matching rules, a wallet and escrow rather than AI. With transaction data in place, AI can add:",
      "points": [
        {
          "title": "Job matching",
          "text": "Rank providers for each job by skills, area, ratings and response time."
        },
        {
          "title": "Fraud signals",
          "text": "Flag unusual wallet and escrow activity for admin review."
        },
        {
          "title": "Dispute summaries",
          "text": "Summarise chat and job history so admins resolve disputes faster."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React · Node.js · TypeScript · MongoDB · Hostinger VPS · Cloudinary"
      },
      {
        "label": "Integrations",
        "items": "Payment gateway · email and SMS notifications · Cloudinary media storage"
      }
    ],
    "impactIntro": "Providers and customers find each other and transact on one platform.",
    "impactPoints": [
      "",
      "Customers compare applicants before hiring",
      "Payment protected by escrow until the work is complete",
      "A wallet history both sides can check"
    ],
    "impactNote": "Providers find and apply for work in one place",
    "metrics": [
      {
        "value": "2",
        "label": "User sides (providers, customers)"
      },
      {
        "value": "2",
        "label": "Payment mechanisms (wallet, escrow)"
      },
      {
        "value": "3",
        "label": "User roles including admin"
      },
      {
        "value": "1",
        "label": "Platform for posting, applying and paying"
      }
    ],
    "cardImage": "/images/industries-page/technology-saas-and-startups.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-058",
    "slug": "ai-powered-multilingual-receptionist-and-visitor-kiosk",
    "draftStatus": "details",
    "title": "AI-Powered Multilingual Receptionist and Visitor Kiosk",
    "shortTitle": "AI-Powered Multilingual Receptionist and Visitor Kiosk",
    "industry": "Education & EdTech",
    "tags": [
      "Education & EdTech"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "AI Chatbots & Voice Agents",
      "Custom Software Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "React",
      "Python",
      "Azure AI Speech"
    ],
    "clientType": "Private school",
    "region": "United Arab Emirates",
    "blurb": "A touchscreen kiosk with a conversational assistant that greets visitors, answers questions and manages check-in.",
    "status": "delivered",
    "overview": "A school reception handled parents, contractors and prospective families at the same desk, in several languages, while answering phones. Visitor logs were on paper and common questions consumed staff time.",
    "challenge": "The school wanted a kiosk that could speak with visitors, register them properly and call a member of staff when needed.",
    "solutionIntro": "Penaxis designed and built the kiosk software:",
    "solutionPoints": [
      "",
      "Visitor registration with host notification and badge printing",
      "Wayfinding and admissions information",
      "Staff console for content, visitor records and reports"
    ],
    "solutionNote": "Voice and touch assistant answering questions from school-approved content The assistant hands over to reception whenever a request falls outside its approved content.",
    "ai": {
      "kind": "built",
      "intro": "Speech and language models are tuned for a noisy lobby and a young audience.",
      "points": [
        {
          "title": "Speech in and out",
          "text": "Azure AI Speech handles recognition and natural voices in each supported language."
        },
        {
          "title": "Grounded assistant",
          "text": "Gemini 3.5 Flash answers from the school's own handbook, calendar and directory, with strict topic limits."
        },
        {
          "title": "Safeguards",
          "text": "Content filters and a short allowed-topic list keep conversations appropriate; unknown questions go to staff."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React (kiosk app) · Python · FastAPI · PostgreSQL · Azure"
      },
      {
        "label": "Integrations",
        "items": "Azure AI Speech · Gemini 3.5 Flash · badge printer · staff notification by SMS or Teams"
      }
    ],
    "impactIntro": "The kiosk is designed to take routine greeting, questions and sign-in off the reception desk.",
    "impactPoints": [
      "",
      "A digital visitor record with host notification",
      "Consistent answers to common questions",
      "Reception staff available for people who need them"
    ],
    "impactNote": "Visitors welcomed in their own language",
    "metrics": [
      {
        "value": "43-inch",
        "label": "Touchscreen kiosk"
      },
      {
        "value": "3",
        "label": "Languages (to be confirmed)"
      },
      {
        "value": "2",
        "label": "Interaction modes (voice, touch)"
      },
      {
        "value": "1",
        "label": "Visitor log"
      }
    ],
    "cardImage": "/images/case-studies/px/px-058-card.webp",
    "image": "/images/case-studies/px/px-058-1.webp",
    "gridImage": "/images/case-studies/px/px-058-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-058-1.webp",
      "/images/case-studies/px/px-058-2.webp",
      "/images/case-studies/px/px-058-3.webp"
    ]
  },
  {
    "id": "PX-063",
    "slug": "generative-ai-knowledge-chatbot-for-a-technology-services-company",
    "draftStatus": "details",
    "title": "Generative AI Knowledge Chatbot for a Technology Services Company",
    "shortTitle": "Generative AI Knowledge Chatbot for a Technology Services Company",
    "industry": "IT & Managed Services",
    "tags": [
      "Software, IT & SaaS"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "AI Chatbots & Voice Agents",
      "LLM & RAG Solutions",
      "Systems & API Integration"
    ],
    "technologies": [
      "Dify",
      "Python",
      "Command A+"
    ],
    "clientType": "Technology services company",
    "region": "Denmark",
    "blurb": "A chatbot that answers questions from the company's own documents and hands over to a person when unsure.",
    "status": "delivered",
    "overview": "A technology services company answered the same questions about its services, processes and documentation many times a day. Answers lived across documents, wikis and individual inboxes.",
    "challenge": "The company wanted a chatbot that answers from its own approved content, shows where each answer came from, and passes anything uncertain to a person.",
    "solutionIntro": "Penaxis built a retrieval-based chatbot:",
    "solutionPoints": [
      "",
      "Chat interface with cited answers and feedback buttons",
      "Hand-over to a person with the conversation attached",
      "Admin console for sources, access and unanswered questions"
    ],
    "solutionNote": "Ingestion of documents and pages into a searchable knowledge base Access rules are applied before retrieval, so the chatbot only draws on content the person asking is allowed to see. Document syncing runs on scheduled n8n workflows. The chatbot flow is built in Dify so the client's team can adjust prompts and sources.",
    "ai": {
      "kind": "built",
      "intro": "A retrieval-grounded chatbot answers from the company's own documents and says when it does not know.",
      "points": [
        {
          "title": "Retrieval",
          "text": "Cohere Embed v4 embeddings stored in pgvector find the passages relevant to each question."
        },
        {
          "title": "Answering",
          "text": "Cohere Command A+ writes answers only from the retrieved passages and cites the source document."
        },
        {
          "title": "Escalation",
          "text": "Low-confidence or sensitive questions are passed to a person with the conversation attached."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Dify (self-hosted) · Python · FastAPI · PostgreSQL with pgvector · n8n · Google Cloud Run"
      },
      {
        "label": "Integrations",
        "items": "Cohere Command A+ · Cohere Embed v4 · document and wiki connectors · email hand-over"
      }
    ],
    "impactIntro": "Routine questions are answered at once from approved content.",
    "impactPoints": [
      "",
      "Staff time released from repeat questions",
      "Gaps in documentation made visible",
      "A clear route to a person when needed"
    ],
    "impactNote": "Consistent answers with sources shown",
    "metrics": [
      {
        "value": "1",
        "label": "Chatbot on the company's own knowledge"
      },
      {
        "value": "100%",
        "label": "Answers shown with sources"
      },
      {
        "value": "2",
        "label": "Channels (website, internal)"
      },
      {
        "value": "<5 s",
        "label": "Target response time"
      }
    ],
    "cardImage": "/images/industries-page/it-and-managed-services.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-064",
    "slug": "business-development-and-sales-outreach-platform-with-pipeline-management",
    "draftStatus": "details",
    "title": "Business Development and Sales Outreach Platform with Pipeline Management",
    "shortTitle": "Business Development and Sales Outreach Platform with Pipeline Management",
    "industry": "Professional & Business Services",
    "tags": [
      "Consulting, Staffing & Immigration",
      "Software, IT & SaaS"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "SaaS & MVP Development",
      "AI & Workflow Automation",
      "CRM & ERP Solutions"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "CrewAI"
    ],
    "clientType": "B2B consultancy and outsourced sales team",
    "region": "United Kingdom",
    "blurb": "A platform that plans multichannel outreach, drafts personalised messages and tracks every prospect through the pipeline.",
    "status": "delivered",
    "overview": "A business-development team prospected on LinkedIn and email using spreadsheets, browser tabs and reminders. Follow-ups were missed, two people contacted the same prospect, and nobody could say which messages led to meetings.",
    "challenge": "The client wanted one tool to plan outreach, keep messages personal, and manage the pipeline from first touch to proposal.",
    "solutionIntro": "Penaxis built a purpose-made outreach and pipeline platform:",
    "solutionPoints": [
      "Prospect lists with import, enrichment, de-duplication and ownership",
      "Sequences combining LinkedIn steps, email and call tasks with reply detection",
      "Message drafting with templates, personalisation fields and approval",
      "Pipeline, meeting tracking and performance reporting by campaign and sender"
    ],
    "solutionNote": "LinkedIn activity is paced within daily limits per user account, and sending stops automatically when a prospect replies.",
    "ai": {
      "kind": "built",
      "intro": "AI drafts and prioritises; people decide what is sent.",
      "points": [
        {
          "title": "Personalised drafts",
          "text": "A CrewAI research agent uses Perplexity Sonar Pro to gather sourced facts about each company, and Claude Sonnet 5.5 writes first messages from the prospect's role, company and a chosen angle, in the sender's voice."
        },
        {
          "title": "Reply classification",
          "text": "A small self-hosted Phi-4 model tags incoming replies as interested, not now, referral or opt-out, and the sequence adjusts."
        },
        {
          "title": "Next-best action",
          "text": "Prospects are ranked each morning by engagement and stage so the team starts with the warmest conversations."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · FastAPI · CrewAI · PostgreSQL · Redis · Celery · n8n · AWS"
      },
      {
        "label": "Integrations",
        "items": "Email (Google Workspace, Microsoft 365) · LinkedIn task workflow via browser extension · calendar booking · Claude Sonnet 5.5 · CRM export · Phi-4 (reply classification) · Perplexity Sonar Pro"
      }
    ],
    "impactIntro": "The team works one prioritised list and can see what produces meetings.",
    "impactPoints": [
      "No prospect contacted twice by different people",
      "Follow-ups scheduled rather than remembered",
      "Personal messages produced faster, with human approval",
      "Pipeline and campaign results in one view"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "3",
        "label": "Outreach channels coordinated"
      },
      {
        "value": "5",
        "label": "Pipeline stages"
      },
      {
        "value": "3",
        "label": "User roles"
      },
      {
        "value": "100%",
        "label": "Messages approved by a person before sending"
      }
    ],
    "cardImage": "/images/industries-page/professional-and-business-services.webp",
    "image": "/images/industry-banners/consulting-staffing-and-immigration.webp",
    "gridImage": "/images/industry-banners/consulting-staffing-and-immigration.webp",
    "bannerImages": [
      "/images/industry-banners/consulting-staffing-and-immigration.webp"
    ]
  },
  {
    "id": "PX-067",
    "slug": "human-resource-management-platform-for-a-software-company",
    "draftStatus": "details",
    "title": "Human Resource Management Platform for a Software Company in Munich",
    "shortTitle": "Human Resource Management Platform for a Software Company",
    "industry": "Recruitment & Human Resources",
    "tags": [
      "Consulting, Staffing & Immigration",
      "Software, IT & SaaS"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Mobile App Development",
      "CRM & ERP Solutions"
    ],
    "technologies": [
      "WordPress",
      "Python",
      "Flutter"
    ],
    "clientType": "Software company",
    "region": "Germany",
    "blurb": "A web and mobile HR system for check-in and check-out, overtime, leave, contracts and employee records.",
    "status": "delivered",
    "overview": "A software company in Munich tracked working hours, overtime and leave in spreadsheets, with contracts and employee details kept in separate folders. As the team grew, HR spent days each month reconciling hours and chasing documents.",
    "challenge": "The company wanted one HR platform on web and mobile: employees check in and out, overtime is calculated automatically, and contracts, dates of birth and other records sit with each employee.",
    "solutionIntro": "Penaxis built the platform in modules:",
    "solutionPoints": [
      "Check-in and check-out on web and mobile, with daily and monthly timesheets",
      "Overtime calculation and approval, with balances visible to employees",
      "Leave requests, approvals and holiday calendars",
      "Employee records with contracts, key dates such as birthdays and contract renewals, and documents"
    ],
    "solutionNote": "The employee portal uses a WordPress front end connected to a custom API, with a companion mobile app for check-ins and requests.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "WordPress (portal front end) · Python · Django · PostgreSQL · Flutter · Redis · Hetzner Cloud (Germany)"
      },
      {
        "label": "Integrations",
        "items": "Email notifications · Firebase Cloud Messaging · calendar sync · payroll export"
      }
    ],
    "impactIntro": "HR and employees work from one set of records.",
    "impactPoints": [
      "Working hours recorded at the moment of check-in and check-out",
      "Overtime calculated the same way for everyone",
      "Contracts and key dates tracked with reminders",
      "Employees see their own hours, balances and requests"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "2",
        "label": "Platforms (web, mobile)"
      },
      {
        "value": "5",
        "label": "Core areas (time, overtime, leave, contracts, records)"
      },
      {
        "value": "3",
        "label": "User roles (employee, manager, HR)"
      },
      {
        "value": "1",
        "label": "Record per employee"
      }
    ],
    "cardImage": "/images/case-studies/px/px-067-card.webp",
    "image": "/images/case-studies/px/px-067-1.webp",
    "gridImage": "/images/case-studies/px/px-067-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-067-1.webp",
      "/images/case-studies/px/px-067-2.webp",
      "/images/case-studies/px/px-067-3.webp"
    ]
  },
  {
    "id": "PX-070",
    "slug": "ai-avatar-video-production-pipeline-for-online-course-creation",
    "draftStatus": "details",
    "title": "AI Avatar Video Production Pipeline for Online Course Creation",
    "shortTitle": "AI Avatar Video Production Pipeline for Online Course Creation",
    "industry": "Personal Brands & Professionals",
    "tags": [
      "Personal Brands & Professionals",
      "Education & EdTech"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "AI & Workflow Automation",
      "SaaS & MVP Development",
      "Custom Software Development"
    ],
    "technologies": [
      "HeyGen API",
      "ElevenLabs",
      "n8n"
    ],
    "clientType": "Course creator and subject-matter expert",
    "region": "United States",
    "blurb": "A custom AI avatar and workflow that turns scripts into presenter-led lessons without filming.",
    "status": "delivered",
    "overview": "An expert selling online courses recorded every lesson personally. Each course took months of filming and editing, small updates meant re-recording, and new topics queued behind production time.",
    "challenge": "The client wanted a digital version of themselves that could present new lessons from approved scripts, with their own voice, and a repeatable route from outline to published course.",
    "solutionIntro": "Penaxis created the avatar and the production pipeline around it:",
    "solutionPoints": [
      "",
      "Script workflow from outline to reviewed lesson script with slide cues",
      "Automated rendering, captioning and brand-templated video assembly",
      "Publishing to the course platform with notes and quizzes"
    ],
    "solutionNote": "Studio capture session and avatar and voice set-up with recorded consent The client approves every script and final video; the avatar is used only for their own courses.",
    "ai": {
      "kind": "built",
      "intro": "Several specialised models are chained, each doing one job.",
      "points": [
        {
          "title": "Avatar video",
          "text": "HeyGen's Avatar IV model renders the instructor's digital twin from each approved script."
        },
        {
          "title": "Voice",
          "text": "An ElevenLabs professional voice clone provides narration that matches the instructor's delivery."
        },
        {
          "title": "Script support",
          "text": "Claude Sonnet 5.5 turns outlines into draft lesson scripts and quiz questions for the instructor to edit."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "n8n · Python · HeyGen API · ElevenLabs API · FFmpeg · cloud storage"
      },
      {
        "label": "Integrations",
        "items": "Course platform (Kajabi or Teachable) · Google Docs · Claude Sonnet 5.5 · captioning service"
      }
    ],
    "impactIntro": "New lessons are produced from a script rather than a filming day.",
    "impactPoints": [
      "",
      "Consistent on-screen presentation across lessons",
      "Short promotional clips produced from the same assets",
      "The expert's time moved from recording to content"
    ],
    "impactNote": "Course updates made by editing text",
    "metrics": [
      {
        "value": "1",
        "label": "Custom avatar of the instructor"
      },
      {
        "value": "1",
        "label": "Cloned voice (with consent)"
      },
      {
        "value": "5",
        "label": "Pipeline stages"
      },
      {
        "value": "2",
        "label": "Output formats (lesson, short promo)"
      }
    ],
    "cardImage": "/images/industries-page/personal-brands-and-professionals.webp",
    "image": "/images/industry-banners/personal-brands-and-professionals.webp",
    "gridImage": "/images/industry-banners/personal-brands-and-professionals.webp",
    "bannerImages": [
      "/images/industry-banners/personal-brands-and-professionals.webp"
    ]
  },
  {
    "id": "PX-072",
    "slug": "interactive-3d-virtual-museum-for-a-private-cricket-memorabilia-collection",
    "draftStatus": "details",
    "title": "Interactive 3D Virtual Museum for a Private Cricket Memorabilia Collection",
    "shortTitle": "Interactive 3D Virtual Museum for a Private Cricket Memorabilia Collection",
    "industry": "Personal Brands & Professionals",
    "tags": [
      "Personal Brands & Professionals"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Custom Software Development"
    ],
    "technologies": [
      "Three.js",
      "React",
      "Next.js"
    ],
    "clientType": "Private collector",
    "region": "Pakistan",
    "blurb": "A browser-based 3D gallery presenting more than 2,000 pieces of cricket memorabilia as a virtual museum.",
    "status": "delivered",
    "overview": "A private collector had built up more than 2,000 pieces of cricket memorabilia over decades. The collection sat in rooms that only a few visitors could ever see, and the stories behind the pieces were held in the owner's memory.",
    "challenge": "The owner wanted a virtual museum: an interactive 3D gallery anyone could walk through online, with every item catalogued and its story told.",
    "solutionIntro": "Penaxis built the virtual museum:",
    "solutionPoints": [
      "",
      "Item pages with images or 3D views, captions and the story behind each piece",
      "Searchable catalogue with filters by era, type and team",
      "Content management so new items and stories can be added over time"
    ],
    "solutionNote": "3D gallery rooms that visitors move through in the browser Images and models are compressed and loaded progressively so the gallery stays usable on mid-range phones.",
    "ai": {
      "kind": "built",
      "intro": "AI helped catalogue a collection too large to describe by hand.",
      "points": [
        {
          "title": "Draft descriptions",
          "text": "Gemini 3.1 Pro drafts a caption for each photographed item, which the owner corrects and expands."
        },
        {
          "title": "Search by meaning",
          "text": "Visitors can search for a moment or a type of item in their own words."
        },
        {
          "title": "Owner's voice",
          "text": "Stories and attributions are written or approved by the collector."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · React Three Fiber · Three.js · TypeScript · Sanity CMS · Vercel"
      },
      {
        "label": "Integrations",
        "items": "Cloudinary media delivery · glTF model pipeline · Google Analytics 4 · Gemini 3.1 Pro · embedding search"
      }
    ],
    "impactIntro": "A private collection becomes a museum anyone can visit.",
    "impactPoints": [
      "",
      "Each piece recorded with its story",
      "A catalogue that can be searched and extended",
      "A lasting digital record of the collection"
    ],
    "impactNote": "The whole collection open to visitors anywhere",
    "metrics": [
      {
        "value": "2,000+",
        "label": "Items in the collection"
      },
      {
        "value": "3D",
        "label": "Interactive gallery in the browser"
      },
      {
        "value": "1",
        "label": "Catalogue for the whole collection"
      },
      {
        "value": "0",
        "label": "Apps or plug-ins to install"
      }
    ],
    "cardImage": "/images/industries-page/personal-brands-and-professionals.webp",
    "image": "/images/industry-banners/personal-brands-and-professionals.webp",
    "gridImage": "/images/industry-banners/personal-brands-and-professionals.webp",
    "bannerImages": [
      "/images/industry-banners/personal-brands-and-professionals.webp"
    ]
  },
  {
    "id": "PX-073",
    "slug": "website-seo-and-social-media-retainer-for-a-sports-equipment-company",
    "draftStatus": "details",
    "title": "Website, SEO and Social Media Retainer for a Sports Equipment Company",
    "shortTitle": "Website, SEO and Social Media Retainer for a Sports Equipment Company",
    "industry": "Sports, Fitness & Wellness",
    "tags": [
      "Sports & Fitness",
      "E-Commerce & Retail"
    ],
    "services": [
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Social Media Marketing",
      "Web & E-Commerce Development",
      "SEO, AEO & GEO"
    ],
    "technologies": [
      "Shopify",
      "Instagram",
      "LinkedIn"
    ],
    "clientType": "Sports and fitness equipment company",
    "region": "Pakistan",
    "blurb": "A phased engagement that began with website and search work and continues as a managed social media retainer.",
    "status": "delivered",
    "overview": "A company selling fitness, MMA, boxing and general sports equipment needed a stronger online presence. Its catalogue was large, product imagery was unorganised, and social channels were updated irregularly.",
    "challenge": "The engagement began with website, search and lead-generation work, then settled into an ongoing social media retainer in which Penaxis plans, writes, designs and publishes the content.",
    "solutionIntro": "Penaxis has supported the client across several phases:",
    "solutionPoints": [
      "Website and search groundwork under the original partnership",
      "Product image library sorted into categories with an AI-assisted classification workflow",
      "Social strategy, captions and in-house design for every post",
      "Scheduling and publishing across three platforms on a weekly cadence"
    ],
    "solutionNote": "The retainer runs monthly, with content approved by the client before publication.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Shopify (to be confirmed) · Meta Business Suite · LinkedIn · Canva and Adobe Creative Cloud · Google Drive"
      },
      {
        "label": "Integrations",
        "items": "Instagram · Facebook · LinkedIn · AI image classification for the product library · Google Search Console"
      }
    ],
    "impactIntro": "The company has a consistent weekly presence and an organised product library to draw on.",
    "impactPoints": [
      "Regular, on-brand posts across three platforms",
      "Product imagery organised by category",
      "Content mix balanced across carousel, video and static",
      "One team handling strategy through to publishing"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "5",
        "label": "Posts per week"
      },
      {
        "value": "3",
        "label": "Platforms (Instagram, Facebook, LinkedIn)"
      },
      {
        "value": "2-3",
        "label": "Carousels and videos each per week"
      },
      {
        "value": "~600",
        "label": "Product photos sorted and classified"
      }
    ],
    "cardImage": "/images/industries-page/sports-fitness-and-wellness.webp",
    "image": "/images/industry-banners/sports-and-fitness.webp",
    "gridImage": "/images/industry-banners/sports-and-fitness.webp",
    "bannerImages": [
      "/images/industry-banners/sports-and-fitness.webp"
    ]
  },
  {
    "id": "PX-074",
    "slug": "team-website-for-a-gravel-cycling-team",
    "draftStatus": "details",
    "title": "Team Website for a Gravel Cycling Team",
    "shortTitle": "Team Website for a Gravel Cycling Team",
    "industry": "Sports, Fitness & Wellness",
    "tags": [
      "Sports & Fitness"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "Wix Studio",
      "Wix CMS",
      "JavaScript"
    ],
    "clientType": "Gravel cycling team",
    "region": "Netherlands",
    "blurb": "A compact site presenting riders, race calendar, results and sponsors.",
    "status": "delivered",
    "overview": "A gravel cycling team needed a professional home online. Race news lived on social media, sponsors had no visible placement, and prospective partners had nowhere to learn about the team.",
    "challenge": "The team wanted a simple site it could update after each race, with clear space for riders, results and sponsors.",
    "solutionIntro": "Penaxis designed and built the website:",
    "solutionPoints": [
      "Home, team, calendar, news and partners pages",
      "Rider and race collections managed in the CMS",
      "Sponsor placements and an enquiry form",
      "Responsive layouts with optimised imagery"
    ],
    "solutionNote": "Following launch, Penaxis proposed a social media retainer to keep race content flowing.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Wix Studio · Wix CMS · Velo (JavaScript)"
      },
      {
        "label": "Integrations",
        "items": "Instagram feed · Strava embeds · contact form to email · Google Analytics 4"
      }
    ],
    "impactIntro": "The team has a single, sponsor-ready place to send riders, fans and partners.",
    "impactPoints": [
      "Race results and news published by the team",
      "Sponsors given visible placement",
      "A clear route for partnership enquiries",
      "Consistent presentation on mobile"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "4",
        "label": "Content types (riders, races, news, sponsors)"
      },
      {
        "value": "1",
        "label": "CMS the team edits itself"
      },
      {
        "value": "2",
        "label": "Layouts (desktop, mobile)"
      },
      {
        "value": "1",
        "label": "Sponsor enquiry path"
      }
    ],
    "cardImage": "/images/case-studies/px/px-074-card.webp",
    "image": "/images/case-studies/px/px-074-grid.webp",
    "gridImage": "/images/case-studies/px/px-074-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-074-grid.webp"
    ]
  },
  {
    "id": "PX-037",
    "slug": "on-demand-laundry-booking-app-and-operations-console",
    "draftStatus": "assumed",
    "title": "On-Demand Laundry Booking App and Operations Console",
    "shortTitle": "On-Demand Laundry Booking App and Operations Console",
    "industry": "Facilities Management & Home Services",
    "tags": [
      "Home Services & Maintenance"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "Custom Software Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "Flutter",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "On-demand laundry service",
    "region": "Canada",
    "blurb": "A customer app for booking laundry pick-ups with a console for orders, drivers and pricing.",
    "status": "delivered",
    "overview": "A laundry service took orders by phone and messaging apps and planned collections on paper. Customers could not see where their order was, and the team spent much of the day answering status questions.",
    "challenge": "The business wanted an app where customers book and track orders, and a console to run collections, processing and deliveries.",
    "solutionIntro": "Penaxis built the service around three connected products:",
    "solutionPoints": [
      "Customer app for booking, payment, tracking and repeat orders",
      "Driver app with collections, deliveries and proof of handover",
      "Operations console for orders, drivers, zones and pricing",
      "Notifications at each order status"
    ],
    "solutionNote": "Pricing, service areas and time slots are managed by the business without a developer.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Flutter · Python · FastAPI · PostgreSQL · Firebase · Google Cloud"
      },
      {
        "label": "Integrations",
        "items": "Payment gateway · Google Maps Platform · push notifications · SMS"
      }
    ],
    "impactIntro": "Customers book and follow orders themselves, and the team runs the day from one screen.",
    "impactPoints": [
      "Orders placed without a phone call",
      "Order status visible to customers",
      "Collections and deliveries planned in one place",
      "Prices and zones changed without development work"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "2",
        "label": "Apps (customer, driver)"
      },
      {
        "value": "1",
        "label": "Operations console"
      },
      {
        "value": "3",
        "label": "Service types at launch"
      },
      {
        "value": "5",
        "label": "Order status steps"
      }
    ],
    "cardImage": "/images/case-studies/px/px-037-card.webp",
    "image": "/images/case-studies/px/px-037-1.webp",
    "gridImage": "/images/case-studies/px/px-037-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-037-1.webp",
      "/images/case-studies/px/px-037-2.webp",
      "/images/case-studies/px/px-037-3.webp"
    ]
  },
  {
    "id": "PX-062",
    "slug": "corporate-website-and-service-enquiry-portal-for-an-it-infrastructure-provider",
    "draftStatus": "assumed",
    "title": "Corporate Website and Service Enquiry Portal for an IT Infrastructure Provider",
    "shortTitle": "Corporate Website and Service Enquiry Portal for an IT Infrastructure Provider",
    "industry": "IT & Managed Services",
    "tags": [
      "Software, IT & SaaS"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "CRM & ERP Solutions",
      "Systems & API Integration"
    ],
    "technologies": [
      "Wix Studio",
      "Velo",
      "Zoho CRM"
    ],
    "clientType": "IT infrastructure provider",
    "region": "Netherlands",
    "blurb": "A corporate website with a service catalogue and enquiry portal for an IT infrastructure company.",
    "status": "delivered",
    "overview": "An IT infrastructure provider won most of its work through referrals. Its website did not explain its services clearly, and enquiries arrived by email with little detail and no follow-up record.",
    "challenge": "The company wanted a site that sets out its services and turns enquiries into tracked opportunities.",
    "solutionIntro": "Penaxis built the website and connected it to the sales process:",
    "solutionPoints": [
      "Service catalogue pages written for technical and commercial buyers",
      "Scoping and proposal request forms",
      "Enquiries created automatically as CRM leads with owner and next step",
      "Content management set-up and training"
    ],
    "solutionNote": "Sales follow-up is tracked in the CRM rather than in individual inboxes. Zapier passes each form submission into the CRM and notifies the account owner.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Wix Studio · Velo (JavaScript) · Zoho CRM"
      },
      {
        "label": "Integrations",
        "items": "Zoho CRM · Zoho Forms · Zapier · Google Analytics 4 · email notifications"
      }
    ],
    "impactIntro": "Enquiries arrive with context and are followed through.",
    "impactPoints": [
      "Services explained clearly to buyers",
      "Every enquiry recorded with an owner",
      "Proposal requests that include the details sales needs",
      "Content the team can update itself"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "1",
        "label": "Corporate website"
      },
      {
        "value": "4",
        "label": "Service areas presented"
      },
      {
        "value": "1",
        "label": "CRM pipeline for website enquiries"
      },
      {
        "value": "3",
        "label": "Enquiry form steps"
      }
    ],
    "cardImage": "/images/industries-page/it-and-managed-services.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-068",
    "slug": "applicant-tracking-system-with-ai-candidate-matching-for-a-recruitment-agency",
    "draftStatus": "assumed",
    "title": "Applicant Tracking System with AI Candidate Matching for a Recruitment Agency",
    "shortTitle": "Applicant Tracking System with AI Candidate Matching for a Recruitment Agency",
    "industry": "Recruitment & Human Resources",
    "tags": [
      "Consulting, Staffing & Immigration"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "AI Agents & Copilots",
      "Custom Software Development",
      "SaaS & MVP Development"
    ],
    "technologies": [
      "Python",
      "Elasticsearch",
      "React"
    ],
    "clientType": "Recruitment agency",
    "region": "Netherlands",
    "blurb": "An ATS and CRM where consultants search their own database by meaning and get ranked, explained shortlists.",
    "status": "delivered",
    "overview": "A recruitment agency held tens of thousands of candidates in an ageing database. Consultants searched by job title, missed good people, and went back to job boards to find candidates they already had.",
    "challenge": "The directors wanted the database to work harder: semantic search, explained matches, and data-protection housekeeping built in.",
    "solutionIntro": "Penaxis built a modern ATS around the agency's process:",
    "solutionPoints": [
      "",
      "Semantic and filter search across candidates and jobs",
      "Match ranking with explanations and consultant feedback",
      "Client and job pipeline, submissions, consent and retention management"
    ],
    "solutionNote": "CV parsing, de-duplication and profile enrichment from notes Protected characteristics are excluded from ranking inputs, and consultants can see why any candidate appears.",
    "ai": {
      "kind": "built",
      "intro": "Search and ranking combine embeddings with structured rules.",
      "points": [
        {
          "title": "Profile understanding",
          "text": "Mistral Small 4 extracts skills, roles and languages from CVs and notes."
        },
        {
          "title": "Semantic search",
          "text": "BGE-M3 embeddings in Elasticsearch match on meaning as well as keywords."
        },
        {
          "title": "Explainable ranking",
          "text": "A scoring layer weights must-haves, recency and availability, and writes the reasons shown to the consultant."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · LangChain · Elasticsearch · PostgreSQL · React · Google Cloud"
      },
      {
        "label": "Integrations",
        "items": "Job boards multiposting · Microsoft 365 mail and calendar · e-signature · Mistral Small 4 · BGE-M3"
      }
    ],
    "impactIntro": "Consultants find suitable people in their own database before looking elsewhere.",
    "impactPoints": [
      "",
      "Shortlists explained, not just scored",
      "Consent and retention handled systematically",
      "Feedback improving results over time"
    ],
    "impactNote": "Relevant candidates surfaced regardless of wording",
    "metrics": [
      {
        "value": "2",
        "label": "Languages parsed"
      },
      {
        "value": "3",
        "label": "Ranking signals (skills, experience, availability)"
      },
      {
        "value": "100%",
        "label": "Matches shown with reasons"
      },
      {
        "value": "<2 s",
        "label": "Target search response"
      }
    ],
    "cardImage": "/images/case-studies/px/px-068-card.webp",
    "image": "/images/case-studies/px/px-068-1.webp",
    "gridImage": "/images/case-studies/px/px-068-grid.webp",
    "bannerImages": [
      "/images/case-studies/px/px-068-1.webp",
      "/images/case-studies/px/px-068-2.webp",
      "/images/case-studies/px/px-068-3.webp"
    ]
  },
  {
    "id": "PX-047",
    "slug": "outbound-dealer-prospecting-programme-for-an-industrial-equipment-manufacturer-entering-portugal",
    "draftStatus": "proposal",
    "title": "Outbound Dealer Prospecting Programme for an Industrial Equipment Manufacturer Entering Portugal",
    "shortTitle": "Outbound Dealer Prospecting Programme for an Industrial Equipment Manufacturer Entering Portugal",
    "industry": "Manufacturing & Industrial",
    "tags": [
      "Manufacturing & Industrial"
    ],
    "services": [
      "sales-growth"
    ],
    "subServices": [
      "Fractional Sales & Lead Generation"
    ],
    "technologies": [
      "HubSpot",
      "Apollo",
      "Aircall"
    ],
    "clientType": "Industrial equipment manufacturer entering a new market",
    "region": "Portugal",
    "blurb": "A researched dealer list, native-language outreach and qualified meetings for a manufacturer seeking distribution.",
    "status": "concept",
    "overview": "A European manufacturer of industrial equipment had no distribution in Portugal. Its small sales team could not research and call dealers in another language while serving existing markets.",
    "challenge": "The manufacturer wanted a structured programme to identify suitable dealers, open conversations and hand over qualified meetings.",
    "solutionIntro": "Penaxis proposed a fractional sales programme:",
    "solutionPoints": [
      "Market mapping of equipment dealers and rental companies by region",
      "Call scripts, email sequences and collateral in Portuguese",
      "Daily calling and follow-up with outcomes logged in the CRM",
      "Qualified meeting hand-over with call notes"
    ],
    "solutionNote": "A website refresh was proposed alongside so dealers researching the brand find current product information.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "HubSpot CRM · Apollo · Aircall · LinkedIn Sales Navigator"
      },
      {
        "label": "Integrations",
        "items": "Email warm-up and verification · calendar booking · shared reporting dashboard"
      }
    ],
    "impactIntro": "The programme is designed to give the manufacturer a managed route into a market it could not staff itself.",
    "impactPoints": [
      "A qualified list of prospective dealers",
      "Conversations held in the local language",
      "Objections and market feedback recorded",
      "Meetings handed to the manufacturer's sales lead"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "1",
        "label": "Target market"
      },
      {
        "value": "3",
        "label": "Outreach channels (phone, email, LinkedIn)"
      },
      {
        "value": "2",
        "label": "Languages (Portuguese, English)"
      },
      {
        "value": "Weekly",
        "label": "Reporting cadence"
      }
    ],
    "cardImage": "/images/industries-page/manufacturing-and-industrial.webp",
    "image": "/images/industry-banners/manufacturing-and-industrial.webp",
    "gridImage": "/images/industry-banners/manufacturing-and-industrial.webp",
    "bannerImages": [
      "/images/industry-banners/manufacturing-and-industrial.webp"
    ]
  },
  {
    "id": "PX-001",
    "slug": "ai-guest-concierge-on-whatsapp-for-a-boutique-hotel-group",
    "draftStatus": "illustrative",
    "title": "AI Guest Concierge on WhatsApp for a Boutique Hotel Group in Portugal",
    "shortTitle": "AI Guest Concierge on WhatsApp for a Boutique Hotel Group",
    "industry": "Hospitality & Tourism",
    "tags": [
      "Hospitality & Tourism"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "AI Chatbots & Voice Agents",
      "Systems & API Integration",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Dify",
      "WhatsApp Business API",
      "Gemini 3.5 Flash"
    ],
    "clientType": "Boutique hotel group, six properties",
    "region": "Portugal",
    "blurb": "A multilingual AI concierge on WhatsApp and webchat, wired into the property management system.",
    "status": "illustrative",
    "overview": "A group of six boutique hotels across Lisbon and the Algarve was answering the same guest questions by phone, email and four messaging inboxes. Reception teams lost hours each day to parking, breakfast and check-in times, and night staff could not serve guests in German or French.",
    "challenge": "The group wanted one concierge that knew each property, could see the booking, and passed anything sensitive to a person. It also wanted to sell late check-out and transfers inside the conversation instead of at the desk.",
    "solutionIntro": "Penaxis built a messaging layer that sits between guests, staff and the hotel systems:",
    "solutionPoints": [
      "AI concierge on WhatsApp and website chat, answering from each property's own knowledge base",
      "Two-way link to the property management system for booking look-up, requests and room notes",
      "Shared staff inbox with hand-over rules for complaints, payments and anything the AI is unsure about",
      "Scheduled pre-arrival, in-stay and post-stay messages with in-chat upsell offers"
    ],
    "solutionNote": "Every property keeps its own tone, policies and price list, while the group manages templates and reporting from one console. Scheduled messages and upsell offers run as n8n workflows that the operations team can adjust. The assistant's knowledge and prompts are managed in Dify, so the hotel team can update answers without a developer.",
    "ai": {
      "kind": "built",
      "intro": "The concierge is a retrieval-grounded assistant: it answers only from approved hotel content and live booking data, and says so when it cannot help.",
      "points": [
        {
          "title": "Grounded answers",
          "text": "Gemini 3.5 Flash drafts replies from property documents retrieved through BGE-M3 embeddings, so guests get the right breakfast time for the right hotel."
        },
        {
          "title": "Language handling",
          "text": "Guests are answered in the language they write in; staff see an English summary beside the original message."
        },
        {
          "title": "Hand-over judgement",
          "text": "A small self-hosted Gemma 4 classifier flags complaints, refunds and medical or safety topics and routes them to a person with the conversation summarised."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Dify (self-hosted) · Python · FastAPI · PostgreSQL with pgvector · Redis · n8n · React · Google Cloud Run"
      },
      {
        "label": "Integrations",
        "items": "WhatsApp Business API (360dialog) · Mews PMS API · Stripe payment links · Gemini 3.5 Flash · BGE-M3 embeddings · Gemma 4 (self-hosted classifier)"
      }
    ],
    "impactIntro": "The hotels now run guest conversations from one place, with routine questions handled before they reach reception.",
    "impactPoints": [
      "One inbox for six properties instead of scattered phones and apps",
      "Guests served in their own language at any hour",
      "Requests logged against the booking, not on paper",
      "Upsells offered at the moment guests ask about them",
      "Staff time moved from repeat answers to in-person service"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "6",
        "label": "Properties on one inbox"
      },
      {
        "value": "5",
        "label": "Languages supported"
      },
      {
        "value": "3",
        "label": "Messaging channels"
      },
      {
        "value": "<10 s",
        "label": "Target first reply (design target)"
      }
    ],
    "cardImage": "/images/industries-page/hospitality-and-tourism.webp",
    "image": "/images/industry-banners/hospitality-and-tourism.webp",
    "gridImage": "/images/industry-banners/hospitality-and-tourism.webp",
    "bannerImages": [
      "/images/industry-banners/hospitality-and-tourism.webp"
    ]
  },
  {
    "id": "PX-002",
    "slug": "booking-platform-and-channel-sync-for-an-adventure-tour-operator",
    "draftStatus": "illustrative",
    "title": "Booking Platform and Channel Sync for an Adventure Tour Operator in New Zealand",
    "shortTitle": "Booking Platform and Channel Sync for an Adventure Tour Operator",
    "industry": "Hospitality & Tourism",
    "tags": [
      "Hospitality & Tourism"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Custom Software Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Adventure tour operator",
    "region": "New Zealand",
    "blurb": "A direct-booking website and operations back office kept in step with resellers in real time.",
    "status": "illustrative",
    "overview": "A Queenstown operator running jet-boat, canyoning and heli-hike trips sold through its own site, hotel desks and several online travel agents. Seats were held in spreadsheets, so a busy afternoon could sell the same departure twice.",
    "challenge": "The owner wanted direct bookings to be the easiest path, resellers to see true availability, and guides to get a manifest without anyone retyping it.",
    "solutionIntro": "The platform has a public side and an operations side:",
    "solutionPoints": [
      "Booking website with per-departure capacity, add-ons, vouchers and group pricing",
      "Inventory service that pushes availability to reseller channels and pulls their bookings back",
      "Operations calendar for guides, vehicles, weather holds and bulk rebooking",
      "Reseller portal with commission rules, statements and payout reconciliation"
    ],
    "solutionNote": "Guides open the day's manifest on their phones, with dietary notes, waivers and pick-up points attached to each guest. Booking confirmations, invoices and guide rosters are passed between systems by Make scenarios.",
    "ai": {
      "kind": "built",
      "intro": "A trip assistant answers pre-booking questions so guides spend less time on email.",
      "points": [
        {
          "title": "Trip questions",
          "text": "Gemini 3.5 Flash answers from each tour's own itinerary, fitness grading and gear list, and links to the booking page."
        },
        {
          "title": "Review summaries",
          "text": "Guest reviews are summarised by theme each month so the operator sees what to fix."
        },
        {
          "title": "Hand-over",
          "text": "Medical, weather and group-booking questions go to staff with the conversation attached."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · FastAPI · PostgreSQL · Redis · Make · AWS (ECS, RDS)"
      },
      {
        "label": "Integrations",
        "items": "Rezdy channel API · Stripe · Xero · Twilio SMS · Google Maps Platform · Gemini 3.5 Flash · LangChain"
      }
    ],
    "impactIntro": "Availability, payments and manifests now come from one source instead of three.",
    "impactPoints": [
      "Double-booking risk removed by a single seat count",
      "Weather cancellations rebooked in bulk with guest notifications",
      "Reseller statements produced from booking data",
      "Direct checkout shortened to three steps"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "3",
        "label": "Sales channels unified"
      },
      {
        "value": "1",
        "label": "Live inventory source"
      },
      {
        "value": "4",
        "label": "User roles"
      },
      {
        "value": "0",
        "label": "Manual manifest steps (design target)"
      }
    ],
    "cardImage": "/images/industries-page/hospitality-and-tourism.webp",
    "image": "/images/industry-banners/hospitality-and-tourism.webp",
    "gridImage": "/images/industry-banners/hospitality-and-tourism.webp",
    "bannerImages": [
      "/images/industry-banners/hospitality-and-tourism.webp"
    ]
  },
  {
    "id": "PX-005",
    "slug": "ai-phone-ordering-agent-for-a-restaurant-chain",
    "draftStatus": "illustrative",
    "title": "AI Phone Ordering Agent for a Restaurant Chain in Texas",
    "shortTitle": "AI Phone Ordering Agent for a Restaurant Chain",
    "industry": "Food & Beverage",
    "tags": [
      "Food Delivery & Grocery"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "AI Chatbots & Voice Agents",
      "Systems & API Integration",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Python",
      "Vapi",
      "Deepgram Nova-3"
    ],
    "clientType": "Regional pizza and wings chain",
    "region": "United States",
    "blurb": "A voice agent that answers every call, takes the full order and places it in the POS.",
    "status": "illustrative",
    "overview": "A 22-store chain still took a large share of orders by phone. On Friday nights callers waited on hold while staff worked the line, and many hung up. Orders taken in a hurry carried mistakes that had to be remade.",
    "challenge": "The operator wanted calls answered at once, in English or Spanish, with the order confirmed aloud and sent to the kitchen exactly as spoken.",
    "solutionIntro": "Penaxis built a telephony agent around the chain's real menu logic:",
    "solutionPoints": [
      "",
      "Menu engine for sizes, halves, combos and store-specific prices pulled from the POS",
      "Order read-back, payment-link text and POS ticket creation",
      "Transfer to staff with the order so far when the caller asks or confidence drops"
    ],
    "solutionNote": "Streaming speech pipeline with interruption handling and number and address capture Store managers edit specials and upsell prompts themselves; changes reach every store's agent within minutes. Vapi orchestrates each call, and an n8n workflow sends every store manager a daily call summary.",
    "ai": {
      "kind": "built",
      "intro": "Three models work in sequence on each call, each chosen for its job.",
      "points": [
        {
          "title": "Listening",
          "text": "Deepgram Nova-3 transcribes in real time with menu terms supplied as key phrases, which keeps item names and street addresses accurate."
        },
        {
          "title": "Reasoning",
          "text": "GPT-5.5 follows a tool-calling script: it can only add items the menu engine validates, so it cannot invent a product or price."
        },
        {
          "title": "Speaking",
          "text": "Cartesia Sonic produces low-latency speech in a consistent brand voice in English and Spanish."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · Vapi · PostgreSQL · Redis · n8n · AWS"
      },
      {
        "label": "Integrations",
        "items": "Twilio Voice · Toast POS API · Stripe payment links · Deepgram Nova-3 · GPT-5.5 · Cartesia Sonic"
      }
    ],
    "impactIntro": "The phone line became an ordering channel that does not depend on who is free to answer.",
    "impactPoints": [
      "",
      "Orders confirmed aloud before they reach the kitchen",
      "Staff kept on the line and counter at peak",
      "Call and order data available per store"
    ],
    "impactNote": "Every call answered, including after closing for next-day orders",
    "metrics": [
      {
        "value": "22",
        "label": "Stores on one agent configuration"
      },
      {
        "value": "2",
        "label": "Languages"
      },
      {
        "value": "<800 ms",
        "label": "Target voice response latency"
      },
      {
        "value": "24/7",
        "label": "Call coverage"
      }
    ],
    "cardImage": "/images/industries-page/food-delivery-and-grocery.webp",
    "image": "/images/industry-banners/food-delivery-and-grocery.webp",
    "gridImage": "/images/industry-banners/food-delivery-and-grocery.webp",
    "bannerImages": [
      "/images/industry-banners/food-delivery-and-grocery.webp"
    ]
  },
  {
    "id": "PX-006",
    "slug": "subscription-storefront-and-social-media-programme-for-a-coffee-roaster",
    "draftStatus": "illustrative",
    "title": "Subscription Storefront and Social Media Programme for a Coffee Roaster in Copenhagen",
    "shortTitle": "Subscription Storefront and Social Media Programme for a Coffee Roaster",
    "industry": "Food & Beverage",
    "tags": [
      "Food Delivery & Grocery"
    ],
    "services": [
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Social Media Marketing"
    ],
    "technologies": [
      "Shopify",
      "Liquid",
      "Klaviyo"
    ],
    "clientType": "Specialty coffee roaster",
    "region": "Denmark",
    "blurb": "A Shopify subscription store with a steady Instagram and TikTok programme behind it.",
    "status": "illustrative",
    "overview": "A Copenhagen roaster sold beans through cafes and a basic web shop. Repeat customers reordered by email, and subscriptions were tracked in a spreadsheet with card details taken by phone.",
    "challenge": "The founders wanted subscriptions customers could manage themselves, and a social presence that showed the roasting and sourcing work behind the product.",
    "solutionIntro": "Penaxis delivered the store and now runs the content programme:",
    "solutionPoints": [
      "Shopify theme build with subscription products, gift subscriptions and a brew-method quiz",
      "Self-service subscriber portal for swaps, skips and address changes",
      "Email flows for welcome, pre-shipment reminder and win-back",
      "Monthly content calendar, short-form video editing and community replies"
    ],
    "solutionNote": "Wholesale cafes order from a gated price list on the same store. Content planning and approvals run on a Monday.com board, and Make adds new product drops from Shopify to the content queue.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Shopify · Liquid · JavaScript · Shopify Subscriptions · Klaviyo · Make · Monday.com"
      },
      {
        "label": "Integrations",
        "items": "MobilePay · Shipmondo · Instagram Graph API · Meta Business Suite · Google Analytics 4"
      }
    ],
    "impactIntro": "Subscriptions moved from a spreadsheet to a system customers control.",
    "impactPoints": [
      "Recurring orders billed and shipped automatically",
      "Fewer service emails about changes and skips",
      "Consistent posting rhythm tied to roast and release dates",
      "Retail and wholesale served from one catalogue"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "3",
        "label": "Subscription frequencies"
      },
      {
        "value": "2",
        "label": "Storefront languages"
      },
      {
        "value": "12",
        "label": "Posts per month"
      },
      {
        "value": "2",
        "label": "Social platforms"
      }
    ],
    "cardImage": "/images/industries-page/food-delivery-and-grocery.webp",
    "image": "/images/industry-banners/food-delivery-and-grocery.webp",
    "gridImage": "/images/industry-banners/food-delivery-and-grocery.webp",
    "bannerImages": [
      "/images/industry-banners/food-delivery-and-grocery.webp"
    ]
  },
  {
    "id": "PX-008",
    "slug": "demand-forecasting-and-store-replenishment-for-a-multi-store-retailer",
    "draftStatus": "illustrative",
    "title": "Demand Forecasting and Store Replenishment for a Multi-Store Retailer in Germany",
    "shortTitle": "Demand Forecasting and Store Replenishment for a Multi-Store Retailer",
    "industry": "Retail & E-commerce",
    "tags": [
      "E-Commerce & Retail"
    ],
    "services": [
      "digital-transformation"
    ],
    "subServices": [
      "Data & Business Intelligence",
      "AI & Workflow Automation",
      "Systems & API Integration"
    ],
    "technologies": [
      "Python",
      "LightGBM",
      "PostgreSQL"
    ],
    "clientType": "Outdoor and sporting-goods retailer, 30 stores",
    "region": "Germany",
    "blurb": "A forecasting and replenishment workbench that proposes orders and transfers for planners to approve.",
    "status": "illustrative",
    "overview": "A retailer with 30 stores and a web shop ordered stock from spreadsheets maintained by each category buyer. Seasonal lines sold out in some stores while sitting unsold in others, and nobody could see it until month-end.",
    "challenge": "The supply-chain lead wanted forecasts at store and SKU level, order proposals that respected supplier minimums and pack sizes, and a clear way for planners to overrule the system.",
    "solutionIntro": "The system reads from the ERP and tills and writes approved orders back:",
    "solutionPoints": [
      "",
      "Store-SKU forecasts with seasonality, events and stock-out correction",
      "Order and transfer proposals under supplier, budget and shelf-capacity rules",
      "Planner workbench with overrides, reasons and a full audit trail"
    ],
    "solutionNote": "Nightly pipeline of sales, stock, open orders and promotions Approved proposals become purchase and transfer orders in the ERP without rekeying.",
    "ai": {
      "kind": "built",
      "intro": "Machine learning drives the forecasts; rules and people control the orders.",
      "points": [
        {
          "title": "Demand models",
          "text": "Gradient-boosted models (LightGBM) forecast each store-SKU pair using calendar, weather and promotion features."
        },
        {
          "title": "Stock-out correction",
          "text": "Days with zero stock are treated as lost demand rather than zero interest, so the forecast is not dragged down."
        },
        {
          "title": "Explained proposals",
          "text": "Each proposal shows the drivers behind it, which makes overrides informed rather than instinctive. A self-hosted DeepSeek V4 model turns those drivers into a one-line note for the planner."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · LightGBM · Prefect · PostgreSQL · React · Azure"
      },
      {
        "label": "Integrations",
        "items": "Microsoft Dynamics 365 Business Central · POS export · Shopify · weather data API · DeepSeek V4 (self-hosted)"
      }
    ],
    "impactIntro": "Buying decisions now start from a forecast and a proposal instead of a blank spreadsheet.",
    "impactPoints": [
      "",
      "Stock moved between stores rather than reordered",
      "Supplier rules applied consistently",
      "Planner judgement recorded and measurable"
    ],
    "impactNote": "Shortages and overstock visible before they happen",
    "metrics": [
      {
        "value": "30",
        "label": "Stores planned"
      },
      {
        "value": "3",
        "label": "Source systems integrated"
      },
      {
        "value": "Daily",
        "label": "Forecast refresh"
      },
      {
        "value": "100%",
        "label": "Proposals approved by a planner"
      }
    ],
    "cardImage": "/images/industries-page/retail-and-e-commerce.webp",
    "image": "/images/industry-banners/e-commerce-and-retail.webp",
    "gridImage": "/images/industry-banners/e-commerce-and-retail.webp",
    "bannerImages": [
      "/images/industry-banners/e-commerce-and-retail.webp"
    ]
  },
  {
    "id": "PX-009",
    "slug": "multi-channel-order-and-accounting-integration-hub-for-an-online-seller",
    "draftStatus": "illustrative",
    "title": "Multi-Channel Order and Accounting Integration Hub for an Online Seller in the UK",
    "shortTitle": "Multi-Channel Order and Accounting Integration Hub for an Online Seller",
    "industry": "Retail & E-commerce",
    "tags": [
      "E-Commerce & Retail"
    ],
    "services": [
      "digital-transformation"
    ],
    "subServices": [
      "Systems & API Integration",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "n8n",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Home and garden marketplace seller",
    "region": "United Kingdom",
    "blurb": "An integration layer that keeps stock, orders, shipping and accounts aligned across four sales channels.",
    "status": "illustrative",
    "overview": "A seller of home and garden products traded on Amazon, eBay, its own Shopify store and a retailer marketplace. Each channel had its own stock figure, and the bookkeeper spent days each month untangling payouts.",
    "challenge": "The directors wanted stock to fall everywhere when an item sold anywhere, labels printed without copying addresses, and marketplace settlements posted to the accounts correctly.",
    "solutionIntro": "Penaxis built a hub rather than a chain of point-to-point links:",
    "solutionPoints": [
      "",
      "Shipping workflow that chooses service by weight and postcode and returns tracking",
      "Settlement importer that splits payouts into sales, fees, refunds and VAT",
      "Error queue with alerts and one-click replay"
    ],
    "solutionNote": "Central order and stock ledger with channel connectors Workflows run on self-hosted n8n so the team can adjust rules without a developer. One marketplace with no API is covered by a UiPath robot that downloads its orders on a schedule.",
    "ai": {
      "kind": "built",
      "intro": "AI handles the exceptions that fixed rules cannot.",
      "points": [
        {
          "title": "SKU matching",
          "text": "A self-hosted DeepSeek V4 model suggests the right product when a marketplace listing does not match the catalogue."
        },
        {
          "title": "Address repair",
          "text": "Incomplete delivery addresses are corrected against postcode data before a label is bought."
        },
        {
          "title": "Review queue",
          "text": "Low-confidence suggestions wait for a person, and accepted ones become rules."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "n8n (self-hosted) · Python · FastAPI · PostgreSQL · UiPath · Docker · Hetzner Cloud"
      },
      {
        "label": "Integrations",
        "items": "Amazon SP-API · eBay API · Shopify Admin API · Royal Mail Click and Drop · DPD · Xero · DeepSeek V4 (self-hosted)"
      }
    ],
    "impactIntro": "One stock figure and one set of books replaced four partial views.",
    "impactPoints": [
      "",
      "Labels generated from order data",
      "Payouts reconciled line by line",
      "Failures visible and replayable"
    ],
    "impactNote": "Overselling risk reduced by a shared stock ledger",
    "metrics": [
      {
        "value": "4",
        "label": "Sales channels connected"
      },
      {
        "value": "2",
        "label": "Courier services"
      },
      {
        "value": "1",
        "label": "Stock ledger"
      },
      {
        "value": "15 min",
        "label": "Target stock sync interval"
      }
    ],
    "cardImage": "/images/industries-page/retail-and-e-commerce.webp",
    "image": "/images/industry-banners/e-commerce-and-retail.webp",
    "gridImage": "/images/industry-banners/e-commerce-and-retail.webp",
    "bannerImages": [
      "/images/industry-banners/e-commerce-and-retail.webp"
    ]
  },
  {
    "id": "PX-010",
    "slug": "headless-storefront-rebuild-and-paid-media-for-a-homewares-brand",
    "draftStatus": "illustrative",
    "title": "Headless Storefront Rebuild and Paid Media for a Homewares Brand in Australia",
    "shortTitle": "Headless Storefront Rebuild and Paid Media for a Homewares Brand",
    "industry": "Retail & E-commerce",
    "tags": [
      "E-Commerce & Retail"
    ],
    "services": [
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Performance Marketing"
    ],
    "technologies": [
      "Shopify Hydrogen",
      "React",
      "Sanity"
    ],
    "clientType": "Direct-to-consumer homewares brand",
    "region": "Australia",
    "blurb": "A Hydrogen storefront on Shopify with performance marketing rebuilt around first-party data.",
    "status": "illustrative",
    "overview": "A Melbourne homewares brand had outgrown its theme. Campaign pages needed a developer, the site slowed under app scripts, and tracking changes had left ad platforms optimising on partial data.",
    "challenge": "The team wanted marketing to publish pages unaided, a faster storefront, and ad measurement they could trust before the peak season.",
    "solutionIntro": "The engagement joined engineering and growth:",
    "solutionPoints": [
      "",
      "Headless CMS for landing pages, lookbooks and navigation",
      "Server-side event tracking with conversion APIs",
      "Campaign restructuring across Meta, Google and Pinterest with weekly creative tests"
    ],
    "solutionNote": "Hydrogen storefront with bundles, regional pricing and Shopify checkout Old URLs were mapped and redirected before launch to protect search traffic. Campaign calendars and creative approvals are tracked on Monday.com, and Zapier passes order and lead events into reporting.",
    "ai": {
      "kind": "built",
      "intro": "A shopping assistant on the storefront answers product and order questions.",
      "points": [
        {
          "title": "Product guidance",
          "text": "Built in Voiceflow with GPT-5.5, the assistant answers from the catalogue, care guides and delivery policy."
        },
        {
          "title": "Order questions",
          "text": "Signed-in customers can ask where an order is; the assistant reads the status from Shopify rather than guessing."
        },
        {
          "title": "Hand-over",
          "text": "Returns, damage claims and anything unclear go to the support team with the chat attached."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Shopify Hydrogen · React · TypeScript · Sanity · Oxygen hosting"
      },
      {
        "label": "Integrations",
        "items": "Meta Conversions API · Google Ads · Pinterest Ads · Klaviyo · Afterpay · Australia Post · Zapier · Monday.com · Voiceflow · GPT-5.5"
      }
    ],
    "impactIntro": "Marketing now ships pages and tests without waiting on development.",
    "impactPoints": [
      "",
      "Ad platforms fed with complete purchase events",
      "Storefront performance protected from app sprawl",
      "Spend steered by new-customer revenue, not clicks"
    ],
    "impactNote": "Campaign pages built by the content team",
    "metrics": [
      {
        "value": "2",
        "label": "Storefront regions (AU, NZ)"
      },
      {
        "value": "3",
        "label": "Paid channels managed"
      },
      {
        "value": "<2.5 s",
        "label": "Target largest contentful paint"
      },
      {
        "value": "1",
        "label": "Server-side tracking layer"
      }
    ],
    "cardImage": "/images/industries-page/retail-and-e-commerce.webp",
    "image": "/images/industry-banners/e-commerce-and-retail.webp",
    "gridImage": "/images/industry-banners/e-commerce-and-retail.webp",
    "bannerImages": [
      "/images/industry-banners/e-commerce-and-retail.webp"
    ]
  },
  {
    "id": "PX-011",
    "slug": "ai-foundation-shade-finder-for-a-cosmetics-brand",
    "draftStatus": "illustrative",
    "title": "AI Foundation Shade Finder for a Cosmetics Brand in France",
    "shortTitle": "AI Foundation Shade Finder for a Cosmetics Brand",
    "industry": "Fashion, Beauty & Lifestyle",
    "tags": [
      "Fashion, Beauty & Lifestyle"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "SaaS & MVP Development",
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "TensorFlow.js",
      "MediaPipe",
      "Next.js"
    ],
    "clientType": "Cosmetics brand selling direct",
    "region": "France",
    "blurb": "A camera-based shade matcher embedded in the product page, processing images on the device.",
    "status": "illustrative",
    "overview": "A Paris cosmetics brand sold foundation in more than forty shades. Online shoppers guessed, bought two and returned one, or abandoned the page.",
    "challenge": "The brand wanted a matcher that worked across the full range of skin tones, did not send customers' faces to a server, and could be dropped into its existing store.",
    "solutionIntro": "Penaxis built the matcher as an embeddable module:",
    "solutionPoints": [
      "In-browser capture with lighting and positioning guidance",
      "Skin-tone and undertone estimation mapped to the brand's measured shade data",
      "Fallback quiz and cross-brand shade comparison",
      "Analytics on matches, selections and returns by shade"
    ],
    "solutionNote": "The module loads only when opened, so product pages stay fast.",
    "ai": {
      "kind": "built",
      "intro": "Computer vision runs in the shopper's browser.",
      "points": [
        {
          "title": "Face and skin regions",
          "text": "MediaPipe Face Landmarker isolates cheek and jaw areas and discards the rest of the image."
        },
        {
          "title": "Colour estimation",
          "text": "A calibrated model corrects for lighting and converts the sample to depth and undertone values."
        },
        {
          "title": "Shade mapping",
          "text": "Nearest-match logic selects from the brand's spectrophotometer-measured shades and explains the choice."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · TensorFlow.js · MediaPipe · Node.js · PostgreSQL"
      },
      {
        "label": "Integrations",
        "items": "Shopify Storefront API · Google Analytics 4 · consent management platform"
      }
    ],
    "impactIntro": "Shoppers get a recommendation they can check, without sharing a photo.",
    "impactPoints": [
      "Shade choice guided rather than guessed",
      "Privacy position that is simple to explain",
      "Range gaps visible to product development",
      "Match data linked to returns for ongoing tuning"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "40+",
        "label": "Shades mapped"
      },
      {
        "value": "0",
        "label": "Face images stored"
      },
      {
        "value": "2",
        "label": "Entry points (camera, quiz)"
      },
      {
        "value": "<5 s",
        "label": "Target time to result"
      }
    ],
    "cardImage": "/images/industries-page/fashion-beauty-and-lifestyle.webp",
    "image": "/images/industry-banners/fashion-beauty-and-lifestyle.webp",
    "gridImage": "/images/industry-banners/fashion-beauty-and-lifestyle.webp",
    "bannerImages": [
      "/images/industry-banners/fashion-beauty-and-lifestyle.webp"
    ]
  },
  {
    "id": "PX-012",
    "slug": "booking-and-membership-app-for-a-salon-and-spa-chain",
    "draftStatus": "illustrative",
    "title": "Booking and Membership App for a Salon and Spa Chain in Jeddah",
    "shortTitle": "Booking and Membership App for a Salon and Spa Chain",
    "industry": "Fashion, Beauty & Lifestyle",
    "tags": [
      "Fashion, Beauty & Lifestyle"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "CRM & ERP Solutions",
      "Custom Software Development",
      "AI Chatbots & Voice Agents"
    ],
    "technologies": [
      "React Native",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Ladies' salon and spa chain",
    "region": "Saudi Arabia",
    "blurb": "A bilingual app for bookings, packages and memberships with a staff console behind it.",
    "status": "illustrative",
    "overview": "A chain of ladies' salons and spas in Jeddah booked by phone and WhatsApp. Receptionists juggled paper diaries per branch, prepaid packages were tracked on cards, and popular therapists were double-booked.",
    "challenge": "The owners wanted guests to book and pay themselves, memberships with clear rules, and one diary across branches.",
    "solutionIntro": "The platform has a guest app and an operations console:",
    "solutionPoints": [
      "",
      "Packages and memberships with credits, freeze and family sharing",
      "Shared diary with room and therapist constraints",
      "Commission, tips and utilisation reporting"
    ],
    "solutionNote": "Booking by service, therapist and branch with deposits and reminders Guests who prefer WhatsApp receive a booking link that opens the same flow. Appointment reminders and rebooking prompts on WhatsApp are driven by n8n workflows.",
    "ai": {
      "kind": "built",
      "intro": "A WhatsApp assistant books and reschedules appointments in Arabic and English.",
      "points": [
        {
          "title": "Booking by chat",
          "text": "Built with n8n and Qwen3.8, the assistant checks live availability and confirms the slot in the client's language."
        },
        {
          "title": "No-show risk",
          "text": "A simple model flags bookings likely to be missed so the branch can confirm by phone."
        },
        {
          "title": "Hand-over",
          "text": "Complaints, refunds and bridal packages go to the branch team."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React Native · Python · Django · PostgreSQL · Redis · n8n · AWS"
      },
      {
        "label": "Integrations",
        "items": "Moyasar payments (mada, Apple Pay) · WhatsApp Business API · Firebase Cloud Messaging · ZATCA e-invoicing · Qwen3.8"
      }
    ],
    "impactIntro": "Bookings and prepaid balances are now held in one system.",
    "impactPoints": [
      "",
      "Therapist conflicts prevented by the shared diary",
      "Package balances visible to guest and staff",
      "Branch performance comparable on the same measures"
    ],
    "impactNote": "Guests book at any hour without calling",
    "metrics": [
      {
        "value": "2",
        "label": "Languages"
      },
      {
        "value": "5",
        "label": "Branches on one diary"
      },
      {
        "value": "3",
        "label": "Membership tiers"
      },
      {
        "value": "4",
        "label": "User roles"
      }
    ],
    "cardImage": "/images/industries-page/fashion-beauty-and-lifestyle.webp",
    "image": "/images/industry-banners/fashion-beauty-and-lifestyle.webp",
    "gridImage": "/images/industry-banners/fashion-beauty-and-lifestyle.webp",
    "bannerImages": [
      "/images/industry-banners/fashion-beauty-and-lifestyle.webp"
    ]
  },
  {
    "id": "PX-013",
    "slug": "social-media-and-paid-social-programme-for-a-fashion-label",
    "draftStatus": "illustrative",
    "title": "Social Media and Paid Social Programme for a Fashion Label in Lahore",
    "shortTitle": "Social Media and Paid Social Programme for a Fashion Label",
    "industry": "Fashion, Beauty & Lifestyle",
    "tags": [
      "Fashion, Beauty & Lifestyle"
    ],
    "services": [
      "sales-growth"
    ],
    "subServices": [
      "Social Media Marketing",
      "Performance Marketing"
    ],
    "technologies": [
      "Meta Ads Manager",
      "Instagram",
      "Shopify"
    ],
    "clientType": "Modest-fashion label selling online",
    "region": "Pakistan",
    "blurb": "An always-on content and Meta advertising programme timed to seasonal collections.",
    "status": "illustrative",
    "overview": "A Lahore label selling unstitched and ready-to-wear collections relied on occasional boosted posts. Sales spiked at launches and fell away, and the brand could not tell which creative had worked.",
    "challenge": "The founders wanted a consistent look, a launch routine they could repeat each season, and advertising measured on orders including cash on delivery.",
    "solutionIntro": "Penaxis runs content and media together:",
    "solutionPoints": [
      "",
      "Reels, carousels and stories produced and scheduled in-house",
      "Prospecting, retargeting and catalogue campaigns with weekly creative rotation",
      "Order tracking that reconciles ad data with delivered cash-on-delivery orders"
    ],
    "solutionNote": "Visual guidelines, shoot briefs and a monthly calendar Comment and message replies follow a response guide agreed with the client's customer-service team. Shoots, creatives and approvals are tracked on a Monday.com board, and Make pulls courier cash-on-delivery reports into the weekly sales sheet.",
    "ai": {
      "kind": "built",
      "intro": "AI speeds up the routine parts of content and community work; people make the creative calls.",
      "points": [
        {
          "title": "Caption drafts",
          "text": "Claude Sonnet 5.5 drafts caption options in English and Roman Urdu from the brand voice guide for the team to edit."
        },
        {
          "title": "Comment triage",
          "text": "Gemini 3.5 Flash sorts comments and messages into size queries, order issues and leads so replies go out faster."
        },
        {
          "title": "Weekly read-out",
          "text": "Ad and sales data are summarised into a one-page note on what to scale and what to stop."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Meta Ads Manager · Meta Business Suite · Shopify · Monday.com · Make · Canva and Adobe Creative Cloud"
      },
      {
        "label": "Integrations",
        "items": "Meta Pixel and Conversions API · WhatsApp Business · courier COD reports · Google Analytics 4 · Claude Sonnet 5.5 · Gemini 3.5 Flash"
      }
    ],
    "impactIntro": "Launches now follow a repeatable plan with a clear read on what sold.",
    "impactPoints": [
      "",
      "Creative decisions based on purchase data",
      "Advertising judged on delivered orders",
      "Customer messages answered to a standard"
    ],
    "impactNote": "Consistent brand presentation between launches",
    "metrics": [
      {
        "value": "20",
        "label": "Posts per month"
      },
      {
        "value": "3",
        "label": "Funnel stages"
      },
      {
        "value": "4",
        "label": "Collection launches per year"
      },
      {
        "value": "2",
        "label": "Platforms"
      }
    ],
    "cardImage": "/images/industries-page/fashion-beauty-and-lifestyle.webp",
    "image": "/images/industry-banners/fashion-beauty-and-lifestyle.webp",
    "gridImage": "/images/industry-banners/fashion-beauty-and-lifestyle.webp",
    "bannerImages": [
      "/images/industry-banners/fashion-beauty-and-lifestyle.webp"
    ]
  },
  {
    "id": "PX-017",
    "slug": "regulatory-and-sop-knowledge-assistant-for-a-pharmaceutical-manufacturer",
    "draftStatus": "illustrative",
    "title": "Regulatory and SOP Knowledge Assistant for a Pharmaceutical Manufacturer in Germany",
    "shortTitle": "Regulatory and SOP Knowledge Assistant for a Pharmaceutical Manufacturer",
    "industry": "Pharmaceuticals & Life Sciences",
    "tags": [
      "Pharmaceuticals & Life Sciences"
    ],
    "services": [
      "ai-mvp"
    ],
    "subServices": [
      "LLM & RAG Solutions",
      "AI Agents & Copilots"
    ],
    "technologies": [
      "Python",
      "LangChain",
      "Qdrant"
    ],
    "clientType": "Mid-sized pharmaceutical manufacturer",
    "region": "Germany",
    "blurb": "A retrieval assistant that answers quality and regulatory questions from controlled documents, with citations.",
    "status": "illustrative",
    "overview": "Quality and regulatory staff at a German manufacturer searched a document management system holding thousands of SOPs, validation reports and guidance documents. Finding the current rule could take an hour, and people relied on colleagues' memory.",
    "challenge": "The company wanted fast, cited answers limited to effective documents, respecting who may see what, and hosted inside its own environment.",
    "solutionIntro": "Penaxis built the assistant as a controlled system:",
    "solutionPoints": [
      "",
      "Hybrid retrieval with reranking, restricted by the user's permissions",
      "Answering with paragraph-level citations and a clear \"not found\" response",
      "Feedback capture, test question sets and change logs for validation"
    ],
    "solutionNote": "Ingestion that preserves section hierarchy, tables, versions and effective dates Only effective document versions are searchable; superseded ones are excluded automatically.",
    "ai": {
      "kind": "built",
      "intro": "The models were chosen for European hosting and bilingual performance.",
      "points": [
        {
          "title": "Bilingual retrieval",
          "text": "BGE-M3 embeddings in Qdrant find relevant passages whether the question is asked in German or English."
        },
        {
          "title": "Grounded generation",
          "text": "Mistral Large 3, hosted in the company's own cloud tenancy, writes answers only from retrieved passages."
        },
        {
          "title": "Evaluation harness",
          "text": "A curated question set is rerun after every document or model change, giving quality teams evidence of consistent behaviour."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · LangChain · Qdrant · PostgreSQL · Azure (Germany West Central)"
      },
      {
        "label": "Integrations",
        "items": "Veeva Vault QualityDocs · SharePoint · Microsoft Entra ID · Mistral Large 3 · BGE-M3"
      }
    ],
    "impactIntro": "Staff get the governing paragraph and its version instead of a search results page.",
    "impactPoints": [
      "",
      "Citations that stand up in review",
      "Access rules carried through from the source system",
      "A test record to support computerised-system validation"
    ],
    "impactNote": "Faster answers to routine quality questions",
    "metrics": [
      {
        "value": "3",
        "label": "Document sources indexed"
      },
      {
        "value": "100%",
        "label": "Answers with source citation"
      },
      {
        "value": "2",
        "label": "Languages (German, English)"
      },
      {
        "value": "0",
        "label": "Data leaving company tenancy"
      }
    ],
    "cardImage": "/images/industries-page/pharmaceuticals-and-life-sciences.webp",
    "image": "/images/industry-banners/pharmaceuticals-and-life-sciences.webp",
    "gridImage": "/images/industry-banners/pharmaceuticals-and-life-sciences.webp",
    "bannerImages": [
      "/images/industry-banners/pharmaceuticals-and-life-sciences.webp"
    ]
  },
  {
    "id": "PX-020",
    "slug": "home-exercise-programme-app-for-a-physiotherapy-provider",
    "draftStatus": "illustrative",
    "title": "Home Exercise Programme App for a Physiotherapy Provider in the UK",
    "shortTitle": "Home Exercise Programme App for a Physiotherapy Provider",
    "industry": "Physiotherapy & Rehabilitation",
    "tags": [
      "Physiotherapy & Rehabilitation"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "SaaS & MVP Development",
      "Custom Software Development"
    ],
    "technologies": [
      "Flutter",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Musculoskeletal physiotherapy provider",
    "region": "United Kingdom",
    "blurb": "A patient app for prescribed exercise videos, reminders and progress, with a clinician portal.",
    "status": "illustrative",
    "overview": "A physiotherapy provider with clinics across the Midlands handed patients printed exercise sheets. Therapists had no idea whether exercises were done, and patients forgot technique between sessions.",
    "challenge": "The provider wanted patients guided by video at home and therapists able to see adherence and pain before the next appointment.",
    "solutionIntro": "The product pairs a simple patient app with a clinician tool:",
    "solutionPoints": [
      "",
      "Daily plan, reminders, video guidance and offline playback",
      "Pain, difficulty and completion logging after each session",
      "Clinician dashboard with adherence alerts and secure messaging"
    ],
    "solutionNote": "Programme builder with a filmed exercise library and templates by condition Patient data is stored in UK data centres and the app meets NHS digital accessibility guidance.",
    "ai": {
      "kind": "built",
      "intro": "AI helps clinicians read patient feedback quickly; it does not give clinical advice.",
      "points": [
        {
          "title": "Check-in summaries",
          "text": "A self-hosted Llama 4 model condenses each patient's pain and difficulty notes into two lines for the clinician."
        },
        {
          "title": "Adherence flags",
          "text": "Patients whose activity drops are flagged so the clinic can get in touch."
        },
        {
          "title": "Clinical boundary",
          "text": "Programmes are set and changed only by physiotherapists."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Flutter · Python · FastAPI · PostgreSQL · AWS (London)"
      },
      {
        "label": "Integrations",
        "items": "Mux video · Firebase Cloud Messaging · practice management system API · Apple Health and Google Health Connect · Llama 4 (self-hosted)"
      }
    ],
    "impactIntro": "Therapists arrive at each session knowing what happened since the last one.",
    "impactPoints": [
      "",
      "Adherence visible per patient",
      "Pain trends captured between visits",
      "Programmes reused through templates"
    ],
    "impactNote": "Exercise technique shown on video",
    "metrics": [
      {
        "value": "300+",
        "label": "Exercise videos in library"
      },
      {
        "value": "2",
        "label": "Apps (patient, clinician web)"
      },
      {
        "value": "3",
        "label": "Outcome measures tracked"
      },
      {
        "value": "99.5%",
        "label": "Target availability"
      }
    ],
    "cardImage": "/images/industries-page/physiotherapy-and-rehabilitation.webp",
    "image": "/images/industry-banners/physiotherapy-and-rehabilitation.webp",
    "gridImage": "/images/industry-banners/physiotherapy-and-rehabilitation.webp",
    "bannerImages": [
      "/images/industry-banners/physiotherapy-and-rehabilitation.webp"
    ]
  },
  {
    "id": "PX-022",
    "slug": "clinic-website-online-booking-and-local-seo-for-a-physiotherapy-group",
    "draftStatus": "illustrative",
    "title": "Clinic Website, Online Booking and Local SEO for a Physiotherapy Group in New Zealand",
    "shortTitle": "Clinic Website, Online Booking and Local SEO for a Physiotherapy Group",
    "industry": "Physiotherapy & Rehabilitation",
    "tags": [
      "Physiotherapy & Rehabilitation"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "SEO, AEO & GEO",
      "Systems & API Integration",
      "AI Chatbots & Voice Agents"
    ],
    "technologies": [
      "WordPress",
      "Cliniko",
      "Google Business Profile"
    ],
    "clientType": "Physiotherapy group with several clinics",
    "region": "New Zealand",
    "blurb": "A new multi-clinic website with integrated booking and a local search programme.",
    "status": "illustrative",
    "overview": "A physiotherapy group in Auckland and Hamilton had an ageing website that listed clinics on one page and sent bookings to a phone number. New patients searching by suburb found competitors first.",
    "challenge": "The owners wanted online booking tied to their practice system, clear information for accident-claim patients, and each clinic visible in its own area.",
    "solutionIntro": "Penaxis rebuilt the site and manages search:",
    "solutionPoints": [
      "",
      "Embedded booking connected to the practice management system",
      "Listing optimisation and review requests per clinic",
      "Ongoing content on injuries, ACC cover and recovery timelines"
    ],
    "solutionNote": "WordPress build with clinic, practitioner and condition templates Staff update practitioner profiles and opening hours themselves. After each appointment a Make scenario sends a review request, and content tasks are tracked on Monday.com.",
    "ai": {
      "kind": "built",
      "intro": "A website assistant answers common questions and guides visitors to the right booking.",
      "points": [
        {
          "title": "Service questions",
          "text": "Built in Voiceflow with GPT-5.5, it answers from the clinic's own service, fees and location pages."
        },
        {
          "title": "Booking guidance",
          "text": "Visitors are pointed to the right appointment type and clinic, then passed to online booking."
        },
        {
          "title": "No diagnosis",
          "text": "Symptom questions get a prompt to book or call, never an assessment."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "WordPress · PHP · custom block theme · Cloudflare · Looker Studio"
      },
      {
        "label": "Integrations",
        "items": "Cliniko booking API · Google Business Profile · Google Search Console · GA4 · Make · Monday.com · Voiceflow · GPT-5.5"
      }
    ],
    "impactIntro": "Patients can find the nearest clinic and book in the same visit.",
    "impactPoints": [
      "",
      "Each clinic visible for its suburb and services",
      "Accident-claim patients given clear next steps",
      "Enquiries reported by clinic"
    ],
    "impactNote": "Bookings made online at any hour",
    "metrics": [
      {
        "value": "6",
        "label": "Clinic pages"
      },
      {
        "value": "20+",
        "label": "Condition and service pages"
      },
      {
        "value": "1",
        "label": "Booking system integrated"
      },
      {
        "value": "Monthly",
        "label": "SEO reporting cycle"
      }
    ],
    "cardImage": "/images/industries-page/physiotherapy-and-rehabilitation.webp",
    "image": "/images/industry-banners/physiotherapy-and-rehabilitation.webp",
    "gridImage": "/images/industry-banners/physiotherapy-and-rehabilitation.webp",
    "bannerImages": [
      "/images/industry-banners/physiotherapy-and-rehabilitation.webp"
    ]
  },
  {
    "id": "PX-023",
    "slug": "online-therapy-platform-with-therapist-matching-for-a-provider",
    "draftStatus": "illustrative",
    "title": "Online Therapy Platform with Therapist Matching for a Provider in Canada",
    "shortTitle": "Online Therapy Platform with Therapist Matching for a Provider",
    "industry": "Mental Health & Psychology",
    "tags": [
      "Mental Health & Psychology"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "SaaS & MVP Development",
      "Custom Software Development",
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Online therapy provider",
    "region": "Canada",
    "blurb": "A platform that matches clients to registered therapists and runs sessions, messaging and billing in one place.",
    "status": "illustrative",
    "overview": "A Toronto provider matched clients to therapists by email. Intake took days, therapists' provincial registrations were checked by hand, and sessions ran on a tool that was separate from notes and billing.",
    "challenge": "The provider wanted a client to go from sign-up to a booked session in one sitting, with privacy obligations under Canadian health-information law built in.",
    "solutionIntro": "The platform covers the full client journey:",
    "solutionPoints": [
      "Intake questionnaire and rules-based matching by need, language, province and availability",
      "Therapist onboarding with registration and insurance verification",
      "Secure video, messaging and session notes",
      "Subscriptions, per-session billing and receipts for insurance claims"
    ],
    "solutionNote": "Clients can request a different therapist at any time without contacting support. Therapist onboarding steps and reminder emails are triggered through Zapier.",
    "ai": {
      "kind": "built",
      "intro": "Matching combines stated preferences with meaning-based search; clients always choose from a shortlist.",
      "points": [
        {
          "title": "Preference matching",
          "text": "Cohere Embed v4 compares what a client is looking for with therapist profiles, alongside rules for licence, language and availability."
        },
        {
          "title": "Explained shortlist",
          "text": "Each suggested therapist is shown with the reasons for the match."
        },
        {
          "title": "Privacy",
          "text": "Session content is never used for matching or sent to a model."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · Django · PostgreSQL · AWS (Canada Central)"
      },
      {
        "label": "Integrations",
        "items": "Daily video API · Stripe Billing · Twilio SendGrid · identity verification service · Zapier · Cohere Embed v4"
      }
    ],
    "impactIntro": "Intake and matching happen on the platform rather than in an inbox.",
    "impactPoints": [
      "Clients matched and booked in one session",
      "Registrations verified before a therapist is listed",
      "Sessions, notes and billing in one record",
      "Health data kept in Canada"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "3",
        "label": "Portals (client, therapist, admin)"
      },
      {
        "value": "2",
        "label": "Languages (English, French)"
      },
      {
        "value": "<24 h",
        "label": "Target time from sign-up to match"
      },
      {
        "value": "1",
        "label": "Region for data residency (Canada)"
      }
    ],
    "cardImage": "/images/industries-page/mental-health-and-psychology.webp",
    "image": "/images/industry-banners/mental-health-and-psychology.webp",
    "gridImage": "/images/industry-banners/mental-health-and-psychology.webp",
    "bannerImages": [
      "/images/industry-banners/mental-health-and-psychology.webp"
    ]
  },
  {
    "id": "PX-024",
    "slug": "intake-and-administration-automation-for-a-psychology-practice",
    "draftStatus": "illustrative",
    "title": "Intake and Administration Automation for a Psychology Practice in Australia",
    "shortTitle": "Intake and Administration Automation for a Psychology Practice",
    "industry": "Mental Health & Psychology",
    "tags": [
      "Mental Health & Psychology"
    ],
    "services": [
      "digital-transformation"
    ],
    "subServices": [
      "AI & Workflow Automation",
      "Business Process Consulting",
      "Systems & API Integration"
    ],
    "technologies": [
      "Make",
      "Monday.com",
      "Llama 4"
    ],
    "clientType": "Psychology practice with 15 clinicians",
    "region": "Australia",
    "blurb": "Automated intake, referral handling, reminders and billing follow-up around the existing practice system.",
    "status": "illustrative",
    "overview": "A Brisbane psychology practice ran intake through a shared mailbox. GP referrals arrived as scans, consent forms were chased by phone, and Medicare rebate paperwork delayed billing.",
    "challenge": "The practice manager wanted the routine steps automated without replacing the clinical system, and clinicians kept out of the admin loop.",
    "solutionIntro": "Penaxis mapped the process first, then automated it:",
    "solutionPoints": [
      "",
      "Reminder sequences for missing documents and upcoming sessions",
      "Waitlist offers when a slot opens",
      "Invoice, rebate-claim and overdue follow-up routines"
    ],
    "solutionNote": "Enquiry form that creates the client record and requests referral and consent Automations move only administrative data; clinical notes stay inside the practice system. Each new enquiry becomes an item on a Monday.com board that staff work through.",
    "ai": {
      "kind": "built",
      "intro": "AI handles two reading tasks, on a model the practice hosts itself so client information stays in its own environment.",
      "points": [
        {
          "title": "Enquiry triage",
          "text": "Llama 4 reads each intake form and suggests the service type, urgency and best-matched clinician for the practice manager to confirm."
        },
        {
          "title": "Referral summaries",
          "text": "Referral letters are summarised into a short intake note attached to the client's file."
        },
        {
          "title": "Human approval",
          "text": "Nothing is sent or booked on the model's suggestion alone; staff approve each step on the board."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Make · Monday.com · Halaxy · Xero · Microsoft 365 · Typeform"
      },
      {
        "label": "Integrations",
        "items": "Halaxy API · Medicare claiming via practice system · Xero · Twilio SMS · Outlook · Llama 4 (self-hosted)"
      }
    ],
    "impactIntro": "Intake staff work from a board of exceptions instead of an inbox.",
    "impactPoints": [
      "",
      "Cancelled slots offered to the waitlist automatically",
      "Billing follow-up run on schedule",
      "Clinicians freed from administrative messages"
    ],
    "impactNote": "New clients onboarded with complete paperwork",
    "metrics": [
      {
        "value": "9",
        "label": "Workflows automated"
      },
      {
        "value": "3",
        "label": "Systems connected"
      },
      {
        "value": "0",
        "label": "Clinical notes handled by automations"
      },
      {
        "value": "5",
        "label": "Process maps delivered"
      }
    ],
    "cardImage": "/images/industries-page/mental-health-and-psychology.webp",
    "image": "/images/industry-banners/mental-health-and-psychology.webp",
    "gridImage": "/images/industry-banners/mental-health-and-psychology.webp",
    "bannerImages": [
      "/images/industry-banners/mental-health-and-psychology.webp"
    ]
  },
  {
    "id": "PX-025",
    "slug": "employee-wellbeing-check-in-app-and-insights-dashboard-for-a-provider",
    "draftStatus": "illustrative",
    "title": "Employee Wellbeing Check-In App and Insights Dashboard for a Provider in Denmark",
    "shortTitle": "Employee Wellbeing Check-In App and Insights Dashboard for a Provider",
    "industry": "Mental Health & Psychology",
    "tags": [
      "Mental Health & Psychology"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "Data & Business Intelligence",
      "SaaS & MVP Development"
    ],
    "technologies": [
      "React Native",
      "Supabase",
      "Metabase"
    ],
    "clientType": "Workplace wellbeing provider",
    "region": "Denmark",
    "blurb": "A short weekly check-in app for employees with anonymised trend reporting for employers.",
    "status": "illustrative",
    "overview": "A Copenhagen provider delivered wellbeing workshops to employers and measured impact with an annual survey. Results arrived too late to act on, and employees doubted that answers were anonymous.",
    "challenge": "The provider wanted a light weekly pulse employees would trust, and reporting that showed employers trends without exposing any individual.",
    "solutionIntro": "The product has an employee app and an employer view:",
    "solutionPoints": [
      "",
      "Personal history and matched self-help content",
      "Aggregated dashboards with minimum-group thresholds and suppression",
      "Employer admin for departments, campaigns and exports"
    ],
    "solutionNote": "Weekly check-in with optional notes and reminders The privacy model was documented in plain language and shown to employees at onboarding.",
    "ai": {
      "kind": "built",
      "intro": "AI reads optional free-text comments so themes can be reported without exposing individuals.",
      "points": [
        {
          "title": "Theme detection",
          "text": "A Mistral Small 4 model hosted in the EU groups anonymous comments into themes such as workload or management."
        },
        {
          "title": "Anonymity threshold",
          "text": "Themes are shown only for groups above a minimum size."
        },
        {
          "title": "No individual scoring",
          "text": "The system never rates or flags a named employee."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React Native · Expo · Supabase (PostgreSQL, EU region) · Metabase · TypeScript"
      },
      {
        "label": "Integrations",
        "items": "Microsoft Entra ID and Google SSO · Expo push notifications · HRIS department import · Mistral Small 4 (EU-hosted)"
      }
    ],
    "impactIntro": "Employers see how teams are doing this month rather than last year.",
    "impactPoints": [
      "",
      "Anonymity enforced by design, not policy",
      "Content matched to what people report",
      "Programme effect visible over time"
    ],
    "impactNote": "Regular signal with little effort from employees",
    "metrics": [
      {
        "value": "5",
        "label": "Check-in dimensions"
      },
      {
        "value": "8",
        "label": "Minimum group size for reporting"
      },
      {
        "value": "2",
        "label": "Languages (Danish, English)"
      },
      {
        "value": "60 s",
        "label": "Target check-in time"
      }
    ],
    "cardImage": "/images/industries-page/mental-health-and-psychology.webp",
    "image": "/images/industry-banners/mental-health-and-psychology.webp",
    "gridImage": "/images/industry-banners/mental-health-and-psychology.webp",
    "bannerImages": [
      "/images/industry-banners/mental-health-and-psychology.webp"
    ]
  },
  {
    "id": "PX-027",
    "slug": "tenant-portal-and-maintenance-platform-for-a-property-manager",
    "draftStatus": "illustrative",
    "title": "Tenant Portal and Maintenance Platform for a Property Manager in Dubai",
    "shortTitle": "Tenant Portal and Maintenance Platform for a Property Manager",
    "industry": "Real Estate & Property Management",
    "tags": [
      "Real Estate & Property"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Mobile App Development",
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "React Native",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Residential property management company",
    "region": "United Arab Emirates",
    "blurb": "A tenant app and operations console for rent, renewals and maintenance across a residential portfolio.",
    "status": "illustrative",
    "overview": "A manager of several hundred apartments in Dubai handled rent cheques, renewals and repairs by phone and WhatsApp. Tenants had no record of their requests, and owners waited for monthly spreadsheets.",
    "challenge": "The company wanted tenants to serve themselves, contractors to work from clear job tickets, and owners to see their units without calling.",
    "solutionIntro": "The platform connects the three parties:",
    "solutionPoints": [
      "",
      "Ticketing with categories, contractor assignment, photos and sign-off",
      "Lease register with renewal workflow and Ejari document tracking",
      "Owner statements and portfolio dashboards"
    ],
    "solutionNote": "Tenant app for payments, documents, renewals and maintenance requests Payments post to the accounting system automatically, including post-dated cheque schedules. Maintenance updates and rent reminders are sent through n8n workflows.",
    "ai": {
      "kind": "built",
      "intro": "A WhatsApp assistant takes maintenance requests in Arabic and English.",
      "points": [
        {
          "title": "Request intake",
          "text": "A Botpress assistant collects the unit, issue type and photos, then opens the ticket in the platform."
        },
        {
          "title": "Two languages",
          "text": "Qwen3.8 handles Arabic and English messages, including mixed-language text, and replies in the tenant's language."
        },
        {
          "title": "Clear limits",
          "text": "The assistant books visits and reports status; payments, disputes and emergencies go straight to staff."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React Native · Python · FastAPI · PostgreSQL · n8n · AWS (UAE region)"
      },
      {
        "label": "Integrations",
        "items": "Telr payment gateway · Zoho Books · WhatsApp Business API · UAE Pass login · Firebase Cloud Messaging · Botpress · Qwen3.8"
      }
    ],
    "impactIntro": "Requests, payments and documents now have one home.",
    "impactPoints": [
      "",
      "Renewals started before leases lapse",
      "Owners informed without manual reports",
      "Fewer calls to the office for status"
    ],
    "impactNote": "Maintenance tracked from report to sign-off",
    "metrics": [
      {
        "value": "3",
        "label": "Portals (tenant, operations, owner)"
      },
      {
        "value": "2",
        "label": "Languages (English, Arabic)"
      },
      {
        "value": "5",
        "label": "Maintenance priority levels"
      },
      {
        "value": "99.5%",
        "label": "Target availability"
      }
    ],
    "cardImage": "/images/industries-page/real-estate-and-property-management.webp",
    "image": "/images/industry-banners/real-estate-and-property.webp",
    "gridImage": "/images/industry-banners/real-estate-and-property.webp",
    "bannerImages": [
      "/images/industry-banners/real-estate-and-property.webp"
    ]
  },
  {
    "id": "PX-028",
    "slug": "sales-crm-and-broker-portal-for-a-residential-developer",
    "draftStatus": "illustrative",
    "title": "Sales CRM and Broker Portal for a Residential Developer in Saudi Arabia",
    "shortTitle": "Sales CRM and Broker Portal for a Residential Developer",
    "industry": "Real Estate & Property Management",
    "tags": [
      "Real Estate & Property"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "CRM & ERP Solutions",
      "Systems & API Integration",
      "Business Process Consulting"
    ],
    "technologies": [
      "Salesforce Sales Cloud",
      "Experience Cloud",
      "MuleSoft"
    ],
    "clientType": "Residential developer selling off-plan",
    "region": "Saudi Arabia",
    "blurb": "A Salesforce implementation covering leads, unit inventory, reservations and external brokers.",
    "status": "illustrative",
    "overview": "A developer launching communities in Riyadh and Jeddah tracked enquiries in spreadsheets per sales office. Two agents could offer the same unit, brokers disputed who introduced a buyer, and marketing could not see which campaigns led to reservations.",
    "challenge": "The commercial director wanted one inventory, clear lead ownership, and a broker channel that scaled for each new launch.",
    "solutionIntro": "Penaxis configured and extended the CRM around the sales process:",
    "solutionPoints": [
      "",
      "Unit inventory with holds, reservations, payment plans and approval steps",
      "Broker portal for client registration, protection periods and commission statements",
      "Buyer communications on milestones and payment schedules"
    ],
    "solutionNote": "Lead capture from web, portals, social forms and call centre with assignment rules Process workshops with sales, finance and legal fixed the rules before configuration began.",
    "ai": {
      "kind": "built",
      "intro": "AI helps the sales team prioritise and prepare, inside the CRM.",
      "points": [
        {
          "title": "Lead scoring",
          "text": "A scoring model ranks enquiries by likelihood to book a viewing."
        },
        {
          "title": "Call summaries",
          "text": "GPT-5.5 turns call notes and WhatsApp threads into a short brief on the lead record, in Arabic or English."
        },
        {
          "title": "Broker replies",
          "text": "Draft answers to common broker questions are suggested for the agent to approve."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Salesforce Sales Cloud · Experience Cloud · Apex · Lightning Web Components · MuleSoft"
      },
      {
        "label": "Integrations",
        "items": "ERP finance integration · property portals · Meta lead forms · WhatsApp Business API · e-signature · GPT-5.5"
      }
    ],
    "impactIntro": "Sales, brokers and finance now work from the same record of who is buying what.",
    "impactPoints": [
      "",
      "Broker introductions time-stamped and protected",
      "Campaigns linked to reservations",
      "Launches opened to brokers on day one"
    ],
    "impactNote": "No double-selling of units",
    "metrics": [
      {
        "value": "4",
        "label": "Lead sources integrated"
      },
      {
        "value": "2",
        "label": "Languages (Arabic, English)"
      },
      {
        "value": "1",
        "label": "Live unit inventory"
      },
      {
        "value": "<5 min",
        "label": "Target lead response time"
      }
    ],
    "cardImage": "/images/industries-page/real-estate-and-property-management.webp",
    "image": "/images/industry-banners/real-estate-and-property.webp",
    "gridImage": "/images/industry-banners/real-estate-and-property.webp",
    "bannerImages": [
      "/images/industry-banners/real-estate-and-property.webp"
    ]
  },
  {
    "id": "PX-030",
    "slug": "estimating-boq-and-project-cost-control-system-for-a-fit-out-contractor",
    "draftStatus": "illustrative",
    "title": "Estimating, BOQ and Project Cost Control System for a Fit-Out Contractor in the UAE",
    "shortTitle": "Estimating, BOQ and Project Cost Control System for a Fit-Out Contractor",
    "industry": "Architecture, Interiors & Fit-Out",
    "tags": [
      "Architecture, Interiors & Fit-Out"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "CRM & ERP Solutions",
      "Business Process Consulting"
    ],
    "technologies": [
      "Python",
      "Django",
      "PostgreSQL"
    ],
    "clientType": "Interior fit-out contractor",
    "region": "United Arab Emirates",
    "blurb": "A project system linking tender estimates, bills of quantities, procurement and job costing.",
    "status": "illustrative",
    "overview": "A fit-out contractor delivering offices and restaurants in Dubai and Abu Dhabi estimated in Excel. Once a job was won, the estimate was not linked to purchasing, so cost overruns surfaced at final account.",
    "challenge": "The directors wanted estimates built the same way every time and live cost against budget on each project, including variations.",
    "solutionIntro": "Penaxis reviewed the tender-to-handover process and built around it:",
    "solutionPoints": [
      "",
      "Budget creation from the awarded estimate",
      "Purchase requests, orders and subcontract packages tied to BOQ lines",
      "Variations, progress claims and cost-to-complete reporting"
    ],
    "solutionNote": "Estimating with a rate library, BOQ import and revision history The system exchanges invoices and payments with the firm's accounting package.",
    "ai": {
      "kind": "built",
      "intro": "AI takes the retyping out of estimating.",
      "points": [
        {
          "title": "BOQ extraction",
          "text": "Gemini 3.1 Pro reads tender BOQs in Excel and PDF and maps each line to the company's cost codes."
        },
        {
          "title": "Rate suggestions",
          "text": "Rates from similar past projects are suggested for each line, with the source project shown."
        },
        {
          "title": "Estimator control",
          "text": "Every extracted line and suggested rate is confirmed by an estimator before it enters the estimate."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · Django · PostgreSQL · React · Redis · AWS (UAE region)"
      },
      {
        "label": "Integrations",
        "items": "Zoho Books accounting · Excel BOQ import · email approvals · document storage · Gemini 3.1 Pro · LangChain"
      }
    ],
    "impactIntro": "Commercial position on a job is visible while it can still be changed.",
    "impactPoints": [
      "",
      "Purchasing checked against budget lines",
      "Variations tracked to approval and billing",
      "Margin reported per project each week"
    ],
    "impactNote": "Estimates produced from shared rates",
    "metrics": [
      {
        "value": "6",
        "label": "Core modules"
      },
      {
        "value": "5",
        "label": "User roles"
      },
      {
        "value": "1",
        "label": "Rate library"
      },
      {
        "value": "Weekly",
        "label": "Cost report cadence"
      }
    ],
    "cardImage": "/images/industries-page/architecture-interiors-and-fit-out.webp",
    "image": "/images/industry-banners/architecture-interiors-and-fit-out.webp",
    "gridImage": "/images/industry-banners/architecture-interiors-and-fit-out.webp",
    "bannerImages": [
      "/images/industry-banners/architecture-interiors-and-fit-out.webp"
    ]
  },
  {
    "id": "PX-031",
    "slug": "portfolio-website-and-social-media-programme-for-an-architecture-studio",
    "draftStatus": "illustrative",
    "title": "Portfolio Website and Social Media Programme for an Architecture Studio in Stockholm",
    "shortTitle": "Portfolio Website and Social Media Programme for an Architecture Studio",
    "industry": "Architecture, Interiors & Fit-Out",
    "tags": [
      "Architecture, Interiors & Fit-Out"
    ],
    "services": [
      "sales-growth",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Social Media Marketing"
    ],
    "technologies": [
      "Webflow",
      "Figma",
      "LinkedIn"
    ],
    "clientType": "Architecture and interiors studio",
    "region": "Sweden",
    "blurb": "A Webflow portfolio the studio edits itself, with a LinkedIn and Instagram programme built on project stories.",
    "status": "illustrative",
    "overview": "A Stockholm studio won work by referral and competition. Its website was several years out of date, and completed projects reached clients' attention only when published elsewhere.",
    "challenge": "The partners wanted a site that did justice to the work, was easy to update, and a modest, regular presence where developers and public clients look.",
    "solutionIntro": "Penaxis designed and built the site, then set up the content routine:",
    "solutionPoints": [
      "Webflow build with CMS collections for projects, people and news",
      "Editorial templates the studio can populate without design help",
      "Photography and drawing guidelines for consistent presentation",
      "Monthly LinkedIn and Instagram content drawn from live and completed projects"
    ],
    "solutionNote": "Each new project page becomes the source for that month's posts. New projects published in Webflow create draft posts through Make, and the content calendar runs on Monday.com.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Webflow · Figma · Webflow Localization · custom interactions · Make · Monday.com"
      },
      {
        "label": "Integrations",
        "items": "LinkedIn · Instagram · Mailchimp · Google Search Console · Plausible Analytics"
      }
    ],
    "impactIntro": "The studio publishes its own work on its own schedule.",
    "impactPoints": [
      "Projects added in-house within a day",
      "Bilingual presentation for international competitions",
      "Regular visibility with client audiences",
      "One source of content for site and social"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "40",
        "label": "Projects migrated"
      },
      {
        "value": "2",
        "label": "Languages (Swedish, English)"
      },
      {
        "value": "8",
        "label": "Posts per month"
      },
      {
        "value": "2",
        "label": "Social platforms"
      }
    ],
    "cardImage": "/images/industries-page/architecture-interiors-and-fit-out.webp",
    "image": "/images/industry-banners/architecture-interiors-and-fit-out.webp",
    "gridImage": "/images/industry-banners/architecture-interiors-and-fit-out.webp",
    "bannerImages": [
      "/images/industry-banners/architecture-interiors-and-fit-out.webp"
    ]
  },
  {
    "id": "PX-033",
    "slug": "offline-first-site-reporting-app-for-a-civil-contractor",
    "draftStatus": "illustrative",
    "title": "Offline-First Site Reporting App for a Civil Contractor in Ireland",
    "shortTitle": "Offline-First Site Reporting App for a Civil Contractor",
    "industry": "Construction & Engineering",
    "tags": [
      "Construction & Engineering"
    ],
    "services": [
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "Custom Software Development"
    ],
    "technologies": [
      "React Native",
      "WatermelonDB",
      "Python"
    ],
    "clientType": "Civil engineering contractor",
    "region": "Ireland",
    "blurb": "A mobile app for daily diaries, inspections and snags that works without signal and syncs to head office.",
    "status": "illustrative",
    "overview": "A contractor building roads and water schemes across rural Ireland wrote site diaries on paper. Reports reached the office days later, photos lived on personal phones, and disputes over delays were hard to evidence.",
    "challenge": "The contracts director wanted same-day records from every site, including those with no coverage, and a defensible history for claims.",
    "solutionIntro": "The app was designed with site engineers and foremen:",
    "solutionPoints": [
      "",
      "Inspections and snags pinned to drawings with photo markup",
      "Local storage with background sync and conflict resolution",
      "Office portal with PDF reports, search and exports"
    ],
    "solutionNote": "Daily diary with labour, plant, weather, deliveries and delays Records are time-stamped and location-tagged at capture and cannot be edited after sign-off. Submitted reports are filed to SharePoint and routed for sign-off by Power Automate flows.",
    "ai": {
      "kind": "built",
      "intro": "Voice notes become structured diary entries, so engineers record more with less typing.",
      "points": [
        {
          "title": "Speech to diary",
          "text": "Deepgram Nova-3 transcribes voice notes once the phone is back online."
        },
        {
          "title": "Structuring",
          "text": "GPT-5.5 sorts the transcript into labour, plant, delays and instructions for the engineer to confirm."
        },
        {
          "title": "Sign-off unchanged",
          "text": "Nothing is filed until the engineer reviews and signs the entry."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React Native · WatermelonDB · Python · FastAPI · PostgreSQL · AWS S3 · AWS (Ireland)"
      },
      {
        "label": "Integrations",
        "items": "Met Éireann weather data · Microsoft Entra ID · Power Automate flows for SharePoint filing and sign-off · PDF generation · Deepgram Nova-3 · GPT-5.5"
      }
    ],
    "impactIntro": "The office sees what happened on site the same day.",
    "impactPoints": [
      "",
      "Photos stored with the project, not on personal phones",
      "Snags assigned and tracked to close-out",
      "Contemporaneous evidence for delay and variation claims"
    ],
    "impactNote": "Records captured regardless of signal",
    "metrics": [
      {
        "value": "5",
        "label": "Form types (diary, inspection, snag, delivery, safety)"
      },
      {
        "value": "100%",
        "label": "Capture available offline"
      },
      {
        "value": "3",
        "label": "User roles"
      },
      {
        "value": "Same day",
        "label": "Target diary submission"
      }
    ],
    "cardImage": "/images/industries-page/construction-and-engineering.webp",
    "image": "/images/industry-banners/construction-and-engineering.webp",
    "gridImage": "/images/industry-banners/construction-and-engineering.webp",
    "bannerImages": [
      "/images/industry-banners/construction-and-engineering.webp"
    ]
  },
  {
    "id": "PX-035",
    "slug": "work-order-and-planned-maintenance-platform-for-a-facilities-manager",
    "draftStatus": "illustrative",
    "title": "Work Order and Planned Maintenance Platform for a Facilities Manager in Riyadh",
    "shortTitle": "Work Order and Planned Maintenance Platform for a Facilities Manager",
    "industry": "Facilities Management & Home Services",
    "tags": [
      "Home Services & Maintenance"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Mobile App Development",
      "Business Process Consulting"
    ],
    "technologies": [
      "Flutter",
      ".NET",
      "SQL Server"
    ],
    "clientType": "Facilities management company",
    "region": "Saudi Arabia",
    "blurb": "A CAFM-style system with a technician app, asset register and client reporting.",
    "status": "illustrative",
    "overview": "A facilities manager serving office towers and retail sites in Riyadh logged calls in a spreadsheet and dispatched technicians by phone. Planned maintenance slipped, and monthly client reports were compiled by hand.",
    "challenge": "Management wanted every job tracked against its service level, technicians guided by checklists, and clients able to see performance themselves.",
    "solutionIntro": "Penaxis mapped helpdesk and field processes, then built:",
    "solutionPoints": [
      "",
      "Reactive work orders with SLA timers, assignment and escalation",
      "Planned maintenance schedules with checklists by asset type",
      "Technician app with offline mode, parts, photos and sign-off"
    ],
    "solutionNote": "Asset register with QR tags, locations and maintenance history Clients receive a portal with live status and automated monthly reports. Approvals and escalation emails run on Power Automate.",
    "ai": {
      "kind": "built",
      "intro": "AI sorts incoming requests so the help desk starts with a complete work order.",
      "points": [
        {
          "title": "Request classification",
          "text": "Qwen3.8 reads WhatsApp and portal requests in Arabic or English and sets trade, priority and location."
        },
        {
          "title": "Duplicate check",
          "text": "New requests are compared with open work orders for the same asset to avoid double dispatch."
        },
        {
          "title": "Dispatcher approval",
          "text": "The help desk confirms or corrects each suggestion."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Flutter · .NET 8 · SQL Server · Azure (UAE North) · Power BI Embedded · Power Automate"
      },
      {
        "label": "Integrations",
        "items": "WhatsApp Business API · SMS gateway · ERP inventory · Google Maps Platform · Qwen3.8"
      }
    ],
    "impactIntro": "Maintenance work is planned, timed and reported from one system.",
    "impactPoints": [
      "",
      "Response and completion measured per contract",
      "Technicians working from asset history",
      "Client reports produced automatically"
    ],
    "impactNote": "Planned tasks scheduled and evidenced",
    "metrics": [
      {
        "value": "4",
        "label": "User groups"
      },
      {
        "value": "2",
        "label": "Languages (Arabic, English)"
      },
      {
        "value": "2",
        "label": "Work types (reactive, planned)"
      },
      {
        "value": "100%",
        "label": "Jobs tracked against SLA"
      }
    ],
    "cardImage": "/images/industries-page/facilities-management-and-home-services.webp",
    "image": "/images/industry-banners/home-services-and-maintenance.webp",
    "gridImage": "/images/industry-banners/home-services-and-maintenance.webp",
    "bannerImages": [
      "/images/industry-banners/home-services-and-maintenance.webp"
    ]
  },
  {
    "id": "PX-036",
    "slug": "after-hours-ai-voice-agent-for-an-hvac-and-plumbing-company",
    "draftStatus": "illustrative",
    "title": "After-Hours AI Voice Agent for an HVAC and Plumbing Company in Arizona",
    "shortTitle": "After-Hours AI Voice Agent for an HVAC and Plumbing Company",
    "industry": "Facilities Management & Home Services",
    "tags": [
      "Home Services & Maintenance"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "AI Chatbots & Voice Agents",
      "Systems & API Integration",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Retell AI",
      "Python",
      "ServiceTitan API"
    ],
    "clientType": "Residential HVAC and plumbing company",
    "region": "United States",
    "blurb": "A voice agent that answers overflow and night calls, triages urgency and books jobs into the dispatch system.",
    "status": "illustrative",
    "overview": "An Arizona contractor missed a large share of evening and weekend calls in summer. The answering service only took messages, and callers with no cooling phoned a competitor before morning.",
    "challenge": "The owner wanted every call answered, real emergencies sent to the on-call technician, and routine jobs booked into open slots without office staff.",
    "solutionIntro": "Penaxis configured and integrated the agent:",
    "solutionPoints": [
      "",
      "Live capacity check and booking through the dispatch system's API",
      "Warm transfer to the on-call technician for emergencies",
      "Text confirmations, call summaries and next-morning hand-over notes"
    ],
    "solutionNote": "Call flows for no-cooling, leaks, maintenance and existing-job questions The agent quotes only the diagnostic and after-hours fees; repair pricing is left to the technician. After each call an n8n workflow creates the job, alerts the on-call technician and sends the customer a confirmation.",
    "ai": {
      "kind": "built",
      "intro": "The agent uses a managed voice platform with the company's own rules and data behind it.",
      "points": [
        {
          "title": "Conversation",
          "text": "Retell AI handles turn-taking and speech, with GPT-5.5 following the triage script and calling booking tools."
        },
        {
          "title": "Triage rules",
          "text": "Urgency is decided from stated symptoms, outdoor temperature and household vulnerability, using rules agreed with the service manager."
        },
        {
          "title": "Summaries",
          "text": "Each call ends with a structured note in the job record so the technician arrives informed."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Retell AI · Python · FastAPI · PostgreSQL · n8n · AWS Lambda"
      },
      {
        "label": "Integrations",
        "items": "ServiceTitan API · Twilio · weather API · GPT-5.5 · Slack alerts"
      }
    ],
    "impactIntro": "Night and overflow calls now end in a booked job or a live transfer.",
    "impactPoints": [
      "",
      "Emergencies reaching a technician within minutes",
      "Office staff starting the day with booked work",
      "Call reasons visible for staffing decisions"
    ],
    "impactNote": "No caller sent to voicemail",
    "metrics": [
      {
        "value": "24/7",
        "label": "Call coverage"
      },
      {
        "value": "3",
        "label": "Urgency tiers"
      },
      {
        "value": "2",
        "label": "Languages (English, Spanish)"
      },
      {
        "value": "<1 s",
        "label": "Target voice response latency"
      }
    ],
    "cardImage": "/images/industries-page/facilities-management-and-home-services.webp",
    "image": "/images/industry-banners/home-services-and-maintenance.webp",
    "gridImage": "/images/industry-banners/home-services-and-maintenance.webp",
    "bannerImages": [
      "/images/industry-banners/home-services-and-maintenance.webp"
    ]
  },
  {
    "id": "PX-038",
    "slug": "lead-management-crm-and-inventory-integration-for-a-dealership-group",
    "draftStatus": "illustrative",
    "title": "Lead Management CRM and Inventory Integration for a Dealership Group in the UAE",
    "shortTitle": "Lead Management CRM and Inventory Integration for a Dealership Group",
    "industry": "Automotive & Mobility",
    "tags": [
      "Automotive & Auto Care"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "CRM & ERP Solutions",
      "Systems & API Integration",
      "Business Process Consulting",
      "AI Chatbots & Voice Agents"
    ],
    "technologies": [
      "Zoho CRM",
      "Vapi",
      "Python"
    ],
    "clientType": "Multi-brand car dealership group",
    "region": "United Arab Emirates",
    "blurb": "A Zoho CRM build that unifies showroom, web, portal and WhatsApp leads against live vehicle stock.",
    "status": "illustrative",
    "overview": "A group representing several brands across Dubai and Sharjah received enquiries from its websites, classifieds portals, Instagram and walk-ins. Each showroom tracked them differently, hot leads waited hours for a call, and the same customer could be chased by two salespeople.",
    "challenge": "Group management wanted one lead process, visibility of follow-up discipline, and enquiries matched to cars actually in stock.",
    "solutionIntro": "Penaxis ran process workshops per brand, then implemented:",
    "solutionPoints": [
      "Lead capture and de-duplication from web forms, portals, social and call centre",
      "Round-robin assignment with response timers and escalation",
      "Vehicle stock, pricing and reservation status synced from the dealer management system",
      "Test-drive, finance and trade-in stages with WhatsApp templates"
    ],
    "solutionNote": "Service-due reminders reuse the same customer record after the sale.",
    "ai": {
      "kind": "built",
      "intro": "A voice agent calls back new enquiries within minutes when the sales team is busy or closed.",
      "points": [
        {
          "title": "Speed to lead",
          "text": "A Vapi voice agent phones each new web or portal lead, confirms the model of interest and offers a test-drive slot."
        },
        {
          "title": "Qualification",
          "text": "GPT-5.5 follows the dealership's script, captures budget, trade-in and timing, and writes them to the lead record in Zoho CRM."
        },
        {
          "title": "Hand-over",
          "text": "Hot leads are transferred live to a salesperson; the rest are booked or scheduled for follow-up."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Zoho CRM · Deluge · Zoho Flow · Python middleware · PostgreSQL · Vapi"
      },
      {
        "label": "Integrations",
        "items": "Dealer management system API · classifieds portals · Meta lead ads · WhatsApp Business API · telephony · Vapi voice agent · GPT-5.5"
      }
    ],
    "impactIntro": "Every enquiry now has an owner, a timer and a car attached.",
    "impactPoints": [
      "Leads from all sources in one queue",
      "Follow-up speed measured by showroom",
      "Duplicate chasing eliminated",
      "Sales conversations linked to live stock"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "6",
        "label": "Lead sources unified"
      },
      {
        "value": "2",
        "label": "Languages (Arabic, English)"
      },
      {
        "value": "1",
        "label": "Stock feed from the DMS"
      },
      {
        "value": "<10 min",
        "label": "Target first contact"
      }
    ],
    "cardImage": "/images/industries-page/automotive-and-mobility.webp",
    "image": "/images/industry-banners/automotive-and-auto-care.webp",
    "gridImage": "/images/industry-banners/automotive-and-auto-care.webp",
    "bannerImages": [
      "/images/industry-banners/automotive-and-auto-care.webp"
    ]
  },
  {
    "id": "PX-042",
    "slug": "shipment-portal-and-ai-document-processing-for-a-freight-forwarder",
    "draftStatus": "illustrative",
    "title": "Shipment Portal and AI Document Processing for a Freight Forwarder in Hamburg",
    "shortTitle": "Shipment Portal and AI Document Processing for a Freight Forwarder",
    "industry": "Logistics & Transportation",
    "tags": [
      "Logistics & Transportation"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "AI & Workflow Automation",
      "LLM & RAG Solutions",
      "Systems & API Integration",
      "Web & E-Commerce Development"
    ],
    "technologies": [
      "Python",
      "Next.js",
      "Gemini 3.1 Pro"
    ],
    "clientType": "Freight forwarder and customs broker",
    "region": "Germany",
    "blurb": "A customer tracking portal with automated extraction of bills of lading, invoices and customs documents.",
    "status": "illustrative",
    "overview": "A Hamburg forwarder handled thousands of shipping documents a month. Staff keyed bills of lading, commercial invoices and packing lists into the transport management system, and customers emailed to ask where their freight was.",
    "challenge": "Management wanted documents read automatically with a person checking only exceptions, and customers able to track shipments and download paperwork themselves.",
    "solutionIntro": "The solution has an intake pipeline and a customer portal:",
    "solutionPoints": [
      "Email and upload intake with document classification",
      "Field extraction for parties, ports, container numbers, weights, HS codes and charges",
      "Cross-document checks between invoice, packing list and bill of lading",
      "Portal with milestones, documents and notifications fed from the transport system"
    ],
    "solutionNote": "Verified data is written to the transport management system and customs filing tool through their interfaces. Incoming emails and attachments are collected and routed by n8n before extraction. Where the customs broker tool has no interface, a UiPath robot keys in the validated declaration data.",
    "ai": {
      "kind": "built",
      "intro": "A multimodal model reads documents directly; rules and people guard the result.",
      "points": [
        {
          "title": "Document understanding",
          "text": "Gemini 3.1 Pro extracts fields from scans and PDFs in any carrier layout, guided by plain-language field definitions."
        },
        {
          "title": "Validation",
          "text": "Container check digits, port codes and totals are verified by code, and mismatches between documents are flagged."
        },
        {
          "title": "Review loop",
          "text": "Corrections made by operators are stored as examples that improve prompts for that carrier's format."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · LangChain · Next.js · PostgreSQL · Celery · n8n · UiPath · Google Cloud (Frankfurt)"
      },
      {
        "label": "Integrations",
        "items": "CargoWise integration · ATLAS customs interface via broker tool · carrier tracking APIs · Gemini 3.1 Pro on Vertex AI · Microsoft 365 mail"
      }
    ],
    "impactIntro": "Operators check exceptions instead of typing documents, and customers answer their own status questions.",
    "impactPoints": [
      "Document data entered once, by the system",
      "Discrepancies caught before customs filing",
      "Shipment status available to customers at any time",
      "Throughput no longer tied to headcount at peak"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "6",
        "label": "Document types processed"
      },
      {
        "value": "2",
        "label": "Languages (German, English)"
      },
      {
        "value": "100%",
        "label": "Low-confidence fields sent to review"
      },
      {
        "value": "95%",
        "label": "Target field-level extraction accuracy"
      }
    ],
    "cardImage": "/images/industries-page/logistics-and-transportation.webp",
    "image": "/images/industry-banners/logistics-and-transportation.webp",
    "gridImage": "/images/industry-banners/logistics-and-transportation.webp",
    "bannerImages": [
      "/images/industry-banners/logistics-and-transportation.webp"
    ]
  },
  {
    "id": "PX-043",
    "slug": "route-optimisation-and-rider-app-for-a-last-mile-courier",
    "draftStatus": "illustrative",
    "title": "Route Optimisation and Rider App for a Last-Mile Courier in Pakistan",
    "shortTitle": "Route Optimisation and Rider App for a Last-Mile Courier",
    "industry": "Logistics & Transportation",
    "tags": [
      "Logistics & Transportation"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Mobile App Development",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Flutter",
      "Python",
      "OR-Tools"
    ],
    "clientType": "E-commerce courier company",
    "region": "Pakistan",
    "blurb": "Automated daily route planning with a rider app handling cash-on-delivery and proof of delivery.",
    "status": "illustrative",
    "overview": "A courier delivering for online sellers in Lahore, Karachi and Islamabad sorted parcels by hand and let riders choose their own order. Failed attempts were high, and cash collected on delivery was reconciled on paper each night.",
    "challenge": "The operations head wanted planned routes each morning, proof of every attempt, and cash accounted for by rider and merchant.",
    "solutionIntro": "Penaxis built planning, execution and settlement:",
    "solutionPoints": [
      "",
      "Route optimiser balancing capacity, time windows and rider areas",
      "Rider app with navigation, OTP or photo proof and attempt reasons",
      "COD ledger with rider deposits and merchant settlements"
    ],
    "solutionNote": "Parcel intake by scan with address geocoding and zone assignment The rider app stores the day's run locally and syncs when coverage returns.",
    "ai": {
      "kind": "built",
      "intro": "Routing and address handling use optimisation and language models together.",
      "points": [
        {
          "title": "Address understanding",
          "text": "Gemini 3.5 Flash standardises addresses written in Roman Urdu or mixed scripts before geocoding."
        },
        {
          "title": "Route optimisation",
          "text": "Google OR-Tools balances capacity, time windows and rider areas for each hub."
        },
        {
          "title": "Learning from attempts",
          "text": "Failed-delivery reasons feed back into time-window choices for the next run."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Flutter · Python · FastAPI · Google OR-Tools · PostgreSQL with PostGIS · AWS"
      },
      {
        "label": "Integrations",
        "items": "Google Maps Platform · SMS gateway · merchant API and Shopify plugin · JazzCash and bank deposit references · Gemini 3.5 Flash"
      }
    ],
    "impactIntro": "Riders start with a planned run and finish with a reconciled cash position.",
    "impactPoints": [
      "",
      "Every delivery attempt evidenced",
      "Cash differences visible the same evening",
      "Merchants given tracking links and settlement statements"
    ],
    "impactNote": "Routes produced in minutes rather than by hand",
    "metrics": [
      {
        "value": "3",
        "label": "Cities"
      },
      {
        "value": "2",
        "label": "Apps (rider, dispatcher)"
      },
      {
        "value": "2",
        "label": "Languages (Urdu, English)"
      },
      {
        "value": "<5 min",
        "label": "Target route-planning run per hub"
      }
    ],
    "cardImage": "/images/industries-page/logistics-and-transportation.webp",
    "image": "/images/industry-banners/logistics-and-transportation.webp",
    "gridImage": "/images/industry-banners/logistics-and-transportation.webp",
    "bannerImages": [
      "/images/industry-banners/logistics-and-transportation.webp"
    ]
  },
  {
    "id": "PX-044",
    "slug": "fleet-performance-and-fuel-analytics-for-a-road-freight-company",
    "draftStatus": "illustrative",
    "title": "Fleet Performance and Fuel Analytics for a Road-Freight Company in Western Australia",
    "shortTitle": "Fleet Performance and Fuel Analytics for a Road-Freight Company",
    "industry": "Logistics & Transportation",
    "tags": [
      "Logistics & Transportation"
    ],
    "services": [
      "digital-transformation"
    ],
    "subServices": [
      "Data & Business Intelligence",
      "Systems & API Integration"
    ],
    "technologies": [
      "Power BI",
      "Microsoft Fabric",
      "Python"
    ],
    "clientType": "Road-freight and haulage company",
    "region": "Australia",
    "blurb": "A data model and Power BI suite combining telematics, fuel cards and job data.",
    "status": "illustrative",
    "overview": "A Perth haulier with prime movers and trailers across regional routes had three data sources and no joined view. Telematics lived in the vendor portal, fuel-card statements arrived as spreadsheets, and job revenue sat in the transport system.",
    "challenge": "The general manager wanted cost per kilometre by vehicle and route, early warning of fuel anomalies, and data to support fatigue and compliance reviews.",
    "solutionIntro": "Penaxis built the data foundation and reports:",
    "solutionPoints": [
      "",
      "Conformed vehicle, driver, trip and job tables",
      "Dashboards for utilisation, fuel, idling and maintenance",
      "Exception rules matching fuel transactions to vehicle position"
    ],
    "solutionNote": "Scheduled ingestion from the telematics API, fuel-card files and the transport system Depot managers receive a weekly emailed summary of their own vehicles. Power Automate sends exception alerts to depot managers in Teams.",
    "ai": {
      "kind": "built",
      "intro": "Machine learning highlights what a manager should look at first.",
      "points": [
        {
          "title": "Fuel anomalies",
          "text": "An isolation-forest model flags fills and consumption outside a vehicle's normal pattern."
        },
        {
          "title": "Plain-language summaries",
          "text": "GPT-5.5 on Azure OpenAI writes each depot's weekly summary from the figures."
        },
        {
          "title": "Ask the data",
          "text": "Managers can put questions to the model in plain English through Copilot in Power BI."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Microsoft Fabric (lakehouse, pipelines) · Power BI · Python · DAX · Power Automate"
      },
      {
        "label": "Integrations",
        "items": "Teletrac Navman API · fuel-card provider exports · transport management system · Microsoft 365 · Azure OpenAI (GPT-5.5) · Copilot in Power BI"
      }
    ],
    "impactIntro": "Cost and behaviour are visible per vehicle, route and depot.",
    "impactPoints": [
      "",
      "Idling tracked against a reduction goal",
      "Under-used assets identified",
      "One data set for operations and compliance reviews"
    ],
    "impactNote": "Fuel anomalies flagged within a day",
    "metrics": [
      {
        "value": "3",
        "label": "Data sources joined"
      },
      {
        "value": "4",
        "label": "Report pages"
      },
      {
        "value": "Daily",
        "label": "Refresh cadence"
      },
      {
        "value": "12",
        "label": "Fleet KPIs defined"
      }
    ],
    "cardImage": "/images/industries-page/logistics-and-transportation.webp",
    "image": "/images/industry-banners/logistics-and-transportation.webp",
    "gridImage": "/images/industry-banners/logistics-and-transportation.webp",
    "bannerImages": [
      "/images/industry-banners/logistics-and-transportation.webp"
    ]
  },
  {
    "id": "PX-048",
    "slug": "b2b-ordering-portal-and-mobile-app-for-a-foodservice-distributor",
    "draftStatus": "illustrative",
    "title": "B2B Ordering Portal and Mobile App for a Foodservice Distributor in Ireland",
    "shortTitle": "B2B Ordering Portal and Mobile App for a Foodservice Distributor",
    "industry": "Wholesale & Distribution",
    "tags": [
      "Wholesale & Distribution"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Web & E-Commerce Development",
      "Mobile App Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "Next.js",
      "React Native",
      "Python"
    ],
    "clientType": "Foodservice distributor",
    "region": "Ireland",
    "blurb": "Trade customers order online at their own contract prices, with live stock and delivery slots from the ERP.",
    "status": "illustrative",
    "overview": "A distributor supplying restaurants, hotels and caterers took orders by phone, voicemail and text until late each night. Telesales rekeyed them into the ERP, and customers could not see prices or what was in stock.",
    "challenge": "The distributor wanted chefs to order themselves before the cut-off, seeing their own prices and delivery days, without changing the ERP.",
    "solutionIntro": "Penaxis built the portal on top of the existing ERP:",
    "solutionPoints": [
      "",
      "Repeat orders, favourites, standing orders and substitutions",
      "Delivery-day and cut-off rules by route",
      "Rep tools for assisted ordering and account review"
    ],
    "solutionNote": "Customer-specific catalogue, prices and promotions Orders are validated against credit limits and stock before they are accepted.",
    "ai": {
      "kind": "built",
      "intro": "AI makes repeat ordering faster for chefs.",
      "points": [
        {
          "title": "Suggested orders",
          "text": "A model built on each customer's history proposes the usual order for the delivery day."
        },
        {
          "title": "Search that understands",
          "text": "Cohere Embed v4 matches kitchen terms and misspellings to the right products."
        },
        {
          "title": "Substitutions",
          "text": "When an item is out of stock, the closest alternatives at the customer's contract price are offered."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · React Native · Python · FastAPI · PostgreSQL · Redis · Azure (North Europe)"
      },
      {
        "label": "Integrations",
        "items": "Microsoft Dynamics 365 Business Central · Stripe · SendGrid · push notifications · Cohere Embed v4"
      }
    ],
    "impactIntro": "Customers place accurate orders themselves and telesales handles exceptions.",
    "impactPoints": [
      "",
      "Contract pricing shown to each account",
      "Fewer keying errors and credit notes",
      "Reps focused on accounts that have not ordered"
    ],
    "impactNote": "Orders taken at any hour up to cut-off",
    "metrics": [
      {
        "value": "2",
        "label": "Customer channels (web, app)"
      },
      {
        "value": "100%",
        "label": "Prices read from ERP contracts"
      },
      {
        "value": "1",
        "label": "ERP integrated"
      },
      {
        "value": "<2 s",
        "label": "Target page response"
      }
    ],
    "cardImage": "/images/industries-page/wholesale-and-distribution.webp",
    "image": "/images/industry-banners/wholesale-and-distribution.webp",
    "gridImage": "/images/industry-banners/wholesale-and-distribution.webp",
    "bannerImages": [
      "/images/industry-banners/wholesale-and-distribution.webp"
    ]
  },
  {
    "id": "PX-050",
    "slug": "ai-order-entry-agent-for-a-building-materials-wholesaler",
    "draftStatus": "illustrative",
    "title": "AI Order-Entry Agent for a Building-Materials Wholesaler in the US",
    "shortTitle": "AI Order-Entry Agent for a Building-Materials Wholesaler",
    "industry": "Wholesale & Distribution",
    "tags": [
      "Wholesale & Distribution"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "AI Agents & Copilots",
      "AI & Workflow Automation",
      "Systems & API Integration"
    ],
    "technologies": [
      "Python",
      "LangGraph",
      "Claude Haiku 5.5"
    ],
    "clientType": "Building-materials wholesaler",
    "region": "United States",
    "blurb": "An agent that reads emailed purchase orders and creates sales orders in the ERP for staff approval.",
    "status": "illustrative",
    "overview": "An Ohio wholesaler received hundreds of purchase orders a day by email as PDFs, spreadsheets and typed lists. Customer-service staff keyed each line into the ERP, and errors in units or lengths led to wrong deliveries.",
    "challenge": "The company wanted orders drafted automatically in the ERP, with staff approving them and handling only the unclear ones.",
    "solutionIntro": "Penaxis built the agent around the order desk's existing mailbox:",
    "solutionPoints": [
      "",
      "Extraction of lines, quantities, units, ship-to and requested dates",
      "Customer and SKU matching with learned aliases and unit conversion",
      "Review queue, ERP posting and automatic acknowledgement emails"
    ],
    "solutionNote": "Mailbox monitoring and classification of orders versus other mail Anything outside confidence thresholds, credit limits or stock rules is routed to a person with the reason shown. Mailbox monitoring and exception alerts run as n8n workflows around the agent.",
    "ai": {
      "kind": "built",
      "intro": "A small, fast model does the reading; deterministic checks decide what may be posted.",
      "points": [
        {
          "title": "Extraction",
          "text": "Claude Haiku 5.5 reads email bodies and attachments and returns structured order lines."
        },
        {
          "title": "Matching",
          "text": "Embedding search over the product catalogue and each customer's past orders resolves vague descriptions to SKUs."
        },
        {
          "title": "Guardrails",
          "text": "The agent can only call ERP tools that validate price, stock and credit, so it cannot post an order the ERP would reject."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · LangGraph · PostgreSQL with pgvector · n8n · React · AWS"
      },
      {
        "label": "Integrations",
        "items": "Epicor Prophet 21 API · Microsoft Graph (Outlook) · Claude Haiku 5.5 on Amazon Bedrock · Slack alerts"
      }
    ],
    "impactIntro": "Staff review drafted orders rather than typing them.",
    "impactPoints": [
      "",
      "Unit and SKU errors caught before picking",
      "Customers acknowledged automatically",
      "Order-desk capacity freed for calls and quotes"
    ],
    "impactNote": "Orders entered within minutes of arrival",
    "metrics": [
      {
        "value": "4",
        "label": "Inbound formats handled"
      },
      {
        "value": "100%",
        "label": "Orders approved by staff before posting (phase 1)"
      },
      {
        "value": "1",
        "label": "ERP integrated"
      },
      {
        "value": "90%",
        "label": "Target line-match rate without edits"
      }
    ],
    "cardImage": "/images/industries-page/wholesale-and-distribution.webp",
    "image": "/images/industry-banners/wholesale-and-distribution.webp",
    "gridImage": "/images/industry-banners/wholesale-and-distribution.webp",
    "bannerImages": [
      "/images/industry-banners/wholesale-and-distribution.webp"
    ]
  },
  {
    "id": "PX-051",
    "slug": "ai-support-copilot-saas-mvp-for-a-start-up",
    "draftStatus": "illustrative",
    "title": "AI Support Copilot SaaS MVP for a Start-Up in the United States",
    "shortTitle": "AI Support Copilot SaaS MVP for a Start-Up",
    "industry": "Technology, SaaS & Startups",
    "tags": [
      "Software, IT & SaaS"
    ],
    "services": [
      "ai-mvp"
    ],
    "subServices": [
      "SaaS & MVP Development",
      "LLM & RAG Solutions",
      "AI Agents & Copilots"
    ],
    "technologies": [
      "Next.js",
      "Python",
      "LangGraph"
    ],
    "clientType": "Seed-stage B2B software start-up",
    "region": "United States",
    "blurb": "A multi-tenant product that drafts grounded replies inside the helpdesk and learns from agent edits.",
    "status": "illustrative",
    "overview": "Two founders with support-operations backgrounds wanted to launch a copilot for mid-sized software companies. They had design partners waiting and three months of runway allocated to a first version.",
    "challenge": "The MVP had to plug into existing helpdesks, keep each customer's data separate, and avoid confident wrong answers on billing or security topics.",
    "solutionIntro": "Penaxis delivered the product from discovery to pilot launch:",
    "solutionPoints": [
      "",
      "Connectors that ingest help-centre articles, product docs and resolved tickets",
      "Helpdesk apps that draft replies with citations and confidence",
      "Feedback loop, evaluation suite and admin analytics"
    ],
    "solutionNote": "Multi-tenant platform with workspace isolation, roles and billing Sensitive topics are configurable per customer and always go to a human.",
    "ai": {
      "kind": "built",
      "intro": "Retrieval quality and guardrails matter more here than the size of the model.",
      "points": [
        {
          "title": "Retrieval",
          "text": "Hybrid search with Cohere Embed v4 vectors in pgvector and a reranker selects passages from each tenant's own content only."
        },
        {
          "title": "Drafting",
          "text": "GPT-5.5 writes in the customer's tone guide; a self-hosted gpt-oss-20b model handles classification and routing to control cost."
        },
        {
          "title": "Evaluation",
          "text": "Each tenant has a test set built from real tickets, rerun on every prompt or model change before release. Tenants with data-residency needs can switch drafting to open models such as Llama 4, Qwen3.8, Kimi K3 or GLM-5.2, and each must pass the same test set first."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · TypeScript · Python · FastAPI · LangChain · LangGraph · PostgreSQL with pgvector · Redis · AWS"
      },
      {
        "label": "Integrations",
        "items": "Zendesk and Intercom apps · Stripe Billing · Cohere Embed and Rerank · GPT-5.5 · Auth0 · gpt-oss-20b · model router (OpenRouter)"
      }
    ],
    "impactIntro": "The founders went to their design partners with a working, measurable product.",
    "impactPoints": [
      "",
      "Replies grounded in each customer's own content",
      "Clear data separation between tenants",
      "A release process backed by evaluations"
    ],
    "impactNote": "First customers onboarded from a self-serve flow",
    "metrics": [
      {
        "value": "12 weeks",
        "label": "MVP build window"
      },
      {
        "value": "2",
        "label": "Helpdesk integrations"
      },
      {
        "value": "3",
        "label": "Knowledge source types"
      },
      {
        "value": "<4 s",
        "label": "Target draft latency"
      }
    ],
    "cardImage": "/images/industries-page/technology-saas-and-startups.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-052",
    "slug": "multi-tenant-modernisation-and-billing-migration-for-a-saas-company",
    "draftStatus": "illustrative",
    "title": "Multi-Tenant Modernisation and Billing Migration for a SaaS Company in France",
    "shortTitle": "Multi-Tenant Modernisation and Billing Migration for a SaaS Company",
    "industry": "Technology, SaaS & Startups",
    "tags": [
      "Software, IT & SaaS"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Systems & API Integration",
      "Business Process Consulting"
    ],
    "technologies": [
      "NestJS",
      "PostgreSQL",
      "Stripe Billing"
    ],
    "clientType": "Established vertical SaaS company",
    "region": "France",
    "blurb": "A single-tenant product moved to shared architecture and subscription billing without a rewrite.",
    "status": "illustrative",
    "overview": "A Lyon company selling scheduling software to training organisations deployed a separate instance for each customer. Onboarding took days, upgrades were rolled out one customer at a time, and invoices were raised by hand.",
    "challenge": "The CTO wanted shared infrastructure, self-service plans and usage-based add-ons, delivered without freezing the roadmap or disturbing existing customers.",
    "solutionIntro": "Penaxis worked alongside the in-house team:",
    "solutionPoints": [
      "Tenant model, row-level security and tenant-aware services introduced step by step",
      "Automated provisioning and onboarding",
      "Subscription, seat and usage billing with customer portal",
      "Migration tooling to move customers in cohorts with rollback"
    ],
    "solutionNote": "Each cohort ran on the new platform behind a flag before the old instance was retired.",
    "ai": null,
    "techStack": [
      {
        "label": "Core Stack",
        "items": "NestJS · TypeScript · PostgreSQL (row-level security) · React · Kubernetes · OVHcloud"
      },
      {
        "label": "Integrations",
        "items": "Stripe Billing · SEPA Direct Debit · Sentry · Datadog · feature-flag service"
      }
    ],
    "impactIntro": "New customers are provisioned in minutes and every customer runs the same release.",
    "impactPoints": [
      "One deployment instead of one per customer",
      "Self-service plans and invoices",
      "Releases shipped to all tenants together",
      "Infrastructure cost that grows with usage, not customer count"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "4",
        "label": "Migration phases"
      },
      {
        "value": "0",
        "label": "Target planned downtime windows"
      },
      {
        "value": "3",
        "label": "Subscription plans"
      },
      {
        "value": "1",
        "label": "Shared codebase after migration"
      }
    ],
    "cardImage": "/images/industries-page/technology-saas-and-startups.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-054",
    "slug": "seo-aeo-and-geo-programme-for-a-b2b-software-company",
    "draftStatus": "illustrative",
    "title": "SEO, AEO and GEO Programme for a B2B Software Company in Berlin",
    "shortTitle": "SEO, AEO and GEO Programme for a B2B Software Company",
    "industry": "Technology, SaaS & Startups",
    "tags": [
      "Software, IT & SaaS"
    ],
    "services": [
      "sales-growth"
    ],
    "subServices": [
      "SEO, AEO & GEO"
    ],
    "technologies": [
      "Semrush",
      "Webflow",
      "Looker Studio"
    ],
    "clientType": "B2B software company",
    "region": "Germany",
    "blurb": "A search programme that tracks and improves how the product is found in Google and cited by AI answer engines.",
    "status": "illustrative",
    "overview": "A Berlin company selling compliance software ranked for its brand name and little else. Prospects increasingly arrived having asked an AI assistant for a shortlist, and the product was missing from those answers.",
    "challenge": "Marketing wanted a programme covering classic search and AI answers, in German and English, with reporting that showed movement honestly.",
    "solutionIntro": "Penaxis runs the programme in three strands:",
    "solutionPoints": [
      "",
      "Answer-ready content: comparisons, definitions and how-to pages with evidence and clear structure",
      "Entity and authority work: review sites, directories, partner pages and digital PR",
      "Tracking of rankings, AI citations and referred sign-ups"
    ],
    "solutionNote": "Technical clean-up: indexing, structured data, page speed and internal links Each quarter the prompt set is reviewed with sales to match the questions buyers actually ask. The content pipeline runs on a Monday.com board, and Make refreshes the reporting data each week.",
    "ai": {
      "kind": "built",
      "intro": "AI is used to measure visibility in AI answers and to prepare research, never to publish unreviewed content.",
      "points": [
        {
          "title": "Visibility tracking",
          "text": "A fixed set of buyer questions is run each week through GPT-5.5, Claude, Gemini, Grok 4.7 and Perplexity Sonar to record where the brand is mentioned and cited."
        },
        {
          "title": "Research crew",
          "text": "A CrewAI crew running DeepSeek V4 gathers the questions buyers ask and drafts content briefs for the editors."
        },
        {
          "title": "Human editing",
          "text": "Every page is written and fact-checked by the content team; the agents only prepare research."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Webflow · Schema.org markup · Semrush · Google Search Console · Looker Studio · Monday.com · Make · CrewAI"
      },
      {
        "label": "Integrations",
        "items": "AI visibility tracker · GA4 · HubSpot · G2 and Capterra profiles · DeepSeek V4"
      }
    ],
    "impactIntro": "The company can see where it appears in search and AI answers, and why.",
    "impactPoints": [
      "",
      "Pages structured to be quoted accurately",
      "Third-party profiles aligned with site messaging",
      "Organic and AI-referred leads reported together"
    ],
    "impactNote": "Visibility measured on buyer questions, not vanity terms",
    "metrics": [
      {
        "value": "60",
        "label": "Buyer prompts tracked"
      },
      {
        "value": "4",
        "label": "Answer engines monitored"
      },
      {
        "value": "2",
        "label": "Languages (German, English)"
      },
      {
        "value": "Monthly",
        "label": "Reporting cycle"
      }
    ],
    "cardImage": "/images/industries-page/technology-saas-and-startups.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-055",
    "slug": "client-security-reporting-portal-for-a-managed-security-provider",
    "draftStatus": "illustrative",
    "title": "Client Security Reporting Portal for a Managed Security Provider in the UK",
    "shortTitle": "Client Security Reporting Portal for a Managed Security Provider",
    "industry": "Cybersecurity & Information Security",
    "tags": [
      "Cybersecurity & Information Security"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Systems & API Integration",
      "Data & Business Intelligence"
    ],
    "technologies": [
      "React",
      ".NET",
      "Azure"
    ],
    "clientType": "Managed security service provider",
    "region": "United Kingdom",
    "blurb": "A white-label portal giving each client live incidents, posture metrics and monthly reports from the provider's tooling.",
    "status": "illustrative",
    "overview": "A UK provider monitored dozens of clients through a SIEM and endpoint tools. Clients received a PDF once a month, compiled by analysts from several consoles, and rang the operations centre for anything in between.",
    "challenge": "The provider wanted clients to see their own position at any time, approve actions quickly, and stop analysts spending days on reports.",
    "solutionIntro": "Penaxis built the portal on the provider's existing stack:",
    "solutionPoints": [
      "",
      "Per-client dashboards, incident collaboration and approvals",
      "Scheduled executive and technical reports",
      "Provider console with SLA tracking and onboarding templates"
    ],
    "solutionNote": "Connectors for SIEM incidents, endpoint detections and vulnerability scans Access uses single sign-on with multi-factor authentication, and every view is scoped by tenant at the data layer.",
    "ai": {
      "kind": "built",
      "intro": "AI turns security data into a monthly narrative a client can read.",
      "points": [
        {
          "title": "Report narrative",
          "text": "GPT-5.5 on Azure OpenAI drafts the executive summary from that month's incidents and vulnerabilities."
        },
        {
          "title": "Analyst review",
          "text": "Every narrative is edited and approved by an analyst before release."
        },
        {
          "title": "Tenant isolation",
          "text": "Each client's data is processed separately and is not used to train models."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "React · TypeScript · .NET 8 · Azure SQL (per-tenant schemas) · Azure Functions · Azure (UK South)"
      },
      {
        "label": "Integrations",
        "items": "Microsoft Sentinel API · CrowdStrike Falcon API · Tenable · Microsoft Entra ID · Power BI Embedded · Azure OpenAI (GPT-5.5)"
      }
    ],
    "impactIntro": "Clients can answer their own questions and analysts spend their time on incidents.",
    "impactPoints": [
      "",
      "Faster approvals for containment actions",
      "Reports generated on schedule",
      "A branded service the provider can differentiate on"
    ],
    "impactNote": "Live visibility instead of monthly PDFs",
    "metrics": [
      {
        "value": "3",
        "label": "Security tools integrated"
      },
      {
        "value": "1",
        "label": "Tenant-isolated data store per client"
      },
      {
        "value": "2",
        "label": "Compliance frameworks mapped"
      },
      {
        "value": "99.9%",
        "label": "Target availability"
      }
    ],
    "cardImage": "/images/industries-page/cybersecurity-and-information-security.webp",
    "image": "/images/industry-banners/cybersecurity-and-information-security.webp",
    "gridImage": "/images/industry-banners/cybersecurity-and-information-security.webp",
    "bannerImages": [
      "/images/industry-banners/cybersecurity-and-information-security.webp"
    ]
  },
  {
    "id": "PX-056",
    "slug": "phishing-simulation-and-security-awareness-saas-mvp-for-a-start-up",
    "draftStatus": "illustrative",
    "title": "Phishing Simulation and Security Awareness SaaS MVP for a Start-Up in Australia",
    "shortTitle": "Phishing Simulation and Security Awareness SaaS MVP for a Start-Up",
    "industry": "Cybersecurity & Information Security",
    "tags": [
      "Cybersecurity & Information Security"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "SaaS & MVP Development",
      "Custom Software Development"
    ],
    "technologies": [
      "Django",
      "React",
      "PostgreSQL"
    ],
    "clientType": "Security training start-up",
    "region": "Australia",
    "blurb": "A platform that runs simulated phishing campaigns and assigns short training based on how people respond.",
    "status": "illustrative",
    "overview": "A Sydney start-up founded by security consultants wanted an awareness product for small and mid-sized Australian businesses. Existing tools were priced and built for enterprises.",
    "challenge": "The MVP needed safe email delivery, simple set-up with Microsoft 365 and Google Workspace, and reporting an owner or office manager could read.",
    "solutionIntro": "Penaxis built the first release:",
    "solutionPoints": [
      "",
      "Campaign engine with templates, scheduling and randomised sends",
      "Tracking of opens, clicks, submissions and reports with risk scoring",
      "Micro-lessons assigned automatically and a reporting add-in button"
    ],
    "solutionNote": "Organisation onboarding with directory sync and safe-sender set-up guide Simulated pages never store entered passwords; only the fact of submission is recorded.",
    "ai": {
      "kind": "built",
      "intro": "AI keeps simulations realistic and training relevant.",
      "points": [
        {
          "title": "Template generation",
          "text": "Claude Sonnet 5.5 drafts simulation emails in the style of current scams for an administrator to approve."
        },
        {
          "title": "Difficulty rating",
          "text": "Each template is scored for how hard it is to spot, so campaigns can step up gradually."
        },
        {
          "title": "Safeguards",
          "text": "Simulations can be sent only to the customer's own verified domains."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · Django · Celery · PostgreSQL · React · AWS (Sydney)"
      },
      {
        "label": "Integrations",
        "items": "Microsoft Graph · Google Workspace Admin SDK · Amazon SES · Stripe · Claude Sonnet 5.5 on Amazon Bedrock"
      }
    ],
    "impactIntro": "The founders launched with paying pilot customers and a product sized for their market.",
    "impactPoints": [
      "",
      "Training tied to observed behaviour",
      "Risk shown as a trend, not a one-off score",
      "A platform ready for further channels such as SMS"
    ],
    "impactNote": "Set-up achievable by a non-specialist",
    "metrics": [
      {
        "value": "2",
        "label": "Directory integrations"
      },
      {
        "value": "30",
        "label": "Launch templates"
      },
      {
        "value": "4",
        "label": "Tracked actions per email"
      },
      {
        "value": "10 weeks",
        "label": "MVP build window"
      }
    ],
    "cardImage": "/images/industries-page/cybersecurity-and-information-security.webp",
    "image": "/images/industry-banners/cybersecurity-and-information-security.webp",
    "gridImage": "/images/industry-banners/cybersecurity-and-information-security.webp",
    "bannerImages": [
      "/images/industry-banners/cybersecurity-and-information-security.webp"
    ]
  },
  {
    "id": "PX-057",
    "slug": "security-questionnaire-response-agent-for-a-software-vendor",
    "draftStatus": "illustrative",
    "title": "Security Questionnaire Response Agent for a Software Vendor in the United States",
    "shortTitle": "Security Questionnaire Response Agent for a Software Vendor",
    "industry": "Cybersecurity & Information Security",
    "tags": [
      "Cybersecurity & Information Security"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "LLM & RAG Solutions",
      "AI Agents & Copilots",
      "AI & Workflow Automation"
    ],
    "technologies": [
      "Python",
      "CrewAI",
      "Gemini 3.1 Pro"
    ],
    "clientType": "Cloud software vendor",
    "region": "United States",
    "blurb": "An agent that drafts answers to customer security questionnaires from an approved knowledge base for expert review.",
    "status": "illustrative",
    "overview": "A US software vendor's security team received several customer questionnaires a week, each with hundreds of questions in a different format. Two engineers lost days to them, and sales cycles stalled waiting for answers.",
    "challenge": "The company wanted first drafts in hours, consistent wording, and nothing sent without a named reviewer.",
    "solutionIntro": "Penaxis built the agent and the governance around it:",
    "solutionPoints": [
      "",
      "Retrieval over policies, audit reports and previously approved answers",
      "Drafting with citations, confidence and \"needs expert\" flags",
      "Review workflow, export in the original format and library updates"
    ],
    "solutionNote": "Parsers that find questions in spreadsheets, documents and portal exports Answers approved in one questionnaire become reusable entries with an owner and expiry date.",
    "ai": {
      "kind": "built",
      "intro": "The agent is built to be careful rather than fluent.",
      "points": [
        {
          "title": "Question understanding",
          "text": "Gemini 3.1 Pro handles long, irregular files and normalises each question to a control topic."
        },
        {
          "title": "Evidence-first drafting",
          "text": "A CrewAI crew of researcher, writer and reviewer agents running Claude Sonnet 5.5 composes answers only from retrieved, approved material and marked unanswered when evidence is missing."
        },
        {
          "title": "Consistency checks",
          "text": "A second pass by a self-hosted IBM Granite 4.1 model compares new drafts with the library to catch contradictions before review."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · FastAPI · CrewAI · LangChain · PostgreSQL with pgvector · React · Google Cloud"
      },
      {
        "label": "Integrations",
        "items": "Google Drive and Confluence connectors · Slack · Salesforce opportunity link · Gemini 3.1 Pro on Vertex AI · Claude Sonnet 5.5 · IBM Granite 4.1 (self-hosted)"
      }
    ],
    "impactIntro": "Security engineers review and approve instead of writing from scratch.",
    "impactPoints": [
      "",
      "One approved wording per control",
      "Evidence attached to every answer",
      "Sales given a predictable turnaround"
    ],
    "impactNote": "Drafts ready the same day",
    "metrics": [
      {
        "value": "3",
        "label": "Input formats parsed"
      },
      {
        "value": "100%",
        "label": "Answers reviewed before release"
      },
      {
        "value": "1",
        "label": "Curated answer library"
      },
      {
        "value": "<1 day",
        "label": "Target first-draft turnaround"
      }
    ],
    "cardImage": "/images/industries-page/cybersecurity-and-information-security.webp",
    "image": "/images/industry-banners/cybersecurity-and-information-security.webp",
    "gridImage": "/images/industry-banners/cybersecurity-and-information-security.webp",
    "bannerImages": [
      "/images/industry-banners/cybersecurity-and-information-security.webp"
    ]
  },
  {
    "id": "PX-059",
    "slug": "learning-and-assessment-platform-for-a-vocational-training-provider",
    "draftStatus": "illustrative",
    "title": "Learning and Assessment Platform for a Vocational Training Provider in Australia",
    "shortTitle": "Learning and Assessment Platform for a Vocational Training Provider",
    "industry": "Education & EdTech",
    "tags": [
      "Education & EdTech"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Custom Software Development",
      "Web & E-Commerce Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "Moodle",
      "PHP",
      "React Native"
    ],
    "clientType": "Registered training organisation",
    "region": "Australia",
    "blurb": "A learning platform with competency-based assessment and evidence capture, linked to the student management system.",
    "status": "illustrative",
    "overview": "A Queensland provider delivering trade and community-services qualifications ran courses on a generic learning system. Practical evidence arrived by email, assessment mapping lived in spreadsheets, and preparing for audit took weeks.",
    "challenge": "The provider wanted assessments mapped to units of competency, evidence captured where students work, and results flowing to the student management system used for AVETMISS reporting.",
    "solutionIntro": "Penaxis extended an open-source learning platform:",
    "solutionPoints": [
      "",
      "Mobile evidence capture with supervisor verification",
      "Assessor workflow with moderation, resubmission and version control",
      "Two-way sync of enrolments and outcomes with the student management system"
    ],
    "solutionNote": "Course templates aligned to training-package units and criteria An audit view assembles the evidence trail for any learner and unit in one place.",
    "ai": {
      "kind": "built",
      "intro": "A course assistant answers learner questions from the provider's own training materials.",
      "points": [
        {
          "title": "Course assistant",
          "text": "Built in Dify and embedded in Moodle, it answers from unit guides and assessment instructions and links to the source page."
        },
        {
          "title": "Private model",
          "text": "Llama 4 runs in the provider's Australian cloud account, so learner questions are not sent to an outside AI service."
        },
        {
          "title": "Assessment boundary",
          "text": "The assistant explains requirements but does not write or mark assessment answers."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Moodle 4 · PHP · custom plugins · React Native · MariaDB · Dify · AWS (Sydney)"
      },
      {
        "label": "Integrations",
        "items": "Student management system API · USI verification via SMS · Zoom · Turnitin · Llama 4 (self-hosted)"
      }
    ],
    "impactIntro": "Evidence, mapping and outcomes sit together and are ready for audit.",
    "impactPoints": [
      "",
      "Assessor decisions traceable to criteria",
      "No double entry between learning and student systems",
      "Audit preparation reduced to a report"
    ],
    "impactNote": "Practical evidence captured on site",
    "metrics": [
      {
        "value": "3",
        "label": "User roles (learner, assessor, compliance)"
      },
      {
        "value": "1",
        "label": "Student management system integrated"
      },
      {
        "value": "100%",
        "label": "Assessments mapped to unit criteria"
      },
      {
        "value": "Offline",
        "label": "Evidence capture mode supported"
      }
    ],
    "cardImage": "/images/industries-page/education-and-edtech.webp",
    "image": "/images/industry-banners/education-and-edtech.webp",
    "gridImage": "/images/industry-banners/education-and-edtech.webp",
    "bannerImages": [
      "/images/industry-banners/education-and-edtech.webp"
    ]
  },
  {
    "id": "PX-060",
    "slug": "school-management-system-and-parent-app-for-a-school-network",
    "draftStatus": "illustrative",
    "title": "School Management System and Parent App for a School Network in Pakistan",
    "shortTitle": "School Management System and Parent App for a School Network",
    "industry": "Education & EdTech",
    "tags": [
      "Education & EdTech"
    ],
    "services": [
      "ai-mvp",
      "web-crm-software"
    ],
    "subServices": [
      "CRM & ERP Solutions",
      "Mobile App Development",
      "Custom Software Development",
      "AI Chatbots & Voice Agents"
    ],
    "technologies": [
      "Python",
      "Flutter",
      "PostgreSQL"
    ],
    "clientType": "Private school network",
    "region": "Pakistan",
    "blurb": "Admissions, attendance, fees and results on one platform with a parent app in English and Urdu.",
    "status": "illustrative",
    "overview": "A network of private schools across Lahore and Faisalabad ran each campus on its own registers and spreadsheets. Fee challans were printed and tracked by hand, and parents learned about attendance and results through messaging groups.",
    "challenge": "Head office wanted consistent records across campuses, timely fee collection, and one official channel to parents.",
    "solutionIntro": "Penaxis built a multi-campus platform:",
    "solutionPoints": [
      "",
      "Attendance, timetable, homework and examinations with report cards",
      "Fee structures, challans, online payment and defaulter lists",
      "Parent and teacher apps with notices and messaging"
    ],
    "solutionNote": "Admissions, student records and class allocation Head office sees enrolment, attendance and collections by campus on one dashboard.",
    "ai": {
      "kind": "built",
      "intro": "A parent assistant answers routine questions in Urdu and English.",
      "points": [
        {
          "title": "Parent questions",
          "text": "Gemini 3.5 Flash answers fee, timetable and attendance questions from the parent's own records."
        },
        {
          "title": "Comment drafts",
          "text": "Teachers get draft report-card comments from marks and attendance, which they edit."
        },
        {
          "title": "Limits",
          "text": "Fee disputes and disciplinary matters go to the school office."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Python · Django · PostgreSQL · Flutter · Redis · AWS"
      },
      {
        "label": "Integrations",
        "items": "JazzCash and Easypaisa · bank challan reconciliation · SMS gateway · Firebase Cloud Messaging · Gemini 3.5 Flash"
      }
    ],
    "impactIntro": "Schools and parents now share one record of attendance, fees and results.",
    "impactPoints": [
      "",
      "Attendance recorded and notified daily",
      "Report cards produced from entered marks",
      "Campus performance comparable at head office"
    ],
    "impactNote": "Fee status visible to parents and accounts",
    "metrics": [
      {
        "value": "9",
        "label": "Modules"
      },
      {
        "value": "4",
        "label": "User roles"
      },
      {
        "value": "2",
        "label": "Languages (English, Urdu)"
      },
      {
        "value": "1",
        "label": "App for all campuses"
      }
    ],
    "cardImage": "/images/industries-page/education-and-edtech.webp",
    "image": "/images/industry-banners/education-and-edtech.webp",
    "gridImage": "/images/industry-banners/education-and-edtech.webp",
    "bannerImages": [
      "/images/industry-banners/education-and-edtech.webp"
    ]
  },
  {
    "id": "PX-061",
    "slug": "ticket-triage-and-service-desk-automation-for-a-managed-services-provider",
    "draftStatus": "illustrative",
    "title": "Ticket Triage and Service-Desk Automation for a Managed Services Provider in Colorado",
    "shortTitle": "Ticket Triage and Service-Desk Automation for a Managed Services Provider",
    "industry": "IT & Managed Services",
    "tags": [
      "Software, IT & SaaS"
    ],
    "services": [
      "ai-mvp",
      "digital-transformation"
    ],
    "subServices": [
      "AI & Workflow Automation",
      "AI Agents & Copilots",
      "Systems & API Integration"
    ],
    "technologies": [
      "n8n",
      "HaloPSA",
      "Nemotron 3"
    ],
    "clientType": "Managed IT services provider",
    "region": "United States",
    "blurb": "AI-assisted classification and routing inside the PSA, with n8n workflows for repetitive Microsoft 365 tasks.",
    "status": "illustrative",
    "overview": "A Denver provider supporting several dozen small businesses had a dispatcher reading every ticket. Alerts from monitoring tools flooded the queue, misrouted tickets bounced between technicians, and onboarding a new user took an hour of clicks.",
    "challenge": "The owner wanted tickets categorised and assigned in seconds, noise suppressed, and standard requests completed automatically, without replacing the PSA.",
    "solutionIntro": "Penaxis built the automation layer in stages:",
    "solutionPoints": [
      "",
      "Alert de-duplication and correlation from monitoring tools",
      "Self-running workflows for onboarding, offboarding, licence changes and password resets",
      "Dashboards and a review queue for low-confidence decisions"
    ],
    "solutionNote": "Triage that reads the ticket, client contract and asset data to set category, priority and owner The system ran in recommend mode for a month before any action was applied automatically.",
    "ai": {
      "kind": "built",
      "intro": "A language model classifies; workflows act; technicians keep control.",
      "points": [
        {
          "title": "Classification",
          "text": "NVIDIA Nemotron 3, served through NIM in the provider's own Azure tenancy, assigns type, urgency and skill group using past tickets as examples."
        },
        {
          "title": "Similar-ticket recall",
          "text": "Embedding search surfaces how comparable issues were resolved for the same client."
        },
        {
          "title": "Confidence gating",
          "text": "Only high-confidence decisions are applied; the rest are suggestions the dispatcher accepts or corrects."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "n8n (self-hosted) · Python · LangChain · PostgreSQL with pgvector · NVIDIA NIM · Azure"
      },
      {
        "label": "Integrations",
        "items": "HaloPSA API · NinjaOne RMM · Microsoft Graph · NVIDIA Nemotron 3 · Microsoft Teams"
      }
    ],
    "impactIntro": "Tickets reach the right technician quickly and routine requests complete themselves.",
    "impactPoints": [
      "",
      "Fewer misrouted and duplicate tickets",
      "Standard user changes done consistently",
      "Service data available for contract reviews"
    ],
    "impactNote": "Dispatcher time released for scheduling and client contact",
    "metrics": [
      {
        "value": "2",
        "label": "Core systems (PSA, RMM)"
      },
      {
        "value": "12",
        "label": "Automated workflows"
      },
      {
        "value": "2",
        "label": "Operating modes (recommend, auto-apply)"
      },
      {
        "value": "<1 min",
        "label": "Target time to assign"
      }
    ],
    "cardImage": "/images/industries-page/it-and-managed-services.webp",
    "image": "/images/industry-banners/software-it-and-saas.webp",
    "gridImage": "/images/industry-banners/software-it-and-saas.webp",
    "bannerImages": [
      "/images/industry-banners/software-it-and-saas.webp"
    ]
  },
  {
    "id": "PX-065",
    "slug": "client-portal-and-document-chasing-automation-for-an-accounting-practice",
    "draftStatus": "illustrative",
    "title": "Client Portal and Document-Chasing Automation for an Accounting Practice in Ireland",
    "shortTitle": "Client Portal and Document-Chasing Automation for an Accounting Practice",
    "industry": "Professional & Business Services",
    "tags": [
      "Consulting, Staffing & Immigration"
    ],
    "services": [
      "digital-transformation"
    ],
    "subServices": [
      "AI & Workflow Automation",
      "Systems & API Integration",
      "Business Process Consulting"
    ],
    "technologies": [
      "Make",
      "Xero Practice Manager",
      "Next.js"
    ],
    "clientType": "Accounting and advisory practice",
    "region": "Ireland",
    "blurb": "Structured document requests, automated reminders and filing into the practice's systems.",
    "status": "illustrative",
    "overview": "A Cork practice with several hundred small-business clients spent the weeks before every deadline chasing bank statements, payroll summaries and receipts. Requests went out as free-text emails, and replies landed in individual inboxes.",
    "challenge": "The partners wanted clients to know exactly what was outstanding, reminders to send themselves, and documents filed against the right job.",
    "solutionIntro": "Penaxis mapped each service line and automated the collection:",
    "solutionPoints": [
      "",
      "Lightweight client portal with checklists and secure upload, no password required",
      "Reminder cadence that names the missing items and pauses when complete",
      "Automatic filing, job status updates and partner alerts for stalled clients"
    ],
    "solutionNote": "Request templates for year-end, VAT, payroll and onboarding Onboarding requests also collect identity documents for anti-money-laundering checks.",
    "ai": {
      "kind": "built",
      "intro": "A self-hosted open model reads uploaded documents so staff do not have to open each one.",
      "points": [
        {
          "title": "Document recognition",
          "text": "Llama 4 identifies what each uploaded file is - bank statement, payslip or invoice - and matches it to the open request."
        },
        {
          "title": "Completeness check",
          "text": "Missing pages or the wrong tax year are flagged to the client straight away."
        },
        {
          "title": "Private by design",
          "text": "The model runs in the firm's EU environment, and staff confirm anything it is unsure about."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Next.js · Supabase (EU region) · Make · Xero Practice Manager · SharePoint · Llama 4"
      },
      {
        "label": "Integrations",
        "items": "Xero Practice Manager API · Microsoft 365 · SMS gateway · e-signature · Llama 4 (self-hosted)"
      }
    ],
    "impactIntro": "Staff see who is holding up which job and clients see exactly what to send.",
    "impactPoints": [
      "",
      "Reminders run without staff involvement",
      "Documents filed to the correct client and period",
      "Deadline weeks spent on accounts, not chasing"
    ],
    "impactNote": "Requests sent the moment a job opens",
    "metrics": [
      {
        "value": "6",
        "label": "Request templates by service"
      },
      {
        "value": "3",
        "label": "Systems connected"
      },
      {
        "value": "4",
        "label": "Reminder steps per request"
      },
      {
        "value": "0",
        "label": "Manual filing steps (design target)"
      }
    ],
    "cardImage": "/images/industries-page/professional-and-business-services.webp",
    "image": "/images/industry-banners/consulting-staffing-and-immigration.webp",
    "gridImage": "/images/industry-banners/consulting-staffing-and-immigration.webp",
    "bannerImages": [
      "/images/industry-banners/consulting-staffing-and-immigration.webp"
    ]
  },
  {
    "id": "PX-069",
    "slug": "shift-booking-app-and-compliance-tracker-for-a-healthcare-staffing-agency",
    "draftStatus": "illustrative",
    "title": "Shift-Booking App and Compliance Tracker for a Healthcare Staffing Agency in Canada",
    "shortTitle": "Shift-Booking App and Compliance Tracker for a Healthcare Staffing Agency",
    "industry": "Recruitment & Human Resources",
    "tags": [
      "Consulting, Staffing & Immigration"
    ],
    "services": [
      "digital-transformation",
      "web-crm-software"
    ],
    "subServices": [
      "Mobile App Development",
      "Custom Software Development",
      "Systems & API Integration"
    ],
    "technologies": [
      "Flutter",
      "Python",
      "PostgreSQL"
    ],
    "clientType": "Healthcare staffing agency",
    "region": "Canada",
    "blurb": "A clinician app for claiming shifts and a back office that tracks credentials, timesheets and billing.",
    "status": "illustrative",
    "overview": "An Ontario agency supplying nurses and personal support workers to care homes filled shifts by phone and group text. Coordinators could not see who was compliant at a glance, and paper timesheets delayed payroll and invoices.",
    "challenge": "The agency wanted clinicians to claim shifts themselves, only when their credentials were valid, and timesheets to flow straight to pay and billing.",
    "solutionIntro": "Penaxis built the marketplace and back office:",
    "solutionPoints": [
      "",
      "Clinician app with claim, reminders, geofenced clock-in and timesheet sign-off",
      "Credential vault with expiry alerts and verification workflow",
      "Pay and bill calculation with exports to payroll and invoicing"
    ],
    "solutionNote": "Shift posting by facilities and coordinators with rates and requirements Coverage and bookings are shown separately so coordinators see exactly what still needs filling.",
    "ai": {
      "kind": "built",
      "intro": "AI speeds up credential checks and shift filling.",
      "points": [
        {
          "title": "Credential reading",
          "text": "GPT-5.5 extracts licence numbers and expiry dates from uploaded documents for a coordinator to verify."
        },
        {
          "title": "Shift suggestions",
          "text": "Open shifts are offered first to qualified clinicians most likely to accept, based on past patterns."
        },
        {
          "title": "Human sign-off",
          "text": "Compliance status is changed only by a coordinator."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "Flutter · Python · FastAPI · PostgreSQL · Redis · AWS (Canada Central)"
      },
      {
        "label": "Integrations",
        "items": "QuickBooks Online · payroll provider export · Twilio SMS · Firebase Cloud Messaging · Google Maps Platform · GPT-5.5"
      }
    ],
    "impactIntro": "Shifts are filled from the app and paid from approved digital timesheets.",
    "impactPoints": [
      "",
      "Compliance enforced before a shift is claimed",
      "Payroll and invoices produced from the same record",
      "Coordinators focused on gaps rather than phone calls"
    ],
    "impactNote": "Open shifts visible to every eligible clinician at once",
    "metrics": [
      {
        "value": "2",
        "label": "Apps (clinician, facility web)"
      },
      {
        "value": "6",
        "label": "Credential types tracked"
      },
      {
        "value": "2",
        "label": "Languages (English, French)"
      },
      {
        "value": "0",
        "label": "Shifts claimable with expired credentials"
      }
    ],
    "cardImage": "/images/industries-page/recruitment-and-human-resources.webp",
    "image": "/images/industry-banners/consulting-staffing-and-immigration.webp",
    "gridImage": "/images/industry-banners/consulting-staffing-and-immigration.webp",
    "bannerImages": [
      "/images/industry-banners/consulting-staffing-and-immigration.webp"
    ]
  },
  {
    "id": "PX-071",
    "slug": "linkedin-authority-and-content-programme-for-an-executive-coach",
    "draftStatus": "illustrative",
    "title": "LinkedIn Authority and Content Programme for an Executive Coach in the UK",
    "shortTitle": "LinkedIn Authority and Content Programme for an Executive Coach",
    "industry": "Personal Brands & Professionals",
    "tags": [
      "Personal Brands & Professionals"
    ],
    "services": [
      "sales-growth"
    ],
    "subServices": [
      "Social Media Marketing"
    ],
    "technologies": [
      "LinkedIn",
      "Notion",
      "Descript"
    ],
    "clientType": "Executive coach and keynote speaker",
    "region": "United Kingdom",
    "blurb": "A managed LinkedIn programme built from the coach's own ideas, recorded in a monthly interview.",
    "status": "illustrative",
    "overview": "A London-based executive coach had a strong referral practice and an inactive LinkedIn profile. Speaking bureaus and corporate buyers looked the coach up and found little recent thinking.",
    "challenge": "The coach wanted a steady, authentic presence without writing posts every week, and enquiries directed to a clear next step.",
    "solutionIntro": "Penaxis runs the programme end to end:",
    "solutionPoints": [
      "Profile rewrite, featured assets and a simple enquiry path",
      "Monthly recorded interview mined for stories, frameworks and clips",
      "Posts, carousels and short videos drafted for approval in the coach's voice",
      "Comment engagement and a quarterly review of what resonated"
    ],
    "solutionNote": "Nothing is published without the coach's sign-off. The content calendar runs on Monday.com, and Zapier adds new newsletter subscribers and call bookings to the contact list.",
    "ai": {
      "kind": "built",
      "intro": "AI turns the coach's own words into drafts; nothing is posted without the coach's edit.",
      "points": [
        {
          "title": "Interview to drafts",
          "text": "Monthly interviews are transcribed in Descript, and Claude Sonnet 5.5 drafts posts from the transcript."
        },
        {
          "title": "Voice guide",
          "text": "Drafts follow a written style guide built from the coach's best past posts."
        },
        {
          "title": "Human edit",
          "text": "Every post is edited and approved by the coach before scheduling."
        }
      ]
    },
    "techStack": [
      {
        "label": "Core Stack",
        "items": "LinkedIn · Notion · Descript · Canva · Monday.com · Zapier"
      },
      {
        "label": "Integrations",
        "items": "LinkedIn newsletter · Calendly · email platform · analytics export · Claude Sonnet 5.5"
      }
    ],
    "impactIntro": "The coach's thinking is now visible where buyers check credibility.",
    "impactPoints": [
      "Consistent publishing without weekly effort from the client",
      "Content rooted in real client work",
      "Speaking and coaching enquiries directed to one booking path",
      "A growing library of reusable ideas"
    ],
    "impactNote": "",
    "metrics": [
      {
        "value": "12",
        "label": "Posts per month"
      },
      {
        "value": "4",
        "label": "Content pillars"
      },
      {
        "value": "1",
        "label": "Monthly interview session"
      },
      {
        "value": "1",
        "label": "Newsletter"
      }
    ],
    "cardImage": "/images/industries-page/personal-brands-and-professionals.webp",
    "image": "/images/industry-banners/personal-brands-and-professionals.webp",
    "gridImage": "/images/industry-banners/personal-brands-and-professionals.webp",
    "bannerImages": [
      "/images/industry-banners/personal-brands-and-professionals.webp"
    ]
  }
];

// Hidden at launch (ALLOW_INDEXING=true): illustrative drafts.
const HIDE_ILLUSTRATIVE = process.env.PENAXIS_HIDE_ILLUSTRATIVE === "1";

export const caseStudies: CaseStudy[] = HIDE_ILLUSTRATIVE
  ? ALL_CASE_STUDIES.filter((c) => c.draftStatus !== "illustrative")
  : ALL_CASE_STUDIES;

// Old URLs (client-named slugs) -> new anonymised slugs, for redirects.
export const OLD_CASE_STUDY_SLUGS: Record<string, string> = {
  "luxury-furniture-ecommerce": "reimagining-luxury-furniture-shopping-with-ai-room-visualisation",
  "drivelo-logistics-platform": "integrated-digital-logistics-and-fleet-management-ecosystem",
  "hotel-booking-revenue-platform": "custom-booking-engine-and-revenue-management-system-for-a-hotel-operator",
  "patient-care-management-platform": "telehealth-platform-with-escripts-and-pharmacy-fulfilment-for-a-clinic",
  "the-plate-agent-marketplace": "showroom-website-for-a-luxury-private-number-plate-dealer",
  "ai-receptionist-visitor-kiosk": "ai-powered-multilingual-receptionist-and-visitor-kiosk",
  "cybersecurity-hr-platform": "human-resource-management-platform-for-a-software-company",
  "seka-gravel-cycling-platform": "team-website-for-a-gravel-cycling-team",
  "dry-cleaning-delivery-platform": "on-demand-laundry-booking-app-and-operations-console",
  "recruitment-talent-platform": "applicant-tracking-system-with-ai-candidate-matching-for-a-recruitment-agency"
};
