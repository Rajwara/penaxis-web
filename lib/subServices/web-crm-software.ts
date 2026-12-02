import type { SubServiceContent } from "./types";

// Sub-service pages under /services/web-crm-software. DRAFT COPY - review before launch.
const webCrmSoftware: SubServiceContent[] = [
  {
    slug: "web-ecommerce-development",
    title: "Web & E-Commerce Development",
    short:
      "Building fast, responsive business websites and e-commerce stores, from focused landing pages to full storefronts, designed for usability, performance and conversion, and simple for your team to manage.",
    benefits: [
      {
        title: "Built to convert",
        text: "Clear page structure, straightforward navigation and a smooth checkout that help visitors find what they need and act on it.",
      },
      {
        title: "Fast on every device",
        text: "Responsive, performance-focused builds that load quickly and work just as well on a phone as on a desktop.",
      },
      {
        title: "Easy to manage",
        text: "A content management setup your team can use to update pages, products and offers without waiting on a developer.",
      },
      {
        title: "Connected to your operations",
        text: "Payments, CRM, inventory and marketing tools integrated with your site, so orders and enquiries flow straight into your systems.",
      },
    ],
    faqs: [
      {
        q: "Which platforms do you build websites and online stores on?",
        a: "We choose the platform to fit the project: Shopify, WordPress or Webflow when a proven platform makes sense, or a custom Next.js build when you need more flexibility, performance or bespoke features.",
      },
      {
        q: "Can you redesign our existing website without losing what already works?",
        a: "Yes. We review your current site, content and search visibility first, then plan the redesign and migration so that important pages, products and URLs carry over properly.",
      },
      {
        q: "Will we be able to update the site ourselves?",
        a: "Yes. We set up a content management system suited to your team and walk you through it at handover, so routine updates to pages, products and prices don't need a developer.",
      },
      {
        q: "Can you connect our store to payments, shipping and our other systems?",
        a: "Yes. We integrate payment gateways, shipping, inventory, CRM and marketing tools with your site, so orders, stock and customer data stay in sync across your business.",
      },
    ],
  },
  {
    slug: "crm-erp-solutions",
    title: "CRM & ERP Solutions",
    short:
      "Designing and building custom CRM and ERP systems that bring your customers, sales pipeline, operations and data into one place, shaped around how your team works rather than a generic template.",
    benefits: [
      {
        title: "Everything in one place",
        text: "Customer records, sales pipelines, orders and operational data held in one system instead of scattered spreadsheets and inboxes.",
      },
      {
        title: "Shaped around your processes",
        text: "Stages, fields, approvals and user roles that mirror how your business runs, so your team adopts the system rather than working around it.",
      },
      {
        title: "A clear view of performance",
        text: "Dashboards and reports that show pipeline, production, stock or workload at a glance, so decisions rest on current data.",
      },
      {
        title: "Less manual admin",
        text: "Automated follow-ups, reminders, status updates and handoffs between teams that reduce repetitive data entry and missed steps.",
      },
    ],
    faqs: [
      {
        q: "Should we customise an off-the-shelf CRM or build our own?",
        a: "It depends on how standard your processes are. If an existing platform covers most of your needs, we configure and extend it; if your workflows are specific to your business, a custom-built system is often the better long-term fit. We recommend an approach after discovery.",
      },
      {
        q: "Can you move our data from spreadsheets or an existing system?",
        a: "Yes. We map, clean and migrate your existing customer, sales and operational data as part of the project, and check it with your team before the new system goes live.",
      },
      {
        q: "Can the CRM or ERP connect with the other tools we use?",
        a: "Yes. We integrate with email, accounting, payment, e-commerce and communication tools through APIs, so information moves between systems without being re-entered by hand.",
      },
      {
        q: "What kind of CRM and ERP systems have you built?",
        a: "Our work includes a production tracking ERP for a furniture manufacturer, following each order from work order to delivery, alongside custom CRM and management platforms for healthcare, HR and sales teams. You can see examples in our case studies.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    short:
      "Building custom applications, internal platforms, dashboards and workflow tools around your exact processes, connected with the systems you already use and engineered to stay secure and maintainable as your business grows.",
    benefits: [
      {
        title: "Built for your needs",
        text: "Features designed around your real processes and users, rather than paying for a generic product and working around its limits.",
      },
      {
        title: "Systems that work together",
        text: "APIs and integrations that link your new software with the tools you already use, removing duplicate entry and disconnected data.",
      },
      {
        title: "Secure from the start",
        text: "Authentication, access controls and data protection built into the architecture from day one, not added after launch.",
      },
      {
        title: "Software you own",
        text: "Full ownership of the code and IP once the project is complete, so your product roadmap stays in your hands.",
      },
    ],
    faqs: [
      {
        q: "When does custom software make more sense than an off-the-shelf tool?",
        a: "When your processes set you apart, when off-the-shelf tools force costly workarounds, or when you need several systems to work together. If an existing product already fits well, we'll tell you.",
      },
      {
        q: "How do you scope a custom software project?",
        a: "We start with discovery: mapping your workflows, users and existing systems, then defining the features that matter most for a first release. You get a clear scope and plan before development begins.",
      },
      {
        q: "Can you build on top of our legacy system, or replace it?",
        a: "Both. We audit the existing system first, then decide with you whether to extend it, integrate around it or migrate to something new, moving in stages so day-to-day operations aren't disrupted.",
      },
      {
        q: "Which technologies do you use for custom software?",
        a: "We choose the stack per project: commonly Next.js and React on the front end, Node, NestJS, Django, FastAPI or .NET on the back end, and Kubernetes for deployment where the scale calls for it.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short:
      "Designing and building iOS and Android apps for your customers, field teams and staff, with intuitive interfaces, reliable performance and the back-end systems, admin panels and integrations behind them.",
    benefits: [
      {
        title: "One app, both platforms",
        text: "Cross-platform builds with Flutter or React Native reach iOS and Android users from a single codebase, with native development where needed.",
      },
      {
        title: "Designed for mobile use",
        text: "Interfaces built for small screens, quick tasks and use on the move, so customers and staff can get things done in a few taps.",
      },
      {
        title: "Ready for real conditions",
        text: "Features such as offline access, push notifications, location and camera support, scoped to how and where the app will be used.",
      },
      {
        title: "Backed by a proper system",
        text: "Apps connected to admin panels, dashboards and your existing systems, so what happens in the app is visible and manageable from the office.",
      },
    ],
    faqs: [
      {
        q: "Should we build a native or a cross-platform app?",
        a: "For most business apps, a cross-platform framework such as Flutter or React Native lets one codebase serve both iOS and Android. We recommend native Swift or Kotlin when an app relies heavily on device-specific features or performance.",
      },
      {
        q: "Do you handle publishing to the App Store and Google Play?",
        a: "Yes. We prepare the builds, store listings and submissions for the Apple App Store and Google Play, and work through any review feedback with you.",
      },
      {
        q: "Can the app connect to our website, CRM or back-office systems?",
        a: "Yes. We build or extend the APIs your app needs, so it shares accounts, data and orders with your website, CRM or internal tools rather than running as a separate silo.",
      },
      {
        q: "What happens after the app is launched?",
        a: "We can stay on through a maintenance and support retainer, handling operating system updates, bug fixes and new features as feedback from your users comes in.",
      },
    ],
  },
];

export default webCrmSoftware;
