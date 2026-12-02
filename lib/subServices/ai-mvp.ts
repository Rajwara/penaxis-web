import type { SubServiceContent } from "./types";

// Sub-service pages under /services/ai-mvp. DRAFT COPY - review before launch.
const aiMvp: SubServiceContent[] = [
  {
    slug: "saas-mvp-development",
    title: "SaaS & MVP Development",
    short:
      "Turning product ideas into launch-ready SaaS platforms and MVPs, scoped around the features that matter most so you can put a real product in front of users and learn quickly.",
    benefits: [
      { title: "Scoped around what matters", text: "Discovery defines the problem, users and core features first, so the build focuses on what you need to validate." },
      { title: "Real users, real feedback", text: "A working product in users' hands gives you evidence to guide the next round of decisions, not guesswork." },
      { title: "SaaS-ready foundations", text: "Accounts, roles, subscriptions and payments are planned into the foundation rather than retrofitted after launch." },
      { title: "Room to grow", text: "A clean, modern codebase that can be extended feature by feature as your product and customer base develop." },
    ],
    faqs: [
      {
        q: "What does an MVP from Penaxis include?",
        a: "The core features needed to test your idea with real users, delivered as a working product rather than a mock-up. We agree the scope together during discovery, so you know exactly what is in the first release and what comes later.",
      },
      {
        q: "How quickly can we launch?",
        a: "Most MVPs launch in about 5 business days. We scope tight, ship something real fast, and iterate from there based on what we learn.",
      },
      {
        q: "Can the MVP grow into a full SaaS product?",
        a: "Yes. We build on a modern, scalable stack, so the MVP becomes the foundation of your product and can be extended without starting again from scratch.",
      },
      {
        q: "Can you handle payments and subscriptions?",
        a: "Yes. We integrate payment platforms such as Stripe and connect the other services a SaaS product typically needs, from authentication to email and analytics.",
      },
    ],
  },
  {
    slug: "llm-rag-solutions",
    title: "LLM & RAG Solutions",
    short:
      "Putting large language models to work on your own documents and data, with retrieval-augmented generation that grounds answers in your content so teams and customers get relevant, traceable responses.",
    benefits: [
      { title: "Answers from your content", text: "Retrieval connects the model to your documents, policies and records, so responses reflect your business rather than generic knowledge." },
      { title: "Traceable, checkable responses", text: "Answers can point back to the source material they draw on, making them easier for people to verify." },
      { title: "Knowledge that stays current", text: "Update the underlying documents and the system draws on the new content, without retraining a model." },
      { title: "Private by design", text: "We limit what is sent to AI models and agree data-handling rules with you before anything goes live." },
    ],
    faqs: [
      {
        q: "What is RAG and why does it matter?",
        a: "Retrieval-augmented generation finds the most relevant passages in your own content and gives them to the language model before it answers. It keeps responses grounded in your information and reduces the risk of the model making things up.",
      },
      {
        q: "What kinds of content can you work with?",
        a: "Typically documents, knowledge bases, manuals, policies, websites and records from your existing systems. During discovery we review what you hold and recommend what is realistic to include.",
      },
      {
        q: "Which language models do you use?",
        a: "We choose per project: leading large language models such as Claude and Gemini for most work, and open-source options when privacy, cost or hosting requirements call for them.",
      },
      {
        q: "Can it run inside our existing tools?",
        a: "Yes. A RAG solution can sit behind a chat interface, a search bar or an internal portal, and connect to the systems you already use through APIs.",
      },
    ],
  },
  {
    slug: "ai-agents-copilots",
    title: "AI Agents & Copilots",
    short:
      "Designing AI agents that carry out multi-step tasks and copilots that work alongside your team, connected to your systems so routine work moves faster while people stay in control.",
    benefits: [
      { title: "Less repetitive work", text: "Agents take on structured, repeatable tasks such as drafting, sorting and data entry, freeing your team for higher-value work." },
      { title: "Help inside daily tools", text: "Copilots sit within the systems your team already uses, suggesting next steps and drafts where the work happens." },
      { title: "People stay in control", text: "Review and approval steps are designed in, so important actions are checked by a person before they are taken." },
      { title: "Connected to your systems", text: "Agents work with your CRM, ticketing, documents and other platforms through APIs and integrations, not in isolation." },
    ],
    faqs: [
      {
        q: "What is the difference between an AI agent and a copilot?",
        a: "A copilot assists a person in real time, suggesting answers, drafts or next steps while they stay in charge. An agent can carry out a sequence of steps on its own within limits you set, such as reading a request, looking up data and preparing a response.",
      },
      {
        q: "Which tasks are a good fit for an agent?",
        a: "Tasks that are frequent, follow a recognisable pattern and rely on information held in your systems, such as triaging requests, extracting details from documents or preparing first drafts. We start by finding where an agent saves real time, then build from there.",
      },
      {
        q: "How do you keep agents from making mistakes?",
        a: "We set clear boundaries on what an agent can access and do, add human review for important actions, and test it against real examples from your workflow before it goes live.",
      },
      {
        q: "Can an agent work with our existing software?",
        a: "Yes. We connect agents and copilots to the platforms you already use through APIs and integrations, without rebuilding everything from scratch.",
      },
    ],
  },
  {
    slug: "ai-chatbots-voice-agents",
    title: "AI Chatbots & Voice Agents",
    short:
      "Building AI chatbots and voice agents that answer questions, capture enquiries and handle routine requests across your website, WhatsApp and phone lines, connected to the systems behind your business.",
    benefits: [
      { title: "Always available", text: "Customers get a helpful response outside office hours, so enquiries are not lost while your team is away." },
      { title: "Consistent, on-brand answers", text: "Responses draw on your approved information and follow the tone and rules you set for your business." },
      { title: "Meet customers where they are", text: "One assistant can serve your website, WhatsApp and phone, so customers use the channel they prefer." },
      { title: "Smooth handover to people", text: "When a conversation needs a person, it is passed to your team with the details already captured." },
    ],
    faqs: [
      {
        q: "Which channels can your chatbots and voice agents run on?",
        a: "Common channels include website chat, WhatsApp and phone. We recommend the right mix based on where your customers already contact you.",
      },
      {
        q: "Can the assistant book appointments or take orders?",
        a: "Yes, when it is connected to the relevant systems. We integrate with your booking, CRM or ordering tools through APIs so the assistant can complete routine tasks, not just answer questions.",
      },
      {
        q: "What happens when the assistant cannot answer?",
        a: "We design a clear handover path, passing the conversation to a member of your team or capturing the details for follow-up, so customers are never left at a dead end.",
      },
      {
        q: "Can it handle more than one language?",
        a: "Yes. Modern language models support many languages, including Arabic and English, and we configure and test the assistant for the languages your customers use.",
      },
    ],
  },
];

export default aiMvp;
