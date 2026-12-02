import type { SubServiceContent } from "./types";

// Sub-service pages under /services/digital-transformation. DRAFT COPY - review before launch.
const digitalTransformation: SubServiceContent[] = [
  {
    slug: "ai-workflow-automation",
    title: "AI & Workflow Automation",
    short:
      "Automating repetitive, manual work across your business with practical AI and connected workflows, from document processing and ticket triage to order entry, follow-ups and after-hours enquiries.",
    benefits: [
      { title: "Less manual admin", text: "Repetitive tasks such as data entry, document handling and follow-ups run automatically, freeing your team for higher-value work." },
      { title: "Faster response times", text: "AI agents and automated routing handle enquiries, orders and tickets as they arrive, including outside working hours." },
      { title: "Fewer errors and rework", text: "Consistent, rule-based workflows reduce the copy-and-paste mistakes and missed steps that come with manual processes." },
      { title: "People stay in control", text: "Clear review points and hand-offs let your team check, approve or take over whenever a task needs human judgement." },
    ],
    faqs: [
      {
        q: "Which processes are worth automating first?",
        a: "Usually the ones that are repetitive, high-volume and rule-based, such as data entry, document handling, enquiry routing and follow-ups. We map your current workflows first, then prioritise where automation saves the most time with the least disruption.",
      },
      {
        q: "Will automation replace our team?",
        a: "No. The aim is to take repetitive admin off your team's plate so they can focus on customers, decisions and exceptions. We build in review steps so people can approve or take over whenever judgement is needed.",
      },
      {
        q: "Can automation work with the tools we already use?",
        a: "Yes. We connect workflows to your existing CRM, email, messaging, accounting and business platforms through integrations and APIs, rather than asking you to replace them.",
      },
      {
        q: "What happens when the AI gets something wrong?",
        a: "We design for it. Workflows include validation checks and clear hand-offs to a person, and we test against your real cases before go-live so issues are caught early.",
      },
    ],
  },
  {
    slug: "business-process-consulting",
    title: "Business Process Consulting",
    short:
      "Reviewing how your business really operates: mapping workflows, pinpointing bottlenecks and recommending practical improvements, so the systems and automation you invest in are built around better processes.",
    benefits: [
      { title: "A clear operational picture", text: "Documented workflows show who does what, where handovers happen and where time, money or information gets lost." },
      { title: "Priorities you can act on", text: "Recommendations are ranked by impact and effort, so you know which improvements to tackle first and why." },
      { title: "Systems that fit", text: "Software, ERP and CRM decisions are based on agreed processes, not guesswork or a vendor's default setup." },
      { title: "Changes that stick", text: "Involving the people who do the work means improvements are practical, well understood and more likely to be adopted." },
    ],
    faqs: [
      {
        q: "What does a process consulting engagement involve?",
        a: "We start with a business audit and discovery phase: speaking with your team, mapping current workflows and reviewing the tools you use. We then document what we find and recommend practical improvements, often as a step-by-step roadmap.",
      },
      {
        q: "Do we need consulting before building new software?",
        a: "Not always, but it helps. Understanding your processes first means any ERP, CRM or custom system is shaped around how your business should work, rather than digitising existing inefficiencies.",
      },
      {
        q: "Can you also implement the recommendations?",
        a: "Yes. We can carry recommendations through into workflow automation, systems integration or custom software, so the team that understood the problem also helps deliver the solution.",
      },
      {
        q: "How involved does our team need to be?",
        a: "We need access to the people who run the processes day to day, mainly for interviews and working sessions early on. We plan around your schedule and agree a single point of contact on your side for decisions.",
      },
    ],
  },
  {
    slug: "data-business-intelligence",
    title: "Data & Business Intelligence",
    short:
      "Turning scattered business data into clear dashboards and reports, connecting your systems so leaders can track performance, spot trends and make better-informed decisions without chasing spreadsheets.",
    benefits: [
      { title: "One view of performance", text: "Data from sales, operations and finance systems comes together in dashboards your whole team can read and trust." },
      { title: "Less manual reporting", text: "Reports refresh from connected sources instead of being rebuilt by hand in spreadsheets every reporting cycle." },
      { title: "Metrics that matter", text: "KPIs are defined with your team, so dashboards track what actually drives the business, not just what is easy to measure." },
      { title: "Earlier warning signs", text: "Trends, exceptions and shifts in performance become visible sooner, giving you time to act before small issues grow." },
    ],
    faqs: [
      {
        q: "Which tools do you use for dashboards and reporting?",
        a: "We often work with Power BI, and we also build custom dashboards into web platforms and portals when reporting needs to sit alongside day-to-day operations. We recommend whatever fits your data, team and existing tools.",
      },
      {
        q: "Our data is spread across several systems. Can you bring it together?",
        a: "Yes. Connecting sources such as your CRM, ERP, accounting and operational tools is usually the first step. We then clean and structure the data so figures stay consistent across every report.",
      },
      {
        q: "What if our data quality isn't great?",
        a: "That's common, and it's better to find out early. We review your data during discovery, flag gaps and inconsistencies, and recommend practical fixes, including changes to how data is captured in the first place.",
      },
      {
        q: "Can you go beyond dashboards into forecasting?",
        a: "Yes, where the data supports it. Penaxis has delivered analytics and demand forecasting work, and we'll advise honestly on what your data can realistically support before anything is built.",
      },
    ],
  },
  {
    slug: "systems-api-integration",
    title: "Systems & API Integration",
    short:
      "Connecting your CRM, ERP, accounting, payment, booking and communication platforms through reliable APIs and integrations, so information flows between systems automatically instead of being re-entered by hand.",
    benefits: [
      { title: "No more double entry", text: "Orders, customers and records sync between systems automatically, removing repetitive re-keying and the mistakes it causes." },
      { title: "Consistent data everywhere", text: "Every connected platform works from the same up-to-date information, so teams stop reconciling conflicting versions." },
      { title: "Keep the tools you know", text: "We integrate the systems your team already relies on, rather than forcing a costly switch to new software." },
      { title: "Integrations built to last", text: "Monitoring, error handling and clear documentation keep connections reliable as volumes grow and platforms change." },
    ],
    faqs: [
      {
        q: "Which systems can you integrate?",
        a: "Most platforms that offer an API, including CRMs, ERPs, accounting software, payment gateways, booking systems, e-commerce channels and messaging tools. For systems without one, we look at alternatives such as structured file imports and exports.",
      },
      {
        q: "Do we need to replace our existing software?",
        a: "Usually not. Integration lets your current systems work together, and we only recommend replacing a tool when it genuinely can't support what your business needs.",
      },
      {
        q: "What happens if an integration fails?",
        a: "We build in error handling, retries and alerts, so failed syncs are flagged rather than silently lost. Logs and documentation make it straightforward to see what happened and put it right.",
      },
      {
        q: "Can you build an API for our own platform?",
        a: "Yes. We design and build APIs that give partners, apps or internal tools secure access to your platform's data, with authentication and access controls in place from the start.",
      },
    ],
  },
];

export default digitalTransformation;
