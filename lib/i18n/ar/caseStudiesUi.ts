// Arabic: Case Studies page and case study page labels, filters.
// Keys are the exact English text rendered by the components; values are Arabic.
const caseStudiesUi: Record<string, string> = {
  // ---- /case-studies banner (PageHeroBanner) ----
  "Real work": "أعمال حقيقية",
  "that drives": "تصنع",
  "results": "النتائج",
  "Websites, platforms, CRMs and AI products we've delivered for clients across 10+ industries.":
    "مواقع إلكترونية ومنصات وأنظمة CRM ومنتجات ذكاء اصطناعي سلّمناها لعملاء في أكثر من 10 قطاعات.",
  "Play video": "تشغيل الفيديو",
  "Close video": "إغلاق الفيديو",
  "Our clients": "عملاؤنا",
  "Strategy, design, technology, growth": "الاستراتيجية، التصميم، التقنية، النمو",

  // ---- Grid (CaseStudyV2Grid) ----
  "Browse our work": "تصفّح أعمالنا",
  "Projects for clients across industries, services, technologies and regions. Choose how you'd like to explore our work, then narrow it down.":
    "مشاريع لعملاء في مختلف القطاعات والخدمات والتقنيات والمناطق. اختر الطريقة التي تفضّلها لاستكشاف أعمالنا، ثم ضيّق نطاق البحث.",
  "Explore case studies": "استكشف دراسات الحالة",
  "By industry": "حسب القطاع",
  "By service": "حسب الخدمة",
  "By tools & technology": "حسب الأدوات والتقنيات",
  "By geographical region": "حسب المنطقة الجغرافية",
  "See all": "عرض الكل",
  "Filter case studies {mode}": "تصفية دراسات الحالة {mode}",
  "Scroll filters left": "تمرير عوامل التصفية إلى اليسار",
  "Scroll filters right": "تمرير عوامل التصفية إلى اليمين",

  // Tools & technology filter groups (lib/caseStudyFilters.ts)
  "AI & LLMs": "الذكاء الاصطناعي ونماذج LLM",
  "AI agents & voice": "وكلاء الذكاء الاصطناعي والصوت",
  "Automation (n8n, Make, Zapier)": "الأتمتة (n8n وMake وZapier)",
  "React & Next.js": "React وNext.js",
  "Mobile apps": "تطبيقات الجوال",
  "Python, Django & FastAPI": "Python وDjango وFastAPI",
  "Node.js & NestJS": "Node.js وNestJS",
  "PostgreSQL": "PostgreSQL",
  "AWS": "AWS",
  "Azure & Microsoft": "Azure وMicrosoft",
  "Google Cloud & Firebase": "Google Cloud وFirebase",
  "CRM (Salesforce, HubSpot, Zoho)": "CRM (Salesforce وHubSpot وZoho)",
  "WhatsApp & messaging": "WhatsApp والمراسلة",
  "Stripe & payments": "Stripe والمدفوعات",
  "Shopify": "Shopify",
  "WordPress & Webflow": "WordPress وWebflow",
  "SEO & analytics": "SEO والتحليلات",
  "3D & WebGL": "التصميم ثلاثي الأبعاد وWebGL",

  // ---- Single case study (CaseStudyArticle, DetailLayout) ----
  "Case study": "دراسة حالة",
  "Industries": "القطاعات",
  "Industry": "القطاع",
  "Services": "الخدمات",
  "Service": "الخدمة",
  "Built with": "بُني باستخدام",
  "Client": "العميل",
  "Illustrative example.": "مثال توضيحي.",
  "A research-based example of a project in this industry, not a delivered Penaxis client project.":
    "مثال قائم على البحث لمشروع في هذا القطاع، وليس مشروعاً سلّمته Penaxis لعميل.",
  "Proposal stage.": "مرحلة المقترح.",
  "This engagement has been proposed; delivery is not yet confirmed.": "تم تقديم مقترح لهذا التعاون، ولم يتأكد التنفيذ بعد.",
  "Project overview": "نظرة عامة على المشروع",
  "What we built": "ما الذي بنيناه",
  "AI in this project": "الذكاء الاصطناعي في هذا المشروع",
  "AI-ready": "جاهز للذكاء الاصطناعي",
  "Where AI fits next": "أين يأتي دور الذكاء الاصطناعي لاحقاً",
  // "Tech stack" is translated in services.ts (it wins on duplicate keys).
  "Core Stack": "التقنيات الأساسية",
  "Integrations": "التكاملات",
  "The impact": "الأثر",
  // Previous/next links. U+2039/U+203A are mirrored by the browser in
  // right-to-left text, so these render as "السابق ›" (arrow pointing right,
  // towards the previous page's side) and "‹ التالي" (pointing left).
  "More": "المزيد",
  "‹ Previous": "‹ السابق",
  "Next ›": "التالي ›",
};

export default caseStudiesUi;
