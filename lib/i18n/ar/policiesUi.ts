// Arabic: policy tab names and section titles (/ar/policies/*). Client
// dictionary because components/content/PolicyToc.tsx (client) renders the
// section titles; the long policy text is in content/policies.ts (server only).
// Keys are the exact English text from lib/policies.ts (generated, not retyped).
// "Who We Are" and "Contact Us" are also in shell.ts, which wins (same values).
const policiesUi: Record<string, string> = {
  "Privacy Policy":
    "سياسة الخصوصية",
  "Who We Are":
    "تعرّف علينا",
  "Information We May Collect":
    "المعلومات التي قد نجمعها",
  "How We Use Personal Information":
    "كيف نستخدم المعلومات الشخصية",
  "Legal Bases for Processing":
    "الأسس القانونية للمعالجة",
  "Business Development and Marketing Communications":
    "تطوير الأعمال والاتصالات التسويقية",
  "Cookies and Similar Technologies":
    "ملفات تعريف الارتباط والتقنيات المماثلة",
  "How We Share Personal Information":
    "كيف نشارك المعلومات الشخصية",
  "Client Data and Services Provided on Behalf of Clients":
    "بيانات العملاء والخدمات المقدَّمة نيابةً عن العملاء",
  "International Data Transfers":
    "عمليات نقل البيانات الدولية",
  "Data Security":
    "أمن البيانات",
  "Data Retention":
    "الاحتفاظ بالبيانات",
  "Your Privacy Rights":
    "حقوقك المتعلقة بالخصوصية",
  "California and Other U.S. Privacy Rights":
    "حقوق الخصوصية في كاليفورنيا والولايات الأمريكية الأخرى",
  "Artificial Intelligence and Automated Tools":
    "الذكاء الاصطناعي والأدوات المؤتمتة",
  "Third-Party Websites and Services":
    "مواقع الأطراف الثالثة وخدماتها",
  "Children’s Privacy":
    "خصوصية الأطفال",
  "Changes to This Privacy Policy":
    "التغييرات على سياسة الخصوصية هذه",
  "Contact Us":
    "تواصل معنا",
  "Terms & Conditions":
    "الشروط والأحكام",
  "About Penaxis":
    "عن Penaxis",
  "Use of the Website":
    "استخدام الموقع الإلكتروني",
  "Website Information":
    "معلومات الموقع الإلكتروني",
  "Enquiries, Consultations and Proposals":
    "الاستفسارات والاستشارات والعروض",
  "Services and Client Engagements":
    "الخدمات والتعاقدات مع العملاء",
  "No Guarantee of Commercial Results":
    "عدم ضمان النتائج التجارية",
  "Software, AI and Technology Information":
    "معلومات البرمجيات والذكاء الاصطناعي والتقنية",
  "Intellectual Property":
    "الملكية الفكرية",
  "Portfolio, Case Studies and Testimonials":
    "الأعمال السابقة ودراسات الحالة والشهادات",
  "Confidential Information Submitted Through the Website":
    "المعلومات السرية المقدَّمة عبر الموقع الإلكتروني",
  "Third-Party Services and Links":
    "خدمات الأطراف الثالثة وروابطها",
  "Privacy":
    "الخصوصية",
  "Electronic Communications":
    "الاتصالات الإلكترونية",
  "Website Availability and Security":
    "توفّر الموقع الإلكتروني وأمنه",
  "Disclaimer of Warranties":
    "إخلاء المسؤولية عن الضمانات",
  "Limitation of Liability":
    "تحديد المسؤولية",
  "Indemnification":
    "التعويض",
  "Changes to the Website":
    "التغييرات على الموقع الإلكتروني",
  "Changes to These Terms":
    "التغييرات على هذه الشروط",
  "Governing Law and Jurisdiction":
    "القانون الواجب التطبيق والاختصاص القضائي",
  "Severability":
    "قابلية الفصل",
  "No Waiver":
    "عدم التنازل",
  "Entire Terms for Website Use":
    "الشروط الكاملة لاستخدام الموقع الإلكتروني",
};

export default policiesUi;
