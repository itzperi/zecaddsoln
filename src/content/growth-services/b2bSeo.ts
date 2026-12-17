import type { ServicePillar } from "../types";

export const b2bSeo: ServicePillar = {
  slug: "b2b-seo-agency",
  path: "/services/b2b-seo-agency/",
  crumb: "B2B SEO Agency",
  title: "B2B SEO Agency for Long Sales Cycles and AI Search | Zecadd",
  description:
    "B2B SEO for companies with long sales cycles: commercial pages, buyer-committee content and AI search visibility, reported from real data. Book a short call.",
  h1: "B2B SEO agency: pages that win shortlists and qualified enquiries",
  lead:
    "Zecadd is a B2B SEO agency that builds the pages a buying committee reads before it contacts a supplier: service and solution pages, comparison pages, proof pages and answers to procurement questions. The work targets Google rankings and AI assistant answers together, and it reports qualified enquiries, not only traffic.",
  serviceType: "B2B search engine optimization",
  keywords: ["B2B SEO", "Commercial-intent pages", "Buying committee content", "Lead quality", "AI search visibility for B2B"],
  blocks: [
    {
      id: "b2b-difference",
      q: "How is B2B SEO different from consumer SEO?",
      answer:
        "B2B SEO serves a longer, shared decision. Several people research over weeks, searches are lower in volume but higher in value, and each buyer wants different proof. The work therefore favours precise commercial pages and answers for each role over high-volume blog traffic, and it measures qualified enquiries instead of sessions.",
      body: [
        "A single enquiry may follow searches by an engineer, a finance lead and a manager, each asking a different question. Zecadd maps those questions to page types: what the service is, how it compares, what it costs to run, what risks it carries and who else uses it. Volume estimates for niche B2B terms are often small or unreliable, so the plan tests demand with Search Console data and sales-call language before writing. Zecadd has no captured B2B client results yet, and the case studies page states which sectors it can show.",
      ],
    },
    {
      id: "b2b-pages",
      q: "Which pages does a B2B programme build first?",
      answer:
        "The first pages are the ones nearest a purchase decision: core service pages, solution pages by industry or use case, comparison and alternatives pages, and a proof page with permitted case descriptions. Education articles follow, and each links to one of these commercial pages.",
      body: [
        "Commercial pages need specifics that a buyer can check: scope, process, what is included and excluded, timelines and how success is judged. Industry pages should describe real conditions in that sector and avoid swapping a sector name into identical text, which Google's spam policies treat as scaled low-value content. Proof comes only from work the business may disclose, with the date and the source of every figure. Where proof does not exist yet, the page says so. Each page carries a clear next step, such as a short call or a WhatsApp message.",
      ],
      list: {
        ordered: false,
        items: [
          { term: "Service pages", text: "Scope, process, exclusions and timeline." },
          { term: "Solution pages", text: "One industry or use case, with real conditions." },
          { term: "Comparison pages", text: "Fair criteria, sources and a review date." },
          { term: "Proof pages", text: "Permitted case descriptions with dated evidence." },
        ],
      },
    },
    {
      id: "b2b-ai",
      q: "How does AI search change B2B discovery?",
      answer:
        "B2B buyers increasingly ask assistants for supplier shortlists and explanations before visiting any site. Assistants draw on directories, comparison lists and company pages, so a supplier needs readable pages, consistent entity details and accurate third-party listings. No tactic guarantees a mention, and answers change between runs.",
      body: [
        "Zecadd's single-run checks on 16 December 2026 showed that three assistants gave three different shortlists for the same United States software agency prompt, with partial overlap. That variation is why a B2B baseline uses repeated runs on different days across a fixed set of buyer prompts. The audit records, for each prompt, which suppliers appear, which sources the assistants cite and whether the client is described correctly. Fixes then follow the evidence, in order of effort and likely effect: crawler access, answer-first pages, matching directory profiles and, where earned, independent mentions in trade publications.",
      ],
      links: [{ href: "/learn/how-to-measure-ai-visibility/", label: "How to measure AI visibility" }],
    },
    {
      id: "b2b-measure",
      q: "How is B2B SEO measured?",
      answer:
        "B2B SEO is measured by non-branded clicks and impressions from Search Console, enquiries and booked calls by landing page, the share of enquiries the sales team marks as qualified, and dated AI answer logs. Branded search is reported separately, and unknown figures are labelled unknown.",
      body: [
        "Lead quality matters more than lead count in B2B, so the report asks the sales team to label each enquiry and then compares which pages bring the qualified ones. A page with many visits and no qualified enquiries is revised or merged. Attribution is imperfect when buyers research for months and return through other channels, so the report notes what cannot be tracked and asks new customers how they first found the business. Reviews at ninety days decide which page types to expand. Zecadd does not promise rankings, citation counts or a number of leads.",
      ],
    },
  ],
  related: [
    { href: "/services/seo-agency/", label: "SEO agency", note: "Technical and commercial-page foundations." },
    { href: "/problems/how-to-improve-lead-quality-from-seo/", label: "Improve lead quality from SEO", note: "Qualification and reporting." },
    { href: "/services/saas-seo-agency/", label: "SaaS SEO agency", note: "For software companies." },
    { href: "/learn/seo-reporting-guide/", label: "SEO reporting guide", note: "What a useful report contains." },
  ],
};
