"use client";

import { useState } from "react";
import { useT } from "@/components/i18n/LocaleProvider";

// /services: "Tech stack" - the tools and platforms we build with, as logo
// tiles grouped by category with filter tabs. Logos from
// public/images/tech-logos (the same ones used on case study pages).

const L = (n: string) => `/images/tech-logos/${n}-logo.webp`;

type Tool = { name: string; logo: string };
const t = (name: string, file: string): Tool => ({ name, logo: L(file) });

const GROUPS: { id: string; label: string; tools: Tool[] }[] = [
  {
    id: "ai",
    label: "AI & automation",
    tools: [t("OpenAI", "openai"), t("Claude", "claude"), t("Gemini", "gemini"), t("LangChain", "langchain"), t("Pinecone", "pinecone"), t("pgvector", "pgvector"), t("n8n", "n8n"), t("Power Automate", "power-automate")],
  },
  {
    id: "frontend",
    label: "Frontend",
    tools: [t("React", "react"), t("Next.js", "nextjs"), t("TypeScript", "typescript"), t("JavaScript", "javascript"), t("Vue.js", "vuejs"), t("Angular", "angular"), t("Tailwind CSS", "tailwindcss"), t("Figma", "figma")],
  },
  {
    id: "backend",
    label: "Backend & data",
    tools: [t("Node.js", "nodejs"), t("NestJS", "nestjs"), t("Express.js", "express-js"), t("Python", "python"), t("FastAPI", "fastapi"), t("Django", "django"), t("Laravel", "laravel"), t("PHP", "php"), t("Java", "java"), t("Spring Boot", "spring-boot"), t(".NET", "dotnet"), t("PostgreSQL", "postgresql"), t("MySQL", "mysql"), t("MongoDB", "mongodb"), t("Redis", "redis"), t("Prisma", "prisma"), t("OpenSearch", "opensearch"), t("Elasticsearch", "elasticsearch")],
  },
  {
    id: "mobile",
    label: "Mobile",
    tools: [t("Flutter", "flutter"), t("React Native", "react"), t("Kotlin", "kotlin"), t("Jetpack Compose", "jetpack-compose"), t("Firebase", "firebase-cloud-messaging")],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    tools: [t("AWS", "aws"), t("Azure", "azure"), t("Google Cloud", "googlecloud"), t("Vercel", "vercel"), t("Docker", "docker"), t("Kubernetes", "kubernetes"), t("NGINX", "nginx"), t("GitHub", "github")],
  },
  {
    id: "platforms",
    label: "CRM, ERP & commerce",
    tools: [t("Salesforce", "salesforce"), t("Zoho", "zoho"), t("Microsoft Dynamics 365", "dynamics-365"), t("Odoo", "odoo"), t("SAP", "sap"), t("Shopify", "shopify"), t("WooCommerce", "woocommerce"), t("WordPress", "wordpress"), t("Webflow", "webflow"), t("Wix", "wix")],
  },
  {
    id: "integrations",
    label: "Integrations & payments",
    tools: [t("Stripe", "stripe"), t("Checkout.com", "checkout-com"), t("Twilio", "twilio"), t("WhatsApp", "whatsapp"), t("Google Maps", "google-maps-platform"), t("Google Analytics 4", "google-analytics-4"), t("Microsoft 365", "microsoft"), t("OAuth 2.0", "oauth-2-0")],
  },
];

const ALL = GROUPS.flatMap((g) => g.tools).filter((x, i, a) => a.findIndex((y) => y.name === x.name) === i);

export default function TechStackShowcase() {
  const tr = useT(); // (t is the tool helper above)
  const [active, setActive] = useState("all");
  const tools = active === "all" ? ALL : GROUPS.find((g) => g.id === active)?.tools ?? ALL;

  return (
    <section className="tss" aria-labelledby="tss-title">
      <div className="tss-container">
        <div className="tss-head">
          <div>
            <span className="tss-eyebrow">{tr("Tech stack")}</span>
            <h2 id="tss-title" className="tss-title">{tr("The tools we build with.")}</h2>
          </div>
          <p className="tss-intro">
            {tr("We pick the right technology for each project, not the other way round. These are the languages, frameworks, AI models and platforms our team works with every day.")}
          </p>
        </div>

        <div className="tss-tabs" role="tablist" aria-label={tr("Tech stack categories")}>
          {[{ id: "all", label: "All" }, ...GROUPS].map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={active === g.id}
              className={`tss-tab${active === g.id ? " is-active" : ""}`}
              onClick={() => setActive(g.id)}
            >
              {tr(g.label)}
            </button>
          ))}
        </div>

        <ul key={active} className="tss-grid">
          {tools.map((x, i) => (
            <li key={x.name} className="tss-tile" style={{ ["--d" as string]: `${Math.min(i, 24) * 0.025}s` } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.logo} alt="" loading="lazy" />
              <span>{x.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
