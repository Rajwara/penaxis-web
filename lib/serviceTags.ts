// Sub-service tags for each of the 4 services. Shown as pill links in the
// Services mega menu cards and the "Relevant services" tabs on industry pages.
export const SERVICE_TAGS: Record<string, string[]> = {
  "ai-mvp": ["SaaS & MVP Development", "LLM & RAG Solutions", "AI Agents & Copilots", "AI Chatbots & Voice Agents"],
  "digital-transformation": ["AI & Workflow Automation", "Business Process Consulting", "Data & Business Intelligence", "Systems & API Integration"],
  "sales-growth": ["Fractional Sales & Lead Generation", "Social Media Marketing", "Performance Marketing", "SEO, AEO & GEO"],
  "web-crm-software": ["Web & E-Commerce Development", "CRM & ERP Solutions", "Custom Software Development", "Mobile App Development"],
};

// One-line description per service for the mega menu cards.
export const SERVICE_MENU_TEXT: Record<string, string> = {
  "ai-mvp": "Building intelligent products and bringing new ideas to market.",
  "digital-transformation": "Modernising business operations through technology and automation.",
  "sales-growth": "Helping businesses acquire customers, build pipelines and scale revenue.",
  "web-crm-software": "Engineering scalable digital platforms and business software.",
};

// URL segment for each sub-service tag: /services/<service>/<slug>.
export const SERVICE_TAG_SLUGS: Record<string, string> = {
  "SaaS & MVP Development": "saas-mvp-development",
  "LLM & RAG Solutions": "llm-rag-solutions",
  "AI Agents & Copilots": "ai-agents-copilots",
  "AI Chatbots & Voice Agents": "ai-chatbots-voice-agents",
  "AI & Workflow Automation": "ai-workflow-automation",
  "Business Process Consulting": "business-process-consulting",
  "Data & Business Intelligence": "data-business-intelligence",
  "Systems & API Integration": "systems-api-integration",
  "Fractional Sales & Lead Generation": "fractional-sales-lead-generation",
  "Social Media Marketing": "social-media-marketing",
  "Performance Marketing": "performance-marketing",
  "SEO, AEO & GEO": "seo-aeo-geo",
  "Web & E-Commerce Development": "web-ecommerce-development",
  "CRM & ERP Solutions": "crm-erp-solutions",
  "Custom Software Development": "custom-software-development",
  "Mobile App Development": "mobile-app-development",
};

/** Page for a sub-service tag (the service page if the tag has no page). */
export const subServiceHref = (service: string, tag: string) =>
  SERVICE_TAG_SLUGS[tag] ? `/services/${service}/${SERVICE_TAG_SLUGS[tag]}` : `/services/${service}`;
