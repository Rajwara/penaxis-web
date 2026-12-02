// Arabic: Paxi chatbot (components/chatbot/widget.ts).
// Keys are the exact English text rendered by the components; values are Arabic.
// {placeholders} are filled in by the widget. Service, industry, case-study and
// challenge names come from the other dictionaries (translated in data.ts).
const chatbot: Record<string, string> = {
  // Launcher, teaser, panel chrome
  "Dismiss": "إخفاء",
  "Chat with {bot}": "تحدّث مع {bot}",
  "{bot}. Say hi.": "{bot}. ألقِ التحية!",
  "{bot} chat": "محادثة {bot}",
  "AI assistant · {brand}": "مساعد بالذكاء الاصطناعي · {brand}",
  "Start a new conversation": "بدء محادثة جديدة",
  "Close chat": "إغلاق المحادثة",
  "Ask about services, pricing or our work…": "اسأل عن الخدمات أو الأسعار أو أعمالنا…",
  "Message": "الرسالة",
  "Send": "إرسال",
  "Please don't share sensitive data here.": "يُرجى عدم مشاركة أي بيانات حساسة هنا.",
  "Privacy": "الخصوصية",
  "Working in {industry}? See what we've built.": "هل تعمل في قطاع {industry}؟ اطّلع على ما أنجزناه.",
  "Questions about {service}? I can help.": "لديك أسئلة حول {service}؟ يسعدني مساعدتك.",
  "Hi, I'm {bot}! Need help finding the right service?": "مرحبًا، أنا {bot}! هل تحتاج إلى مساعدة في إيجاد الخدمة المناسبة؟",

  // Greetings and menu
  "Hi, I'm {bot}, the {brand} assistant.": "مرحبًا، أنا {bot}، مساعد {brand}.",
  "Working in **{industry}**? I can show what we've built and the challenges we help businesses like yours solve.":
    "هل تعمل في قطاع **{industry}**؟ يمكنني أن أعرض لك ما أنجزناه، والتحديات التي نساعد شركات مثل شركتك على حلّها.",
  "You're looking at **{service}**. I can explain what's included, show projects like it, or help you scope yours.":
    "أنت تتصفّح **{service}**. يمكنني أن أشرح لك ما تشمله، أو أعرض عليك مشاريع مشابهة، أو أساعدك في تحديد نطاق مشروعك.",
  "I can help you pick the right service, show work like yours, or start a quote. What brings you here?":
    "يمكنني مساعدتك في اختيار الخدمة المناسبة، أو أن أعرض عليك أعمالًا مشابهة لما تحتاجه، أو أن نبدأ معًا طلب عرض سعر. كيف يمكنني مساعدتك؟",
  "Help me choose a service": "ساعدني في اختيار خدمة",
  "Get a quote": "اطلب عرض سعر",
  "See similar work": "شاهد أعمالًا مشابهة",
  "Pricing and ways to work": "الأسعار وطرق التعاون",
  "Read our FAQs": "اطّلع على الأسئلة الشائعة",
  "Talk to a person": "تحدّث مع أحد أعضاء الفريق",
  "Common challenges": "التحديات الشائعة",
  "Show work in this industry": "اعرض أعمالًا في هذا القطاع",
  "Scope a project": "حدّد نطاق مشروعك",
  "What's included?": "ماذا تشمل؟",
  "Show similar work": "اعرض أعمالًا مشابهة",
  "Scope this with me": "لنحدّد النطاق معًا",
  "More options": "خيارات أخرى",
  "Sure. What would you like to do next? You can also type a question.": "بكل سرور. ماذا تودّ أن تفعل الآن؟ يمكنك أيضًا كتابة سؤالك.",
  "Welcome back. What would you like to do next?": "أهلًا بعودتك. ماذا تودّ أن تفعل الآن؟",
  "Hello! How can I help you today?": "أهلًا وسهلًا! كيف يمكنني مساعدتك اليوم؟",

  // Help me choose a service
  "Let's find the right fit. What are you trying to get done?": "لنجد الخيار الأنسب لك. ما الذي تسعى إلى تحقيقه؟",
  "Got it. Where are you today?": "فهمت. في أي مرحلة أنت الآن؟",
  "Which industry are you in? I'll pick examples that match.": "في أي قطاع تعمل؟ سأختار لك أمثلة تناسبه.",
  "Other / skip": "قطاع آخر / تخطٍّ",
  "No problem. The best first step is a short discovery call: we'll look at where you are and recommend the right service, with a real quote.":
    "لا مشكلة. أفضل خطوة أولى هي مكالمة تعريفية قصيرة: نتعرّف فيها على وضعك الحالي ونوصي بالخدمة المناسبة، مع عرض سعر فعلي.",
  "For that, I'd look at **{service}**. Since it's early, a **{offer}** with a clear scope is a low-risk first step.":
    "لهذا الهدف، أنصحك بالاطلاع على **{service}**. وبما أنك في مرحلة مبكرة، فإن **{offer}** بنطاق عمل واضح خطوة أولى منخفضة المخاطر.",
  "For that, I'd look at **{service}**. With something already in place, you can bring in our specialists through an **{offer}** or a defined project.":
    "لهذا الهدف، أنصحك بالاطلاع على **{service}**. وبما أن لديك شيئًا قائمًا بالفعل، يمكنك الاستعانة بمختصّينا من خلال **{offer}** أو عبر مشروع محدد النطاق.",
  "For that, I'd look at **{service}**. For a live product, **{offer}** gives you a dedicated team that grows with you.":
    "لهذا الهدف، أنصحك بالاطلاع على **{service}**. ولمنتج قائم بالفعل، يمنحك **{offer}** فريقًا مخصصًا ينمو معك.",
  "Projects like it:": "مشاريع مشابهة:",
  "Projects like it, with {industry} first:": "مشاريع مشابهة، بدءًا بقطاع {industry}:",
  "We don't have a public case study for that exact mix yet, but our team can walk you through similar builds on a call.":
    "لا تتوفر لدينا حتى الآن دراسة حالة منشورة لهذا المزيج تحديدًا، لكن يمكن لفريقنا أن يعرض عليك مشاريع مشابهة خلال مكالمة.",
  "Service": "الخدمة",
  "View the service": "عرض الخدمة",

  // What you need (chips) and the values shown in the brief
  "Build an MVP or SaaS product": "بناء منتج أولي (MVP) أو منتج SaaS",
  "Add AI agents, chatbots or voice": "إضافة وكلاء ذكاء اصطناعي أو روبوتات محادثة أو مساعدين صوتيين",
  "Automate workflows and processes": "أتمتة سير العمل والعمليات",
  "Dashboards, data and BI": "لوحات المعلومات والبيانات وذكاء الأعمال",
  "A website or online store": "موقع إلكتروني أو متجر إلكتروني",
  "A CRM, ERP or custom software": "نظام CRM أو ERP أو برمجيات مخصصة",
  "A mobile app": "تطبيق للهواتف المحمولة",
  "More leads and sales": "المزيد من العملاء المحتملين والمبيعات",
  "Social media, SEO and ads": "وسائل التواصل الاجتماعي وتحسين محركات البحث والإعلانات",
  "Not sure yet": "لست متأكدًا بعد",
  "New product / MVP": "منتج جديد / MVP",
  "AI agents & assistants": "وكلاء ومساعدون بالذكاء الاصطناعي",
  "Automation": "الأتمتة",
  "Data & dashboards": "البيانات ولوحات المعلومات",
  "Website / e-commerce": "موقع إلكتروني / تجارة إلكترونية",
  "CRM / ERP / custom software": "CRM / ERP / برمجيات مخصصة",
  "Mobile app": "تطبيق للهواتف المحمولة",
  "Sales & lead generation": "المبيعات واستقطاب العملاء المحتملين",
  "Marketing": "التسويق",
  "Not sure": "غير محدد بعد",
  "Just an idea": "مجرد فكرة",
  "Prototype or early version": "نموذج أولي أو إصدار مبكر",
  "Live product": "منتج قائم بالفعل",
  "As soon as possible": "في أقرب وقت ممكن",
  "In 1-3 months": "خلال 1-3 أشهر",
  "Later this year": "في وقت لاحق من هذا العام",
  "Just exploring": "أستكشف الخيارات فقط",

  // Work / case studies
  "What kind of work would you like to see?": "ما نوع الأعمال التي تودّ الاطلاع عليها؟",
  "I don't have a public example for that yet. Our team can walk you through similar builds on a call.":
    "لا يتوفر لديّ مثال منشور على ذلك حتى الآن. يمكن لفريقنا أن يعرض عليك مشاريع مشابهة خلال مكالمة.",
  "Here's some of our work:": "إليك بعضًا من أعمالنا:",
  "See all case studies": "عرض جميع دراسات الحالة",
  "Read case study": "اقرأ دراسة الحالة",
  "Illustrative · {industry}": "مثال توضيحي · {industry}",
  "Challenges we help {industry} businesses solve:": "تحديات نساعد الشركات في قطاع {industry} على حلّها:",
  "**{service}** covers:": "تشمل خدمة **{service}**:",
  "Here's what we do. Pick one to see what's included:": "هذه خدماتنا. اختر إحداها لمعرفة ما تشمله:",
  "See all services": "عرض جميع الخدمات",
  "We work with businesses across many industries. Which one is yours?": "نعمل مع شركات في قطاعات عديدة. ما قطاعك؟",
  "See all industries": "عرض جميع القطاعات",

  // Pricing and ways to work
  "Every project gets a real quote after a short discovery call, because cost depends on scope, integrations and data. You can work with us in three ways:":
    "يحصل كل مشروع على عرض سعر فعلي بعد مكالمة تعريفية قصيرة، لأن التكلفة تعتمد على نطاق العمل والتكاملات والبيانات. يمكنك العمل معنا بثلاث طرق:",
  "Project-based engagement": "التعاقد على أساس المشروع",
  "Hourly-based engagement": "التعاقد بنظام الساعات",
  "Team as a Service": "الفريق كخدمة",
  "Defined scope": "نطاق محدد",
  "Flexible": "مرن",
  "Dedicated team": "فريق مخصص",
  "Scope, milestones and deliverables agreed upfront.": "يُتّفق على النطاق والمراحل والمخرجات مسبقًا.",
  "Specialist expertise on demand, paid by the hour.": "خبرات متخصصة عند الطلب، بالدفع حسب الساعة.",
  "A dedicated team that works as an extension of yours.": "فريق مخصص يعمل امتدادًا لفريقك.",
  "Start here": "ابدأ من هنا",
  "Want a number for your project?": "هل تودّ معرفة تكلفة مشروعك؟",
  "Get a quote for my project": "أريد عرض سعر لمشروعي",

  // Talk to a person, links
  "Happy to connect you with the team.": "يسعدني أن أوصلك بفريقنا.",
  "Our team replies within one business day.": "يردّ فريقنا خلال يوم عمل واحد.",
  "Send a message": "أرسل رسالة",
  "Email {email}": "راسلنا على {email}",
  "Call {phone}": "اتصل بنا على {phone}",
  "Opening that for you now.": "جارٍ فتحه لك الآن.",
  "Taking you there now.": "سأنقلك إلى هناك الآن.",

  // Quote brief
  "Happy to help you get a quote. It takes about a minute, and you'll check everything before it's sent.":
    "يسعدني مساعدتك في الحصول على عرض سعر. يستغرق الأمر دقيقة تقريبًا، وستراجع كل التفاصيل قبل إرسالها.",
  "First, what do you need help with?": "أولًا، ما الذي تحتاج إلى المساعدة فيه؟",
  "Where are you today?": "في أي مرحلة أنت الآن؟",
  "When would you like to start?": "متى تودّ البدء؟",
  "In a sentence or two, what do you want to build or fix?": "في جملة أو جملتين، ما الذي تريد بناءه أو إصلاحه؟",
  "Thanks. What's your name?": "شكرًا لك. ما اسمك؟",
  "What's your work email? We'll send next steps there.": "ما بريدك الإلكتروني للعمل؟ سنرسل إليه الخطوات التالية.",
  "And which company are you with?": "وما اسم الشركة التي تعمل بها؟",
  "Describe your project…": "صِف مشروعك…",
  "Your name": "اسمك",
  "Company name": "اسم الشركة",
  "Skip this": "تخطَّ هذه الخطوة",
  "Cancel": "إلغاء",
  "Here's your brief. Check it, then send it to the team. By sending, you agree to our privacy policy.":
    "هذا ملخص طلبك. راجعه ثم أرسله إلى الفريق. بإرسال الطلب، فإنك توافق على سياسة الخصوصية لدينا.",
  "Need": "الاحتياج",
  "Industry": "القطاع",
  "Stage": "المرحلة",
  "Timeline": "الإطار الزمني",
  "Details": "التفاصيل",
  "Name": "الاسم",
  "Email": "البريد الإلكتروني",
  "Company": "الشركة",
  "Send to the {brand} team": "أرسل إلى فريق {brand}",
  "Start over": "البدء من جديد",
  "That doesn't look like an email address. Could you check it?": "يبدو أن هذا ليس عنوان بريد إلكتروني صحيحًا. هل يمكنك التحقق منه؟",
  "Sent! Thanks, {name}.": "تم الإرسال! شكرًا لك، {name}.",
  "Sorry, that didn't go through. You can email us at {email} or try again.": "عذرًا، لم يتم الإرسال. يمكنك مراسلتنا على {email} أو المحاولة مرة أخرى.",
  "Try again": "حاول مرة أخرى",

  // Typed questions
  "We're based in **Lahore, Pakistan** (head office) and **Dubai, UAE**, and work with clients worldwide.":
    "يقع مقرّنا الرئيسي في **لاهور، باكستان**، ولدينا مكتب في **دبي، الإمارات العربية المتحدة**، ونعمل مع عملاء حول العالم.",
  "Find our offices": "مواقع مكاتبنا",
  "You do. Once the final payment clears, full ownership of the code, designs and any custom IP transfers to your business.":
    "الملكية لك. بمجرد تسوية الدفعة النهائية، تنتقل الملكية الكاملة للشيفرة البرمجية والتصاميم وأي ملكية فكرية مخصصة إلى شركتك.",
  "We're always keen to meet good people. See our open roles on the careers page.":
    "يسعدنا دائمًا التعرّف على أصحاب الكفاءات. اطّلع على الوظائف المتاحة في صفحة الوظائف.",
  "See open roles": "عرض الوظائف المتاحة",
  "Questions about **{service}**?": "لديك أسئلة حول **{service}**؟",
  "I'm not sure about that one, but I can point you the right way. What would you like to do?":
    "لست متأكدًا من الإجابة عن هذا السؤال، لكن يمكنني توجيهك إلى المكان الصحيح. ماذا تودّ أن تفعل؟",
};

export default chatbot;
