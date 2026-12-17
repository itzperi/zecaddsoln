import type { ServicePillar } from "../types";

export const aeoAgency: ServicePillar = {
  slug: "aeo-agency",
  path: "/services/aeo-agency/",
  crumb: "AEO Agency",
  title: "AEO Agency for Answer Engine Optimization | Zecadd",
  description:
    "Answer engine optimization that structures your pages so search and AI systems can quote them: answer-first content, schema and measurement. Book a call.",
  h1: "AEO agency: get your answers quoted by search and AI",
  lead:
    "Zecadd is an AEO agency that rewrites and structures business pages so that search engines, voice assistants and AI answers can lift a correct, complete answer from them. The method uses question-led headings, direct answers, tables, matching structured data and measurement that does not depend on a single screenshot.",
  serviceType: "Answer engine optimization",
  keywords: ["Answer engine optimization", "Featured snippets", "Google AI Overviews", "Structured data", "Question-led content"],
  blocks: [
    {
      id: "aeo-scope",
      q: "What is answer engine optimization, and what does Zecadd's AEO service cover?",
      answer:
        "Answer engine optimization is the practice of structuring content so a search or AI system can extract a direct, accurate answer from it. Zecadd's AEO service covers question research, answer-first rewrites of existing pages, matching structured data, and tracking of the answers that appear for target questions.",
      body: [
        "The work begins with the questions buyers ask before they contact a business, gathered from Search Console queries, sales calls and the questions search engines show for the topic. Each question is mapped to the page that should answer it. Pages are then restructured so the answer sits at the top of its section, supported by the evidence below. AEO differs from classic SEO in its unit of success: a ranked link earns a click, while an answer earns a quotation or a spoken reply. Zecadd treats AEO as an extension of a sound technical foundation, because a page that cannot be rendered cannot be quoted.",
      ],
    },
    {
      id: "answer-first",
      q: "How does Zecadd structure content so answers get extracted?",
      answer:
        "Zecadd structures each answer as a question-led heading followed by a direct answer of roughly forty to sixty words, then supporting detail that brings the whole passage to around one hundred and fifty words. The subject is named in every block, so the passage remains accurate when quoted alone.",
      body: [
        "Paragraphs avoid opening with a pronoun such as it or they, because an extracted sentence loses the noun the pronoun referred to. Comparisons go into tables and procedures into numbered steps, since both survive extraction cleanly. Facts carry a named source and a date, and claims that cannot be sourced are removed. A last-updated date appears only when the prose has really changed. The structure helps readers as much as machines: a visitor can find the answer in the first sentence and read on only if they need the detail. Zecadd edits every page for accuracy before publication, because a quoted error travels further than a hidden one.",
      ],
    },
    {
      id: "structured-data",
      q: "How does structured data support answer engines?",
      answer:
        "Structured data describes a page's meaning in a machine-readable form, naming the organisation, the service, the author and the questions answered. It helps search and AI systems connect a passage to the right entity. It supports extraction, but it does not replace clear visible text or guarantee any display.",
      body: [
        "Zecadd uses schema.org markup in JSON-LD, with a single organisation identifier reused across pages so all the content points to one entity. Service, breadcrumb and article markup describe what each page is. FAQ markup is added only for questions that are visible on the page, and Google says FAQ rich results are shown only for well-known government and health sites, so Zecadd treats that markup as clarity, not as a ranking tactic. Every schema type must match the visible text, because hidden or mismatched markup breaches spam policies. Each page is validated before launch, and the markup is rechecked after template changes.",
      ],
      sources: [
        { label: "Google Search Central: Introduction to structured data markup", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
        { label: "Google Search Central: FAQ structured data", url: "https://developers.google.com/search/docs/appearance/structured-data/faqpage" },
      ],
    },
    {
      id: "answer-surfaces",
      q: "Which answer surfaces does AEO target?",
      answer:
        "AEO targets four answer surfaces: featured snippets and People Also Ask boxes in Google, AI Overviews and AI Mode, voice assistants that read a single result aloud, and the cited answers in chat assistants. Each surface rewards a clear, sourced, self-contained answer, though none can be guaranteed.",
      body: [
        "Google documents that content eligible for its AI features must be indexed and eligible to appear in Search with a snippet, and that no special markup is required, and the same page says a site must be included in the Search generative AI features setting in Search Console. Zecadd checks these before any rewriting. For Apollo Physicians, a family medicine practice in South Sacramento and a Zecadd client, a captured Google AI Overview for a family physicians query names the practice among the options displayed. That is one observed answer on one day, and AI Overviews vary by location, session and time, so Zecadd tracks answers across repeated checks instead of relying on one result.",
      ],
      sources: [{ label: "Google Search Central: AI features and your website", url: "https://developers.google.com/search/docs/appearance/ai-features" }],
    },
    {
      id: "aeo-measurement",
      q: "How does Zecadd measure AEO results?",
      answer:
        "Zecadd measures AEO results with three sources: Search Console data for question-style queries, repeated manual checks of the target answers with dates and locations, and analytics for the enquiries those pages produce. Results are reported as observed changes with the evidence attached, not as guaranteed rankings or traffic.",
      body: [
        "A target question list is fixed at the start, so progress is compared with the same questions each month. For each question the report records which answer appears, which source it cites, and whether the client's page is named or linked. Impressions and clicks for question-style queries come from Search Console, split between branded and non-branded searches. Because answer surfaces change quickly, a drop or gain is noted with the date and any site change made near it. If a surface is unavailable in a market, the report says so. Clients can request the raw checks behind any statement in the report.",
      ],
    },
  ],
  related: [
    { href: "/services/seo-agency/", label: "SEO agency", note: "The technical and local foundation for every programme." },
    { href: "/services/geo-agency/", label: "GEO agency", note: "Brand citations in generative AI assistants." },
    { href: "/services/ai-search-visibility-agency/", label: "AI search visibility agency", note: "Audit and fix order across all surfaces." },
    { href: "/case-studies/", label: "Case studies", note: "Captured results and their limits." },
  ],
};
