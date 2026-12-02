// Content for one sub-service page (/services/<parent>/<slug>).
// DRAFT COPY - review before launch.
export type SubServiceContent = {
  slug: string; // URL segment, e.g. "llm-rag-solutions"
  title: string; // exactly the tag text in lib/serviceTags.ts, e.g. "LLM & RAG Solutions"
  short: string; // banner text, 1-2 sentences (~25-40 words)
  benefits: { title: string; text: string }[]; // exactly 4 ("Key benefits and outcomes")
  faqs: { q: string; a: string }[]; // 4 questions specific to this sub-service
};
