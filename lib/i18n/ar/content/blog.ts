// Arabic long-form content (server only): Blog post bodies.
// Keys are the exact English text; values are Arabic.
const blog: Record<string, string> = {
  // ---- How to Validate a Startup Idea With a 5-Day MVP Sprint ----
  "The most expensive mistake a founder can make isn't building the wrong product - it's spending too long finding out. Every extra week spent polishing a feature nobody has validated is a week not spent learning whether the idea works at all.":
    "أكثر الأخطاء كلفةً التي قد يرتكبها المؤسس ليس بناء المنتج الخطأ، بل استغراق وقت طويل جدًا لاكتشاف ذلك. فكل أسبوع إضافي يُقضى في تحسين ميزة لم يتحقق منها أحد هو أسبوع ضائع كان يمكن أن تعرف فيه ما إذا كانت الفكرة تنجح أصلًا.",
  "Scope the smallest version that answers the real question":
    "حدّد أصغر نسخة تجيب عن السؤال الحقيقي",
  "A real MVP isn't a stripped-down version of the full product - it's the smallest thing you can put in front of a user that tests your riskiest assumption. Before any design or code work starts, we ask one question with the client: what's the single belief that, if wrong, kills this idea? Everything else gets cut until that question is the only thing left to answer.":
    "المنتج الأولي (MVP) الحقيقي ليس نسخة مجرّدة من المنتج الكامل، بل هو أصغر شيء يمكنك وضعه أمام المستخدم لاختبار أخطر افتراضاتك. وقبل أن يبدأ أي عمل في التصميم أو البرمجة، نطرح مع العميل سؤالًا واحدًا: ما القناعة الوحيدة التي إن ثبت خطؤها قضت على هذه الفكرة؟ ثم نستبعد كل ما عداها حتى لا يبقى أمامنا سوى الإجابة عن هذا السؤال.",
  "That discipline is what makes a five-day timeline realistic. It's not about working faster on the same scope - it's about refusing to build anything that doesn't move the validation forward.":
    "هذا الانضباط هو ما يجعل الإطار الزمني البالغ خمسة أيام واقعيًا. فالمسألة لا تتعلق بالعمل بسرعة أكبر على النطاق نفسه، بل برفض بناء أي شيء لا يدفع عملية التحقق إلى الأمام.",
  "What actually fits in five days":
    "ما الذي يمكن إنجازه فعلًا في خمسة أيام",
  "In practice, that's usually one core user flow, a real (not mocked) data model behind it, and just enough interface polish that a user's reaction reflects the idea and not the rough edges. We lean on AI-assisted development to compress the parts of the build that are mechanical - scaffolding, boilerplate, integrations - so the team's time goes into the handful of decisions that actually matter.":
    "عمليًا، يعني ذلك عادةً مسار استخدام أساسيًا واحدًا، ونموذج بيانات حقيقيًا (لا وهميًا) يدعمه، وقدرًا كافيًا من صقل الواجهة بحيث تعكس ردة فعل المستخدم الفكرةَ نفسها لا العيوب الشكلية. ونعتمد على التطوير بمساعدة الذكاء الاصطناعي لاختصار الأجزاء الآلية من البناء، كالهياكل الأساسية والشيفرات المتكررة وعمليات التكامل، ليُكرَّس وقت الفريق لعدد قليل من القرارات المهمة فعلًا.",
  "It's also why this works best as a sprint, not a drawn-out engagement: a small, focused team moving continuously for five days ships more coherent software than a larger team context-switching across a month.":
    "ولهذا أيضًا ينجح هذا النهج على أفضل وجه في صورة سباق قصير لا تعاقد مطوّل: ففريق صغير ومركّز يعمل دون انقطاع لخمسة أيام يطلق برمجيات أكثر تماسكًا من فريق أكبر يتنقّل بين المهام على مدى شهر.",
  "If you're sitting on an idea and trying to decide whether it deserves real investment, the fastest way to find out is usually to build the smallest version of it - not to keep debating it in a deck.":
    "إن كانت لديك فكرة وتحاول أن تقرر ما إذا كانت تستحق استثمارًا حقيقيًا، فإن أسرع طريقة لمعرفة ذلك عادةً هي بناء أصغر نسخة منها، لا الاستمرار في مناقشتها في عرض تقديمي.",

  // ---- Bespoke Software vs. Off-the-Shelf Tools: How to Choose ----
  "Almost every business starts with off-the-shelf software, and for good reason - it's cheap, it's fast to set up, and it covers the basics well. The decision to build something custom usually isn't about wanting bespoke software for its own sake. It's about the point where the tool you have starts shaping your process instead of supporting it.":
    "تبدأ كل الشركات تقريبًا بالبرمجيات الجاهزة، ولسبب وجيه: فهي منخفضة التكلفة وسريعة الإعداد وتغطي الأساسيات جيدًا. وقرار بناء حل مخصّص لا ينبع عادةً من الرغبة في برمجيات مخصّصة لذاتها، بل من اللحظة التي تبدأ فيها الأداة التي لديك بتشكيل عملياتك بدلًا من دعمها.",
  "The signs it's time to look at a custom build":
    "مؤشرات تدل على أن الوقت قد حان للتفكير في حل مخصّص",
  "The pattern we see most often across industries: a team has built a web of spreadsheets, automations, and workarounds just to make an off-the-shelf tool do something close to what the business actually needs. Each workaround looks small on its own, but together they become a second, unofficial system that someone has to maintain by hand - and that nobody fully understands.":
    "النمط الذي نراه أكثر من غيره في مختلف القطاعات: فريق بنى شبكة من جداول البيانات والأتمتة والحلول الالتفافية لمجرد أن يجعل أداة جاهزة تؤدي شيئًا قريبًا مما تحتاجه الشركة فعلًا. يبدو كل حل التفافي صغيرًا بمفرده، لكنها مجتمعةً تتحول إلى نظام ثانٍ غير رسمي يتعيّن على أحدهم صيانته يدويًا، ولا يفهمه أحد فهمًا كاملًا.",
  "Other common signals: paying for seats or modules you don't use just to get the one feature you do need, hitting a hard ceiling on customization, or finding that your core workflow is the exception the software wasn't built for.":
    "ومن المؤشرات الشائعة الأخرى: الدفع مقابل تراخيص مستخدمين أو وحدات لا تستخدمها لمجرد الحصول على الميزة الوحيدة التي تحتاجها، أو الاصطدام بسقف صارم لإمكانات التخصيص، أو اكتشاف أن سير عملك الأساسي هو الاستثناء الذي لم تُصمَّم البرمجية من أجله.",
  "Bespoke isn't automatically the right answer":
    "الحل المخصّص ليس الإجابة الصحيحة تلقائيًا",
  "Custom software is an investment, and it only pays off when the process being built is actually core to how the business creates value. If the workflow in question is generic - invoicing, basic scheduling, standard support tickets - an off-the-shelf tool will almost always be the more sensible choice, custom or not.":
    "البرمجيات المخصّصة استثمار، ولا تؤتي ثمارها إلا عندما تكون العملية التي تُبنى من أجلها جوهرية فعلًا في الطريقة التي تحقق بها الشركة قيمتها. فإذا كان سير العمل المعني عامًّا، كالفوترة أو الجدولة الأساسية أو تذاكر الدعم المعتادة، فستكون الأداة الجاهزة في جميع الحالات تقريبًا الخيار الأكثر منطقية، مخصّصًا كان البديل أم لا.",
  "The honest version of this conversation, which is the one we have with every client before scoping anything, starts with mapping the real workflow end to end and being clear about which parts are genuinely differentiated and which parts are just operations. That's what decides the build, not a preference for custom software in general.":
    "النسخة الصادقة من هذا النقاش، وهي التي نجريها مع كل عميل قبل تحديد نطاق أي عمل، تبدأ برسم سير العمل الحقيقي من بدايته إلى نهايته، وتحديد الأجزاء المميِّزة فعلًا بوضوح والأجزاء التي لا تعدو كونها عمليات تشغيلية. هذا ما يحسم قرار البناء، لا تفضيل البرمجيات المخصّصة بشكل عام.",

  // ---- What We've Learned Shipping 50+ Products ----
  "After enough projects, the specific industry or feature set starts to matter less than you'd think when it comes to predicting whether a build stays on track. The patterns that separate a smooth delivery from a drifting one are remarkably consistent, and most of them have nothing to do with how good the engineers are.":
    "بعد عدد كافٍ من المشاريع، يصبح القطاع المحدد أو مجموعة الميزات أقل أهمية مما تظن عند التنبؤ بما إذا كان المشروع سيبقى على المسار الصحيح. فالأنماط التي تفصل بين تسليم سلس وآخر ينحرف عن مساره متسقة إلى حد لافت، ومعظمها لا علاقة له بمدى كفاءة المهندسين.",
  "Scope creep is a communication failure, not a client problem":
    "تضخّم النطاق إخفاق في التواصل، لا مشكلة في العميل",
  "Every project that's drifted that we've been part of has one thing in common: a decision got made in a conversation that never made it back into the written scope. Not because anyone was being difficult - because it felt too small to formalize at the time. The fix isn't stricter contracts, it's writing decisions down the same day they're made, in plain language the client actually reads.":
    "كل مشروع شاركنا فيه وانحرف عن مساره يشترك في أمر واحد: قرار اتُّخذ في نقاش ولم يُدرَج قط في النطاق المكتوب. ليس لأن أحدًا كان متعنّتًا، بل لأنه بدا آنذاك أصغر من أن يُوثَّق رسميًا. والحل ليس عقودًا أكثر صرامة، بل تدوين القرارات في اليوم نفسه الذي تُتخذ فيه، بلغة واضحة يقرؤها العميل فعلًا.",
  "The best engineers ask about business goals before touching the editor":
    "أفضل المهندسين يسألون عن أهداف العمل قبل أن يكتبوا سطرًا واحدًا",
  "A feature built to the literal spec and a feature built to the actual goal behind the spec can look identical in a planning doc and be completely different in practice. The habit we push hardest on internally is for engineers to understand why a feature matters before they start building it - because that's what lets them flag a better, cheaper, or faster approach before the work is already done.":
    "قد تبدو الميزة المبنية وفق المواصفات الحرفية والميزة المبنية وفق الهدف الفعلي من تلك المواصفات متطابقتين في وثيقة التخطيط، بينما تختلفان تمامًا في الواقع. والعادة التي نحرص عليها داخليًا أكثر من غيرها هي أن يفهم المهندسون سبب أهمية الميزة قبل البدء في بنائها، لأن هذا ما يتيح لهم اقتراح نهج أفضل أو أقل تكلفة أو أسرع قبل أن يكون العمل قد أُنجز بالفعل.",
  "None of this is complicated advice. It's just consistently hard to do under deadline pressure, which is exactly why so few teams actually do it well.":
    "لا شيء من هذا نصيحة معقدة، لكن الالتزام به باستمرار تحت ضغط المواعيد النهائية صعب، وهذا تحديدًا سبب قلة الفرق التي تتقنه فعلًا.",

  // ---- Turning Case Studies Into Pipeline ----
  "Most case studies are written once, published, and then forgotten - a single page that occasionally gets a visit from someone who was already close to buying. That's a huge amount of real proof sitting idle. A case study's actual job is to do the convincing for you in every channel where a prospect might encounter it, not just the one page it lives on.":
    "تُكتب معظم دراسات الحالة مرة واحدة، وتُنشر، ثم تُنسى: صفحة واحدة يزورها أحيانًا شخص كان أصلًا على وشك الشراء. وهذا قدر هائل من الأدلة الحقيقية المهمَلة. فالمهمة الفعلية لدراسة الحالة هي أن تتولى الإقناع نيابةً عنك في كل قناة قد يصادفها فيها عميل محتمل، لا في الصفحة الوحيدة التي توجد عليها فحسب.",
  "Write it backwards from the objection it needs to overcome":
    "اكتبها انطلاقًا من الاعتراض الذي يجب أن تتغلب عليه",
  "The strongest case studies aren't written chronologically. They're written starting from the specific doubt a prospect has - can this team handle our industry's compliance requirements, can they move fast enough, will this actually integrate with what we already have - and then structured to answer that doubt directly, with the project as the evidence.":
    "أقوى دراسات الحالة لا تُكتب بترتيب زمني، بل تنطلق من الشك المحدد لدى العميل المحتمل: هل يستطيع هذا الفريق تلبية متطلبات الامتثال في قطاعنا؟ هل يمكنه التحرك بالسرعة الكافية؟ هل سيتكامل هذا فعلًا مع ما لدينا؟ ثم تُبنى للإجابة عن هذا الشك مباشرةً، ويكون المشروع هو الدليل.",
  "One case study, five pieces of content":
    "دراسة حالة واحدة، خمسة محتويات",
  "A well-built case study should be able to become a sales deck slide, a LinkedIn post from the founder, an answer in a discovery call, a line in a proposal, and a page on the site - without rewriting it each time. That reuse is what actually moves it from \"nice portfolio piece\" to pipeline-generating asset.":
    "ينبغي أن تتحول دراسة الحالة المُحكمة إلى شريحة في عرض المبيعات، ومنشور على LinkedIn من المؤسس، وإجابة في مكالمة استكشافية، وسطر في عرض أسعار، وصفحة على الموقع، دون إعادة كتابتها في كل مرة. وإعادة الاستخدام هذه هي ما ينقلها فعلًا من \"قطعة جميلة في ملف الأعمال\" إلى أصل يولّد فرص المبيعات.",
  "If you're sitting on strong delivered work that hasn't been turned into a case study yet, that's usually the highest-leverage content gap to close first - it's proof you already have, just not yet in a form that sells.":
    "إن كانت لديك أعمال قوية مُنجزة لم تتحول بعد إلى دراسة حالة، فهذه عادةً أعلى فجوات المحتوى أثرًا وأولاها بالسد: إنها دليل تملكه بالفعل، لكنه لم يتخذ بعد شكلًا يبيع.",

  // ---- How Software Teams Stay Up to Date ----
  "The pace of new tools and frameworks in software right now makes it easy to feel like you're always behind. The teams that actually stay current aren't the ones trying every new release - they're the ones with a clear filter for what's worth their attention and what isn't.":
    "وتيرة ظهور الأدوات وأطر العمل الجديدة في عالم البرمجيات اليوم تجعل من السهل أن تشعر بأنك متأخر دائمًا. والفرق التي تواكب المستجدات فعلًا ليست تلك التي تجرّب كل إصدار جديد، بل تلك التي تملك معيارًا واضحًا لما يستحق اهتمامها وما لا يستحقه.",
  "Adopt for a real problem, not for the resume line":
    "تبنَّ الأداة لحل مشكلة حقيقية، لا لإضافة سطر إلى سيرتك الذاتية",
  "Our rule internally is simple: a new tool earns a place on a client project when it solves a problem we're actually hitting, not because it's trending. That keeps the stack boring in the right places - the parts that need to be stable - and current where it actually moves delivery forward, like AI-assisted coding, which has measurably cut the time it takes us to turn a validated idea into a working build.":
    "قاعدتنا الداخلية بسيطة: تستحق الأداة الجديدة مكانًا في مشروع العميل عندما تحل مشكلة نواجهها فعلًا، لا لأنها رائجة. وهذا يُبقي مجموعة التقنيات تقليدية في المواضع الصحيحة، أي الأجزاء التي يجب أن تكون مستقرة، وحديثة حيث تدفع التسليم إلى الأمام فعلًا، مثل البرمجة بمساعدة الذكاء الاصطناعي التي اختصرت بشكل ملموس الوقت الذي نحتاجه لتحويل فكرة تم التحقق منها إلى نسخة عاملة.",
  "Build in time to evaluate, separate from client work":
    "خصّص وقتًا للتقييم بمعزل عن أعمال العملاء",
  "The teams that fall behind are usually the ones with zero slack to explore anything - every hour is billed to a client deliverable, so nothing new ever gets a fair evaluation. We protect a small, recurring block of time explicitly for the team to try new tools against real (but non-critical) problems, so that by the time something is genuinely useful, we already know how it behaves.":
    "الفرق التي تتخلف عن الركب هي عادةً تلك التي لا تملك أي هامش لاستكشاف شيء: فكل ساعة تُحتسب على مُخرَج لعميل، فلا يحظى أي جديد بتقييم منصف. ونحن نحمي فترة زمنية صغيرة ومتكررة مخصّصة صراحةً لكي يجرّب الفريق أدوات جديدة على مشكلات حقيقية (لكنها غير حرجة)، بحيث نكون قد عرفنا سلوك الأداة بالفعل حين تصبح مفيدة حقًا.",
  "Staying current isn't about knowing the most tools. It's about having already done the filtering by the time a client needs an answer.":
    "مواكبة المستجدات لا تعني معرفة أكبر عدد من الأدوات، بل أن تكون قد أنجزت عملية الفرز مسبقًا حين يحتاج العميل إلى إجابة.",

  // ---- CRM Migration Checklist ----
  "A spreadsheet CRM doesn't fail loudly. It fails quietly - a lead falls through a tab nobody checks, two reps work the same contact without knowing it, a note from a call three months ago never makes it into the record. By the time the business feels the pain clearly enough to act, there's usually a surprising amount of data riding on a system nobody fully trusts anymore.":
    "نظام CRM القائم على جداول البيانات لا ينهار بصخب، بل يتعطل بصمت: عميل محتمل يضيع في تبويب لا يراجعه أحد، ومندوبا مبيعات يتواصلان مع جهة الاتصال نفسها دون علم أحدهما بالآخر، وملاحظة من مكالمة قبل ثلاثة أشهر لا تصل إلى السجل أبدًا. وحين تشعر الشركة بالمشكلة بوضوح يكفي للتحرك، يكون عادةً قدر مفاجئ من البيانات معلّقًا على نظام لم يعد أحد يثق به تمامًا.",
  "Before: audit what you actually have":
    "قبل النقل: راجع ما لديك فعلًا",
  "The step most migrations skip is a proper audit of the existing data - duplicate contacts, inconsistent field names across different team members' copies, notes buried in free-text fields that need to become structured data. Skipping this step is how a clean new CRM ends up just as messy as the old one, six months later.":
    "الخطوة التي تتجاوزها معظم عمليات النقل هي التدقيق السليم في البيانات الحالية: جهات اتصال مكررة، وأسماء حقول غير متسقة بين النسخ المختلفة لدى أعضاء الفريق، وملاحظات مدفونة في حقول نصية حرة يجب أن تتحول إلى بيانات منظمة. وتجاوز هذه الخطوة هو ما يجعل نظام CRM الجديد النظيف فوضويًا مثل القديم تمامًا بعد ستة أشهر.",
  "During: migrate in stages, not all at once":
    "أثناء النقل: انقل على مراحل، لا دفعة واحدة",
  "We run migrations in stages: contacts and companies first, verified against the original source, then deal history, then automations and integrations last - once the team has already started trusting the new system with live data. A single big-bang cutover is where most of the horror stories come from.":
    "ننفّذ عمليات النقل على مراحل: جهات الاتصال والشركات أولًا مع التحقق منها مقابل المصدر الأصلي، ثم سجل الصفقات، ثم الأتمتة وعمليات التكامل في النهاية، بعد أن يكون الفريق قد بدأ يثق بالنظام الجديد في التعامل مع البيانات الحية. فالتحويل الشامل دفعة واحدة هو مصدر معظم القصص المأساوية.",
  "After: give the team a reason to actually use it":
    "بعد النقل: امنح الفريق سببًا لاستخدامه فعلًا",
  "A migration only succeeds if the team adopts the new system, and adoption usually comes down to whether it's actually faster for their daily work than the old habit was - not whether it has more features. That's the part worth spending the most design time on, and it's the part that gets rushed most often.":
    "لا تنجح عملية النقل إلا إذا تبنّى الفريق النظام الجديد، ويتوقف التبنّي عادةً على ما إذا كان النظام أسرع فعلًا في عملهم اليومي من العادة القديمة، لا على ما إذا كان يضم ميزات أكثر. وهذا هو الجزء الذي يستحق أكبر قدر من وقت التصميم، وهو أيضًا الجزء الذي يُستعجَل فيه أكثر من غيره.",
};

export default blog;
