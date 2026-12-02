// Arabic: Services page and the 4 service pages.
// Keys are the exact English text rendered by the components; values are Arabic.
// Covers: lib/data.ts services (titles, descriptions, pillars, engagements),
// lib/serviceTags.ts, whyUs/stats shown on service pages, the service-page
// sections (ServiceWhyUs, ServiceOurProcess, ServiceBenefits, case slider,
// tech stack, industries slider), the services list (HomeV2Services), the
// AboutHeroBanner defaults and the FAQ items shown on service pages.
const services: Record<string, string> = {
  // ---- Services (lib/data.ts) ----
  "AI-Powered MVP Development": "تطوير المنتج الأولي (MVP) بالذكاء الاصطناعي",
  "Turning ideas into launch-ready SaaS products, AI assistants, automation tools, and scalable MVPs built for real-world validation and growth.":
    "نحوّل الأفكار إلى منتجات SaaS جاهزة للإطلاق، ومساعدين أذكياء يعملون بالذكاء الاصطناعي، وأدوات أتمتة، ومنتجات أولية (MVP) قابلة للتوسع، مصمّمة لتُختبر في السوق الحقيقي وتحقق النمو.",
  "We transform concepts into scalable digital products with practical AI built in. From SaaS tools and dashboards to AI assistants and automation platforms, we build launch-ready MVPs focused on essential functionality, speed to market, and measurable business value.":
    "نحوّل المفاهيم إلى منتجات رقمية قابلة للتوسع يُدمج فيها ذكاء اصطناعي عملي. من أدوات SaaS ولوحات المعلومات إلى المساعدين الأذكياء ومنصات الأتمتة، نبني منتجات أولية (MVP) جاهزة للإطلاق تركّز على الوظائف الأساسية، وسرعة الوصول إلى السوق، وقيمة تجارية قابلة للقياس.",
  "Product Discovery & MVP Strategy": "استكشاف المنتج واستراتيجية المنتج الأولي (MVP)",
  "Defining the problem, target users, core features, and roadmap before development begins.":
    "تحديد المشكلة والمستخدمين المستهدفين والميزات الأساسية وخارطة الطريق قبل بدء التطوير.",
  "SaaS & Custom MVP Development": "تطوير منتجات SaaS والمنتجات الأولية المخصّصة",
  "Building responsive platforms, portals, dashboards, and web products with the right features first.":
    "بناء منصات وبوابات ولوحات معلومات ومنتجات ويب متجاوبة، تبدأ بالميزات الأهم أولًا.",
  "AI Assistants & Intelligent Features": "المساعدون الأذكياء والميزات الذكية",
  "Integrating chatbots, knowledge assistants, document intelligence, content generation, and smart workflows.":
    "دمج روبوتات المحادثة، ومساعدي المعرفة، وتحليل المستندات بالذكاء الاصطناعي، وتوليد المحتوى، وسير العمل الذكي.",
  "Automation & Third-Party Integrations": "الأتمتة والتكامل مع الأنظمة الخارجية",
  "Connecting APIs, CRMs, payment systems, communication tools, and business platforms.":
    "ربط واجهات API وأنظمة CRM وأنظمة الدفع وأدوات التواصل ومنصات الأعمال.",
  "Rapid prototype / proof of concept": "نموذج أولي سريع / إثبات مفهوم",
  "End-to-End MVP Build": "بناء المنتج الأولي (MVP) من البداية إلى النهاية",
  "MVP Enhancement & AI Integration": "تطوير المنتج الأولي ودمج الذكاء الاصطناعي",
  "Post-Launch Support & Iteration": "الدعم والتحسين المستمر بعد الإطلاق",

  "Digital Transformation": "التحول الرقمي",
  "Helping businesses improve how they operate and grow through business analysis, process optimization, workflow automation, social media marketing, and a stronger digital presence.":
    "نساعد الشركات على تحسين طريقة عملها ونموها من خلال تحليل الأعمال، وتحسين العمليات، وأتمتة سير العمل، والتسويق عبر وسائل التواصل الاجتماعي، وتعزيز الحضور الرقمي.",
  "From business analysis and digital strategy to workflow automation and social media marketing, we help businesses improve efficiency, strengthen their digital presence, and build a more scalable foundation for growth.":
    "من تحليل الأعمال والاستراتيجية الرقمية إلى أتمتة سير العمل والتسويق عبر وسائل التواصل الاجتماعي، نساعد الشركات على رفع كفاءتها، وتعزيز حضورها الرقمي، وبناء أساس أكثر قابلية للتوسع لتحقيق النمو.",
  "Business Analysis & Process Optimization": "تحليل الأعمال وتحسين العمليات",
  "Assessing current workflows, identifying inefficiencies, and recommending practical improvements that support better decision-making and smoother operations.":
    "تقييم سير العمل الحالي، وتحديد مواطن الهدر، واقتراح تحسينات عملية تدعم اتخاذ قرارات أفضل وتشغيلًا أكثر سلاسة.",
  "Digital Strategy & Transformation Roadmap": "الاستراتيجية الرقمية وخارطة طريق التحول",
  "Creating clear digital strategies and step-by-step transformation plans aligned with business goals, market needs, and long-term growth priorities.":
    "وضع استراتيجيات رقمية واضحة وخطط تحوّل مرحلية تتماشى مع أهداف العمل واحتياجات السوق وأولويات النمو على المدى الطويل.",
  "Social Media Marketing & Digital Presence": "التسويق عبر وسائل التواصل الاجتماعي والحضور الرقمي",
  "Strengthening online visibility through strategic social media management, content planning, audience engagement, and a more consistent digital brand presence.":
    "تعزيز الظهور على الإنترنت من خلال إدارة استراتيجية لوسائل التواصل الاجتماعي، وتخطيط المحتوى، والتفاعل مع الجمهور، وحضور رقمي أكثر اتساقًا للعلامة التجارية.",
  "Business Audit & Discovery": "تدقيق الأعمال والاستكشاف",
  "Social Media Strategy & Management": "استراتيجية وإدارة وسائل التواصل الاجتماعي",
  "Workflow Automation & Systems Integration": "أتمتة سير العمل وتكامل الأنظمة",

  "Fractional Sales & Growth": "المبيعات والنمو بدوام جزئي",
  "Providing dedicated sales and growth support to identify prospects, generate qualified leads, build pipelines, and convert opportunities into revenue.":
    "نقدّم دعمًا مخصّصًا للمبيعات والنمو لتحديد العملاء المحتملين، وتوليد فرص مؤهلة، وبناء مسارات المبيعات، وتحويل الفرص إلى إيرادات.",
  "We work as an extension of your sales team to identify ideal prospects, start qualified conversations, build a consistent pipeline, and support opportunities through the sales process. Clients engage us on a monthly retainer, with an additional commission linked to the sales opportunities we help generate and close.":
    "نعمل امتدادًا لفريق مبيعاتك لتحديد العملاء المحتملين المثاليين، وبدء محادثات مؤهلة، وبناء مسار مبيعات منتظم، ومتابعة الفرص خلال مراحل البيع. يتعاقد معنا العملاء باشتراك شهري، إضافةً إلى عمولة مرتبطة بفرص المبيعات التي نساعد في توليدها وإتمامها.",
  "Business Development-as-a-Service": "تطوير الأعمال كخدمة",
  "We operate as an extension of your commercial team, handling targeted prospecting, outreach, lead qualification, follow-ups, and meeting generation to build a consistent pipeline of relevant opportunities.":
    "نعمل امتدادًا لفريقك التجاري، فنتولى البحث الموجّه عن العملاء المحتملين، والتواصل معهم، وتأهيلهم، ومتابعتهم، وترتيب الاجتماعات، لبناء مسار منتظم من الفرص المناسبة.",
  "Dedicated Monthly BD Partnership": "شراكة شهرية مخصّصة لتطوير الأعمال",
  "Focused Outreach Campaign": "حملة تواصل موجّهة",
  "Upwork Sales Management": "إدارة المبيعات على Upwork",

  "Web, CRM & Software Solutions": "حلول الويب وأنظمة CRM والبرمجيات",
  "Designing websites, custom CRMs, business portals, dashboards, and integrated software tailored to your workflows and business goals.":
    "نصمّم مواقع إلكترونية، وأنظمة CRM مخصّصة، وبوابات أعمال، ولوحات معلومات، وبرمجيات متكاملة مفصّلة على سير عملك وأهدافك التجارية.",
  "We design and develop digital systems tailored to how your business actually works. From high-performing websites and custom CRMs to portals, dashboards, and internal platforms, we build solutions that improve and simplify operations, and support long-term growth.":
    "نصمّم ونطوّر أنظمة رقمية مفصّلة على طريقة عمل شركتك الفعلية. من المواقع الإلكترونية عالية الأداء وأنظمة CRM المخصّصة إلى البوابات ولوحات المعلومات والمنصات الداخلية، نبني حلولًا تُحسّن العمليات وتبسّطها وتدعم النمو على المدى الطويل.",
  "Website & E-Commerce Development": "تطوير المواقع والمتاجر الإلكترونية",
  "Building responsive business websites, e-commerce stores, landing pages, and digital experiences designed for usability, performance, and conversion.":
    "بناء مواقع أعمال ومتاجر إلكترونية وصفحات هبوط وتجارب رقمية متجاوبة، مصمّمة لسهولة الاستخدام والأداء العالي وتحقيق التحويلات.",
  "Custom CRM & Business Portals": "أنظمة CRM مخصّصة وبوابات الأعمال",
  "Developing tailored CRM systems, customer portals, admin panels, and internal tools that centralize information and improve day-to-day management.":
    "تطوير أنظمة CRM مفصّلة حسب الحاجة، وبوابات للعملاء، ولوحات إدارة، وأدوات داخلية تجمع المعلومات في مكان واحد وتحسّن الإدارة اليومية.",
  "Custom Software & Integrated Systems": "البرمجيات المخصّصة والأنظمة المتكاملة",
  "Creating dashboards, workflow platforms, reporting systems, and custom applications connected with the tools and services your business relies on.":
    "إنشاء لوحات معلومات، ومنصات لسير العمل، وأنظمة تقارير، وتطبيقات مخصّصة مرتبطة بالأدوات والخدمات التي تعتمد عليها شركتك.",
  "Fixed-Price Project": "مشروع بسعر ثابت",
  "Time & Materials": "الوقت والمواد",
  "Dedicated Development Team": "فريق تطوير مخصّص",
  "Maintenance & Support Retainer": "اشتراك شهري للصيانة والدعم",

  // ---- Sub-service tags and menu text (lib/serviceTags.ts) ----
  "SaaS & MVP Development": "تطوير منتجات SaaS والمنتجات الأولية (MVP)",
  "LLM & RAG Solutions": "حلول LLM وRAG",
  "AI Agents & Copilots": "وكلاء ومساعدو الذكاء الاصطناعي",
  "AI Chatbots & Voice Agents": "روبوتات المحادثة والوكلاء الصوتيون بالذكاء الاصطناعي",
  "AI & Workflow Automation": "الذكاء الاصطناعي وأتمتة سير العمل",
  "Business Process Consulting": "استشارات العمليات التجارية",
  "Data & Business Intelligence": "البيانات وذكاء الأعمال",
  "Systems & API Integration": "تكامل الأنظمة وواجهات API",
  "Fractional Sales & Lead Generation": "مبيعات بدوام جزئي وتوليد العملاء المحتملين",
  "Social Media Marketing": "التسويق عبر وسائل التواصل الاجتماعي",
  "Performance Marketing": "التسويق القائم على الأداء",
  "SEO, AEO & GEO": "SEO وAEO وGEO",
  "Web & E-Commerce Development": "تطوير المواقع والمتاجر الإلكترونية",
  "CRM & ERP Solutions": "حلول أنظمة CRM وERP",
  "Custom Software Development": "تطوير البرمجيات المخصّصة",
  "Mobile App Development": "تطوير تطبيقات الجوال",
  "Building intelligent products and bringing new ideas to market.": "نبني منتجات ذكية ونوصل الأفكار الجديدة إلى السوق.",
  "Modernising business operations through technology and automation.": "نحدّث عمليات الأعمال بالتقنية والأتمتة.",
  "Helping businesses acquire customers, build pipelines and scale revenue.": "نساعد الشركات على استقطاب العملاء وبناء مسارات المبيعات وزيادة الإيرادات.",
  "Engineering scalable digital platforms and business software.": "نهندس منصات رقمية وبرمجيات أعمال قابلة للتوسع.",

  // ---- Banner (AboutHeroBanner): /services copy and the default (Who We Are) copy ----
  "Our services": "خدماتنا",
  "Build, launch": "نبني ونُطلق",
  "& grow": "ونحقق النمو",
  "AI-powered MVPs, digital transformation, fractional sales and growth, and web, CRM and software solutions, delivered by one team.":
    "منتجات أولية (MVP) مدعومة بالذكاء الاصطناعي، والتحول الرقمي، والمبيعات والنمو بدوام جزئي، وحلول الويب وأنظمة CRM والبرمجيات، يقدّمها فريق واحد.",
  "About us": "من نحن",
  "Growth & tech": "شريكك في",
  "Partner": "النمو والتقنية",
  "We combine AI, software development, digital strategy and sales expertise to help businesses operate smarter and grow faster. One team, from strategy to scale.":
    "نجمع بين الذكاء الاصطناعي وتطوير البرمجيات والاستراتيجية الرقمية وخبرة المبيعات لمساعدة الشركات على العمل بذكاء أكبر والنمو بشكل أسرع. فريق واحد، من الاستراتيجية إلى التوسع.",

  // ---- Services list (HomeV2Services) ----
  "Our Services": "خدماتنا",
  "View all services": "عرض جميع الخدمات",
  "Services Built For Growth": "خدمات مصمّمة للنمو",
  "From AI-powered MVPs to fractional sales support, everything you need to launch, scale and grow, under one team.":
    "من المنتجات الأولية (MVP) المدعومة بالذكاء الاصطناعي إلى دعم المبيعات بدوام جزئي، كل ما تحتاجه للإطلاق والتوسع والنمو، مع فريق واحد.",

  // ---- Industries slider (IndustrySlider) ----
  "Industries we serve": "القطاعات التي نخدمها",
  "Built for your industry.": "مصمَّم لقطاعك.",
  "Every industry works differently. See how our services come together to solve the challenges of the sectors we know best.":
    "لكل قطاع طريقته الخاصة في العمل. اكتشف كيف تتكامل خدماتنا لمعالجة تحديات القطاعات التي نعرفها جيدًا.",
  "Industries": "القطاعات",
  "{industry}: explore industry": "{industry}: استكشف القطاع",
  "Explore industry": "استكشف القطاع",
  "Explore All Industries": "استكشف جميع القطاعات",

  // ---- Tech stack (TechStackShowcase) ----
  "Tech stack": "التقنيات التي نستخدمها",
  "The tools we build with.": "الأدوات التي نبني بها.",
  "We pick the right technology for each project, not the other way round. These are the languages, frameworks, AI models and platforms our team works with every day.":
    "نختار التقنية المناسبة لكل مشروع، لا العكس. هذه هي اللغات وأطر العمل ونماذج الذكاء الاصطناعي والمنصات التي يعمل بها فريقنا كل يوم.",
  "Tech stack categories": "فئات التقنيات",
  "All": "الكل",
  "AI & automation": "الذكاء الاصطناعي والأتمتة",
  "Frontend": "الواجهات الأمامية",
  "Backend & data": "الأنظمة الخلفية والبيانات",
  "Mobile": "تطبيقات الجوال",
  "Cloud & DevOps": "السحابة وDevOps",
  "CRM, ERP & commerce": "أنظمة CRM وERP والتجارة الإلكترونية",
  "Integrations & payments": "التكاملات والمدفوعات",

  // ---- Service page: Why us (ServiceWhyUs, lib/data.ts whyUs + stats) ----
  "Why us": "لماذا نحن",
  "Why choose Penaxis for": "لماذا تختار Penaxis في",
  "One team for strategy, design, technology and growth, focused on outcomes you can measure and a partnership you can rely on.":
    "فريق واحد للاستراتيجية والتصميم والتقنية والنمو، يركّز على نتائج يمكنك قياسها وشراكة يمكنك الاعتماد عليها.",
  "Start a project": "ابدأ مشروعك",
  "Average MVP launch timeline": "متوسط مدة إطلاق المنتج الأولي (MVP)",
  "Strategy, Design, Technology, Growth": "الاستراتيجية، التصميم، التقنية، النمو",
  "Industries Served": "قطاعات نخدمها",
  "Milestones delivered on time": "مراحل سُلّمت في موعدها",
  "Websites, platforms, or CRMs launched": "مواقع ومنصات وأنظمة CRM أطلقناها",
  "Results-Driven Approach": "نهج يركّز على النتائج",
  "We focus on outcomes that matter: leads, sales, and measurable growth.": "نركّز على النتائج المهمة: العملاء المحتملون، والمبيعات، والنمو القابل للقياس.",
  "End-to-End Solutions": "حلول متكاملة من البداية إلى النهاية",
  "From strategy & development to marketing and support, we have got you covered.": "من الاستراتيجية والتطوير إلى التسويق والدعم، نتولى كل ما تحتاجه.",
  "Proven Expertise": "خبرة مثبتة",
  "Years of experience across industries with a track record of successful projects.": "سنوات من الخبرة في مختلف القطاعات وسجل حافل بالمشاريع الناجحة.",
  "Technology Agnostic": "لا نتقيّد بتقنية بعينها",
  "We choose the right tools, platforms, and stacks based on your business needs.": "نختار الأدوات والمنصات والتقنيات المناسبة بناءً على احتياجات عملك.",
  "AI & Automation Driven": "مدفوعون بالذكاء الاصطناعي والأتمتة",
  "We actively use AI, automation and modern workflows to improve efficiency, and speed.": "نوظّف الذكاء الاصطناعي والأتمتة وأساليب العمل الحديثة بفاعلية لرفع الكفاءة والسرعة.",
  "Responsive Collaboration": "تعاون سريع الاستجابة",
  "Clear communication, fast feedback, & hands-on support throughout the engagement.": "تواصل واضح، وملاحظات سريعة، ودعم عملي مباشر طوال فترة التعاون.",

  // ---- Service page: Our process (ServiceOurProcess) ----
  "Our process": "منهجية عملنا",
  "Transforming visions into reality by aligning goals with user needs": "نحوّل الرؤى إلى واقع بمواءمة الأهداف مع احتياجات المستخدمين",
  "Discover": "الاستكشاف",
  "We learn your goals, users and constraints through a focused discovery call and workshop.":
    "نتعرّف على أهدافك ومستخدميك والقيود التي تواجهك من خلال مكالمة استكشافية مركّزة وورشة عمل.",
  "Define": "التحديد",
  "We align business goals with user needs and agree scope, priorities and milestones.":
    "نوائم أهداف العمل مع احتياجات المستخدمين، ونتفق على النطاق والأولويات والمراحل الرئيسية.",
  "Design": "التصميم",
  "We map journeys and design the experience, validating ideas with you before we build.":
    "نرسم رحلات المستخدمين ونصمّم التجربة، ونتحقق من الأفكار معك قبل أن نبدأ البناء.",
  "Build & test": "البناء والاختبار",
  "We develop in short iterations with regular demos, testing quality at every step.":
    "نطوّر على دورات قصيرة مع عروض توضيحية منتظمة، ونختبر الجودة في كل خطوة.",
  "Launch & grow": "الإطلاق والنمو",
  "We launch, measure and keep improving, with support and growth built into the plan.":
    "نُطلق ونقيس ونواصل التحسين، مع دعم ونمو مدمجين في الخطة.",

  // ---- Service page: Key benefits (ServiceBenefits) ----
  "Our initiative": "مبادرتنا",
  "Key benefits and outcomes": "أبرز الفوائد والنتائج",
  "What {service} delivers for your business, from day one to long-term growth.":
    "ما تقدّمه خدمة {service} لأعمالك، من اليوم الأول وحتى النمو على المدى الطويل.",
  "Faster time to market": "وصول أسرع إلى السوق",
  "Validate your idea with real users in weeks, not months, by building only what matters first.":
    "اختبر فكرتك مع مستخدمين حقيقيين خلال أسابيع لا أشهر، ببناء ما يهم فعلًا أولًا.",
  "Lower risk, smarter spend": "مخاطر أقل وإنفاق أذكى",
  "Test your riskiest assumptions early so investment goes into features users actually want.":
    "اختبر أكثر افتراضاتك خطورة في وقت مبكر، ليذهب استثمارك إلى الميزات التي يريدها المستخدمون فعلًا.",
  "Practical AI built in": "ذكاء اصطناعي عملي مدمج",
  "Assistants, smart search and automation that solve real problems, not features for a pitch deck.":
    "مساعدون أذكياء وبحث ذكي وأتمتة تحل مشكلات حقيقية، لا ميزات تُضاف لعروض المستثمرين.",
  "Ready to scale": "جاهز للتوسع",
  "A clean, modern foundation that grows from first users to a full product without a rewrite.":
    "أساس حديث ونظيف ينمو من أوائل المستخدمين إلى منتج متكامل دون الحاجة إلى إعادة كتابته.",
  "Leaner operations": "عمليات أكثر كفاءة",
  "Automated workflows replace manual work, spreadsheets and repetitive admin.":
    "سير عمل مؤتمت يحل محل العمل اليدوي وجداول البيانات والمهام الإدارية المتكررة.",
  "Clearer decisions": "قرارات أوضح",
  "Connected data and dashboards give leaders a real-time view of the business.":
    "بيانات مترابطة ولوحات معلومات تمنح القادة رؤية فورية لسير الأعمال.",
  "Stronger digital presence": "حضور رقمي أقوى",
  "Consistent branding and social media that build trust and attract the right audience.":
    "هوية متسقة وحضور على وسائل التواصل الاجتماعي يبنيان الثقة ويجذبان الجمهور المناسب.",
  "A roadmap you can follow": "خارطة طريق قابلة للتنفيذ",
  "Practical, step-by-step plans aligned with your goals, budget and team.":
    "خطط عملية مرحلية تتماشى مع أهدافك وميزانيتك وفريقك.",
  "A predictable pipeline": "مسار مبيعات يمكن التنبؤ به",
  "Consistent outreach and qualified conversations instead of feast-or-famine sales.":
    "تواصل منتظم ومحادثات مؤهلة بدلًا من مبيعات متقلبة بين الوفرة والشُّح.",
  "Senior expertise, flexibly": "خبرة رفيعة بمرونة",
  "Experienced sales support without the cost and time of a full in-house hire.":
    "دعم مبيعات من ذوي الخبرة دون تكلفة التوظيف الداخلي بدوام كامل والوقت الذي يتطلبه.",
  "Aligned incentives": "مصالح متوافقة",
  "A retainer plus commission model means we're invested in the deals we help close.":
    "نموذج الاشتراك الشهري مع العمولة يعني أننا شركاء فعليون في الصفقات التي نساعد في إتمامها.",
  "Clear reporting": "تقارير واضحة",
  "Visibility into activity, leads and opportunities so you always know what's working.":
    "رؤية واضحة للأنشطة والعملاء المحتملين والفرص، لتعرف دائمًا ما الذي يحقق النتائج.",
  "Systems that fit your workflow": "أنظمة تناسب سير عملك",
  "Software shaped around how your team actually works, not a generic template.":
    "برمجيات مصمّمة حول طريقة عمل فريقك الفعلية، لا قالب عام جاهز.",
  "One source of truth": "مصدر موحّد للمعلومات",
  "CRMs, portals and dashboards that connect data across your business.":
    "أنظمة CRM وبوابات ولوحات معلومات تربط البيانات في جميع أنحاء شركتك.",
  "Better customer experience": "تجربة عملاء أفضل",
  "Fast, intuitive websites and portals that make it easy to buy from and work with you.":
    "مواقع وبوابات سريعة وسهلة الاستخدام تُسهّل على عملائك الشراء منك والتعامل معك.",
  "Built to grow": "مصمّم للنمو",
  "Scalable, secure platforms with integrations and support as your business evolves.":
    "منصات آمنة وقابلة للتوسع، مع التكاملات والدعم مع تطور أعمالك.",

  // ---- Service page: case studies slider (ServiceCaseSlider / CardSlider) ----
  "Case studies": "دراسات الحالة",
  "Selected projects.": "مشاريع مختارة.",
  "Featured work.": "أعمال مميزة.",
  "Projects where we brought {service} to life, from strategy to launch.": "مشاريع حوّلنا فيها {service} إلى واقع، من الاستراتيجية حتى الإطلاق.",
  "A selection of projects we have designed, built and delivered for our clients.": "مجموعة مختارة من المشاريع التي صمّمناها وبنيناها وسلّمناها لعملائنا.",
  "View case study": "عرض دراسة الحالة",
  "All case studies": "جميع دراسات الحالة",
  "Illustrative": "مثال توضيحي",

  // ---- Service page: FAQs and enquiry (ServiceDetail) ----
  "Everything you need to know.": "كل ما تحتاج إلى معرفته.",
  "{service} FAQs": "الأسئلة الشائعة حول {service}",
  "Let’s build what’s next": "لنبنِ معًا ما هو قادم",
  "Your Industry. Your Challenges. Our Expertise.": "قطاعك. تحدياتك. خبرتنا.",
  "Whether you’re modernizing an established business, building a new digital product or exploring the possibilities of AI, we’re here to help you take the next step.":
    "سواء كنت تعمل على تحديث أعمال قائمة، أو بناء منتج رقمي جديد، أو استكشاف إمكانات الذكاء الاصطناعي، نحن هنا لمساعدتك على اتخاذ الخطوة التالية.",
  "Let’s Discuss Your Project": "لنناقش مشروعك",
  "Tell us about your business and what you want to achieve. We’ll get back to you within one business day.":
    "أخبرنا عن أعمالك وما تريد تحقيقه، وسنعود إليك خلال يوم عمل واحد.",
  "Not Sure Yet": "لست متأكدًا بعد",

  // FAQ items shown on service pages (lib/faq.ts)
  "Do you only build software, or do you help with growth too?": "هل تقتصر خدماتكم على بناء البرمجيات، أم تساعدون في النمو أيضًا؟",
  "Both. Penaxis combines AI-powered product development with fractional sales and digital transformation support, so the systems we build actually get used.":
    "الأمران معًا. تجمع Penaxis بين تطوير المنتجات بالذكاء الاصطناعي ودعم المبيعات بدوام جزئي والتحول الرقمي، لتُستخدم الأنظمة التي نبنيها فعلًا.",
  "What technologies do you build with?": "ما التقنيات التي تبنون بها؟",
  "We pick the stack to fit the project, not the other way around - commonly React, Next.js, Node, Django, Flutter, and AI tooling, plus whatever your existing systems already run on.":
    "نختار التقنيات بما يناسب المشروع، لا العكس - وغالبًا ما تشمل React وNext.js وNode وDjango وFlutter وأدوات الذكاء الاصطناعي، إضافةً إلى ما تعمل عليه أنظمتك الحالية.",
  "Can you work with an existing codebase, or only build from scratch?": "هل يمكنكم العمل على شيفرة برمجية قائمة، أم تبنون من الصفر فقط؟",
  "Both. We regularly take over existing products - auditing the code first, then improving, extending, or migrating it rather than starting over unless that's genuinely the better path.":
    "الأمران معًا. نتولى باستمرار منتجات قائمة - نراجع الشيفرة أولًا، ثم نحسّنها أو نوسّعها أو ننقلها بدلًا من البدء من جديد، ما لم يكن ذلك هو الخيار الأفضل فعلًا.",
  "Do you handle design, or just development?": "هل تتولون التصميم أيضًا، أم التطوير فقط؟",
  "Both, under one roof. Our designers and engineers work side by side, so what you approve in design is what actually ships - no handoff gaps.":
    "الاثنان تحت سقف واحد. يعمل مصمّمونا ومهندسونا جنبًا إلى جنب، فما توافق عليه في التصميم هو ما يُسلَّم فعلًا - دون فجوات في التسليم بين الفرق.",
  'What do you mean by "AI-powered" development?': "ماذا تقصدون بالتطوير «المدعوم بالذكاء الاصطناعي»؟",
  "We use AI to speed up the parts of building software that are mechanical - scaffolding, boilerplate, testing - so our engineers spend their time on the decisions that actually need a human. It also shows up directly in some products, like AI assistants or smart search.":
    "نستخدم الذكاء الاصطناعي لتسريع الأجزاء الروتينية من بناء البرمجيات - كالهياكل الأولية والشيفرات المتكررة والاختبارات - ليكرّس مهندسونا وقتهم للقرارات التي تحتاج فعلًا إلى عنصر بشري. ويظهر أيضًا مباشرةً في بعض المنتجات، مثل المساعدين الأذكياء أو البحث الذكي.",
  "What's the typical timeline from idea to v1?": "ما المدة المعتادة من الفكرة إلى الإصدار الأول؟",
  "Most MVPs launch in about 5 business days. We scope tight, ship something real fast, and iterate from there based on what we learn.":
    "تُطلق معظم المنتجات الأولية (MVP) خلال نحو 5 أيام عمل. نحدد النطاق بدقة، ونسلّم منتجًا حقيقيًا بسرعة، ثم نطوّره بناءً على ما نتعلمه.",
  "Do you offer support after launch?": "هل تقدّمون الدعم بعد الإطلاق؟",
  "Yes. Every engagement includes a handover period, and most clients move into an ongoing support or retainer arrangement afterward so the product keeps improving post-launch.":
    "نعم. يتضمن كل تعاقد فترة تسليم، وينتقل معظم العملاء بعدها إلى ترتيب دعم مستمر أو اشتراك شهري ليواصل المنتج تحسّنه بعد الإطلاق.",
  "How do you communicate during a project?": "كيف يتم التواصل خلال المشروع؟",
  "Weekly check-ins at minimum, plus a shared channel for day-to-day questions. You'll always know what's shipped, what's in progress, and what's next.":
    "اجتماعات متابعة أسبوعية على الأقل، إضافةً إلى قناة مشتركة للأسئلة اليومية. ستعرف دائمًا ما تم تسليمه، وما هو قيد التنفيذ، وما الخطوة التالية.",
  "Who owns the code and IP once the project is done?": "لمن تعود ملكية الشيفرة البرمجية والملكية الفكرية بعد انتهاء المشروع؟",
  "You do. Once the final payment clears, full ownership of the code, designs, and any custom IP built for you transfers entirely to your business.":
    "تعود إليك. بمجرد سداد الدفعة النهائية، تنتقل الملكية الكاملة للشيفرة والتصاميم وأي ملكية فكرية طُوّرت خصيصًا لك إلى شركتك بالكامل.",
  "Do you only do fixed projects, or can we hire your team on retainer?": "هل تعملون على مشاريع محددة فقط، أم يمكننا التعاقد مع فريقكم باشتراك شهري؟",
  "Both. Some clients need a defined project with a clear end date; others keep our team on as a fractional extension of theirs for ongoing development, sales, or growth work.":
    "الأمران معًا. يحتاج بعض العملاء إلى مشروع محدد بتاريخ انتهاء واضح، بينما يحتفظ آخرون بفريقنا امتدادًا جزئيًا لفرقهم في أعمال التطوير أو المبيعات أو النمو المستمرة.",
  "How are payments structured?": "كيف تُنظَّم الدفعات؟",
  "Typically a milestone-based schedule tied to project phases, or a recurring monthly payment for retainer work - agreed upfront before any work starts, with no hidden fees.":
    "عادةً وفق جدول دفعات مرتبط بمراحل المشروع، أو دفعة شهرية متكررة لأعمال الاشتراك الشهري - يُتفق عليها مسبقًا قبل بدء أي عمل، دون أي رسوم خفية.",
  "How can AI help my business?": "كيف يمكن للذكاء الاصطناعي أن يساعد أعمالي؟",
  "AI is most useful where work is repetitive or slow: answering customer questions, qualifying leads, processing documents, searching your own knowledge and spotting patterns in your data. We start by finding where it saves real time or money, then build from there.":
    "يكون الذكاء الاصطناعي أكثر فائدة حيث يكون العمل متكررًا أو بطيئًا: الرد على أسئلة العملاء، وتأهيل العملاء المحتملين، ومعالجة المستندات، والبحث في معارف شركتك، واكتشاف الأنماط في بياناتك. نبدأ بتحديد المواضع التي يوفّر فيها وقتًا أو مالًا حقيقيًا، ثم نبني على ذلك.",
  "Can you add AI features to our existing software?": "هل يمكنكم إضافة ميزات الذكاء الاصطناعي إلى برمجياتنا الحالية؟",
  "Yes. We can connect AI assistants, smart search or automation to the systems you already use through integrations and APIs, without rebuilding everything from scratch.":
    "نعم. يمكننا ربط المساعدين الأذكياء أو البحث الذكي أو الأتمتة بالأنظمة التي تستخدمها حاليًا عبر التكاملات وواجهات API، دون إعادة بناء كل شيء من الصفر.",
};

export default services;
