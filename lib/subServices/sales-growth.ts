import type { SubServiceContent } from "./types";

// Sub-service pages under /services/sales-growth. DRAFT COPY - review before launch.
const salesGrowth: SubServiceContent[] = [
  {
    slug: "fractional-sales-lead-generation",
    title: "Fractional Sales & Lead Generation",
    short:
      "Experienced sales and business development support that finds the right prospects, starts qualified conversations and books meetings, so your pipeline keeps moving without the cost of a full in-house sales hire.",
    benefits: [
      { title: "Qualified meetings, not lists", text: "We research, contact and qualify prospects, so your team spends its time on conversations that are worth having." },
      { title: "Outreach that sounds human", text: "Targeted, personalised messaging across email, LinkedIn and other relevant channels, written around your offer and ideal buyer." },
      { title: "Your CRM, kept current", text: "Every lead, reply and follow-up is logged in your CRM, whether you use HubSpot, Salesforce or Pipedrive." },
      { title: "Rewarded on results", text: "A monthly retainer plus commission on the opportunities we help generate and close keeps our focus firmly on revenue." },
    ],
    faqs: [
      {
        q: "What does a fractional sales team actually do for us?",
        a: "We handle the front end of your sales process: defining your ideal customer, building prospect lists, running outreach, qualifying replies, following up and booking meetings. Your team can take the conversations from there, or we can support opportunities further through the sales process.",
      },
      {
        q: "How is this different from hiring a sales rep?",
        a: "You get an experienced team and established sales tools without the time and cost of recruiting, onboarding and managing a full-time hire. The engagement can also be adjusted as your priorities change.",
      },
      {
        q: "How is the engagement priced?",
        a: "Clients engage us on a monthly retainer, with an additional commission linked to the sales opportunities we help generate and close. We agree the scope and commission terms with you before any outreach starts.",
      },
      {
        q: "Can you manage our sales on Upwork?",
        a: "Yes. Upwork Sales Management is one of our engagement options: we manage your presence and bidding on the platform, from finding relevant projects to writing proposals and following up with prospective clients.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short:
      "Planning, creating and managing social media content that builds a consistent brand presence, engages the right audience and supports your wider sales and marketing goals.",
    benefits: [
      { title: "A consistent brand voice", text: "A clear content plan and visual direction, so every post looks and sounds like it comes from your business." },
      { title: "Content with a purpose", text: "Posts planned around your audience, offers and sales priorities, rather than filling a calendar for the sake of it." },
      { title: "The right platforms", text: "Effort focused where your buyers actually spend time, from LinkedIn for B2B audiences to Instagram for consumer brands." },
      { title: "Engagement you can measure", text: "Regular reporting on reach, engagement and enquiries shows which content is working and what to change next." },
    ],
    faqs: [
      {
        q: "Which social media platforms do you manage?",
        a: "We work across the major platforms, including LinkedIn, Instagram and Facebook. We recommend where to focus based on your audience and goals, rather than trying to be everywhere at once.",
      },
      {
        q: "Do you create the content, or just schedule it?",
        a: "We handle the full process: strategy, content planning, copywriting, design, publishing and community engagement. We agree an approval step with you, so nothing goes live without your sign-off.",
      },
      {
        q: "Can social media generate leads, not just followers?",
        a: "Yes, when it is planned that way. We align content with your offers and sales process, and can combine organic activity with paid social campaigns through our Performance Marketing service.",
      },
      {
        q: "How do you measure the success of social media work?",
        a: "We agree the metrics that matter to your business at the start, such as reach, engagement, profile visits or enquiries, and report on them regularly with clear recommendations for the next period.",
      },
    ],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short:
      "Planning, running and optimising paid campaigns across search and social, with clear tracking from first click to qualified lead or sale, so your advertising spend is tied to measurable business outcomes.",
    benefits: [
      { title: "Spend tied to outcomes", text: "Campaigns built around leads, sales or bookings rather than clicks, so every budget decision links back to business results." },
      { title: "Tracking you can trust", text: "Conversion tracking and analytics set up properly from the start, so results are measured accurately across every channel." },
      { title: "Continuous optimisation", text: "Ongoing testing of audiences, creative, keywords and landing pages to improve performance throughout the life of each campaign." },
      { title: "Clear budget visibility", text: "Regular reporting on spend, results and cost per lead, so you always know where your budget is going and why." },
    ],
    faqs: [
      {
        q: "Which advertising platforms do you work with?",
        a: "We run campaigns on the platforms that suit your audience, including Google Ads, Meta (Facebook and Instagram) and LinkedIn Ads. We recommend a channel mix based on your goals and budget.",
      },
      {
        q: "How much should we spend on advertising?",
        a: "It depends on your market, your goals and the cost of reaching your audience. We recommend a starting budget after reviewing your situation, then adjust it based on what the data shows.",
      },
      {
        q: "Can you improve our landing pages as well as the ads?",
        a: "Yes. Ads can only perform as well as the page they lead to, so we review landing pages as part of the work and can build or improve them with our web development team.",
      },
      {
        q: "How soon will we see results from paid campaigns?",
        a: "Campaigns start gathering data as soon as they go live, but meaningful optimisation takes time and testing. We set realistic expectations upfront and report progress at every stage, rather than promising specific numbers.",
      },
    ],
  },
  {
    slug: "seo-aeo-geo",
    title: "SEO, AEO & GEO",
    short:
      "Improving how your business is found in search engines, answer engines and AI assistants, through technical SEO, useful content and clear, structured information that both people and machines can understand.",
    benefits: [
      { title: "Found in search and AI", text: "One joined-up approach to your visibility in search results, featured answers and the responses of AI assistants." },
      { title: "A technically sound website", text: "Improvements to speed, site structure, indexing and structured data, so search engines and AI tools can read your content." },
      { title: "Content that answers questions", text: "Clear, well-organised pages that answer your buyers' real questions, making your content easier to find, quote and cite." },
      { title: "Visibility that keeps working", text: "Organic visibility that builds over time and reduces your reliance on paid advertising for every new enquiry." },
    ],
    faqs: [
      {
        q: "What is the difference between SEO, AEO and GEO?",
        a: "SEO (search engine optimisation) improves how your website ranks in search engines such as Google. AEO (answer engine optimisation) helps your content appear as direct answers, such as featured snippets. GEO (generative engine optimisation) improves how your business is understood and referenced in the answers of AI assistants such as ChatGPT, Gemini and Perplexity.",
      },
      {
        q: "Can you guarantee first-page rankings or mentions in AI answers?",
        a: "No one can honestly guarantee that, because search engines and AI assistants control their own results. What we can do is improve the factors you control, such as site structure, content and authority signals, and report clearly on how your visibility changes.",
      },
      {
        q: "How long does SEO take to work?",
        a: "SEO is a long-term investment, and results build gradually as search engines and AI tools reassess your site. We prioritise technical fixes first, then build content and authority steadily over time.",
      },
      {
        q: "Do you offer local SEO?",
        a: "Yes. For businesses that serve specific areas, we optimise your Google Business Profile, location pages and local listings, so you are easier to find when nearby customers search.",
      },
    ],
  },
];

export default salesGrowth;
