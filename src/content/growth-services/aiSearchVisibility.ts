import type { ServicePillar } from "../types";

export const aiSearchVisibility: ServicePillar = {
  slug: "ai-search-visibility-agency",
  path: "/services/ai-search-visibility-agency/",
  crumb: "AI Search Visibility Agency",
  title: "AI Search Visibility Agency and Audit Service | Zecadd",
  description:
    "An AI search visibility audit that shows whether ChatGPT, Perplexity, Gemini and Google name your business, then a fix plan in order. Book a 15-minute call.",
  h1: "AI search visibility agency: find out who AI names instead of you",
  lead:
    "Zecadd is an AI search visibility agency that starts with an audit: a fixed set of buyer prompts run across ChatGPT, Perplexity, Gemini and Google AI Overviews, showing which businesses are named, which sources are cited and what to fix first. The audit labels each finding as measured, observed or unknown.",
  serviceType: "AI search visibility audit and optimization",
  keywords: ["AI search visibility", "AI visibility audit", "ChatGPT visibility", "Perplexity visibility", "AI Overviews"],
  blocks: [
    {
      id: "visibility-scope",
      q: "What is AI search visibility, and what does Zecadd's agency service cover?",
      answer:
        "AI search visibility is how often and how accurately AI assistants and AI search features name, describe and link a business when people ask questions in its field. Zecadd's service covers measuring that visibility, fixing the causes of gaps, and tracking change across repeated runs.",
      body: [
        "Buyers increasingly ask an assistant to list or compare providers before they visit any website. A business missing from that list may never receive the branded search that classic SEO would capture. The service therefore starts from the questions buyers ask rather than from keywords alone. It joins the three disciplines Zecadd offers separately: SEO for the technical and local foundation, AEO for answer-ready content and GEO for citations. Programmes are scoped from the audit's findings, so the work matches the measured gaps and the budget follows the evidence.",
      ],
    },
    {
      id: "audit-contents",
      q: "What does a Zecadd AI visibility audit contain?",
      answer:
        "A Zecadd AI visibility audit contains the prompt set used, the engines tested, the brands each engine named in order, the sources cited, whether the client appeared, and a ranked list of fixes. A one-page summary lists the same findings, with every item labelled measured, observed or unknown.",
      body: [
        "The prompt set is written with the client from real buyer questions, such as asking for the best provider of a service in a named city or for an affordable option in a named sector. Each prompt is run on several days, because answers change, and the audit records the date and location of every run. The audit also checks whether AI crawlers can reach the site, whether the entity details match across the web and whether the key pages contain quotable answers. Competitor findings are recorded exactly as the assistants displayed them, including prices only when the assistant reported them, with the caveat that the figures are unverified.",
      ],
      list: {
        ordered: false,
        items: [
          { term: "Prompt set", text: "Real buyer questions, fixed for the engagement." },
          { term: "Engine results", text: "Brands named, order and sources, by engine and date." },
          { term: "Access check", text: "Crawler rules and rendering of key pages." },
          { term: "Entity check", text: "Name, description and contact details across the web." },
          { term: "Fix list", text: "Ranked by effort and likely effect, with evidence." },
        ],
      },
    },
    {
      id: "fix-order",
      q: "In what order does Zecadd fix AI visibility gaps?",
      answer:
        "Zecadd fixes AI visibility gaps in this order: access first, then entity clarity, then answer-ready content, then third-party signals, then tracking. The order follows dependency, because a page that crawlers cannot read cannot be cited and a brand with inconsistent details is hard to recognise.",
      body: [
        "Access fixes are usually quick and include robots rules, rendering and sitemap problems. Entity fixes standardise the business name, description, services and profile links, and connect the site's schema to them. Content fixes rewrite priority pages so each question is answered first and supported after. Third-party work takes longest, since genuine reviews, directory profiles and press mentions arrive over weeks, not days. Tracking runs throughout and is reviewed monthly. If an early step is already sound, Zecadd skips it and says so, which keeps the programme from billing for work that adds nothing. Priorities can change when the prompt results show a different bottleneck.",
      ],
    },
    {
      id: "who-for",
      q: "Which businesses benefit most from an AI search visibility programme?",
      answer:
        "Businesses benefit most when buyers research providers by asking questions before contacting anyone: B2B and software companies, professional services, clinics, and local service businesses with high-value customers. Programmes help least where the business has no website, no clear offer or no way to handle the enquiries it receives.",
      body: [
        "The audit tests the fit before any programme is sold. A software company may find that assistants name three competitors and cite comparison pages it has never published. A clinic may discover that assistants describe its services incorrectly because directory entries disagree. A service business may already appear in map results but not in assistant answers. Zecadd also says plainly when a business is better served by fixing its website, offer or sales follow-up first. Sectors with strict advertising rules, such as healthcare and financial services, receive extra review of every claim, and no outcome claims are made without evidence.",
      ],
    },
    {
      id: "how-it-runs",
      q: "How does an engagement with Zecadd run across time zones?",
      answer:
        "An engagement runs remotely from Zecadd's base in Chennai, India. It begins with a short discovery call, then a written scope, then monthly reporting with a call to review it. Work is scheduled around overlap hours with the client's time zone, and WhatsApp is available for quick questions.",
      body: [
        "Zecadd has no offices outside India and does not present itself as local to any other city. International clients work with the same team through shared documents, recorded calls where agreed and a single point of contact. The first call is fifteen minutes and covers the business, the audience and the questions buyers ask. The written scope that follows states what will be audited, what will be built, what is excluded and how success will be judged, without promising a ranking. Questions can be sent on WhatsApp, and the contact page lists every channel.",
      ],
    },
  ],
  related: [
    { href: "/services/geo-agency/", label: "GEO agency", note: "Brand citations in generative AI assistants." },
    { href: "/services/aeo-agency/", label: "AEO agency", note: "Answer-first content and structured data." },
    { href: "/services/seo-agency/", label: "SEO agency", note: "Technical and local foundations." },
    { href: "/case-studies/", label: "Case studies", note: "Captured results and their limits." },
  ],
};
