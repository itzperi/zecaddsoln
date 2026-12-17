import type { ServicePillar } from "../types";

/**
 * Real-estate vertical hub (ARCHITECTURE.md §9). Dubai first.
 * Provenance: no real-estate client exists (ARCHITECTURE.md §3), so no results claim appears here.
 * The one search observation is dated and labelled as a single query. Permit rules are cited to the
 * primary source only and never restated in detail until read in the primary document.
 */
export const realEstate: ServicePillar = {
  slug: "real-estate",
  path: "/industries/real-estate/",
  crumb: "Real Estate SEO, AEO & GEO",
  title: "Dubai Real Estate SEO, AEO & GEO Services | Zecadd",
  description:
    "SEO, AEO and GEO for Dubai agencies and developers, built on a dated AI-citation audit and honest reporting with no invented results. Book an audit call.",
  h1: "SEO, AEO and GEO for real estate agencies and developers in Dubai",
  lead:
    "Zecadd provides SEO, AEO and GEO for Dubai real estate agencies, developers and property managers. The work starts with a dated audit of which brands ChatGPT, Perplexity, Gemini and Google name for property questions, then fixes the site, content and third-party signals behind the gaps. Zecadd reports measured results only.",
  serviceType: "Search engine, answer engine and generative engine optimization for real estate businesses",
  keywords: ["Real estate SEO", "Generative engine optimization", "Answer engine optimization", "Dubai property marketing", "AI search visibility"],
  blocks: [
    {
      id: "real-estate-scope",
      q: "What does SEO, AEO and GEO for a Dubai real estate business involve?",
      answer:
        "SEO, AEO and GEO for a Dubai real estate business means making an agency, developer or property manager findable in Google, quotable in answer boxes and citable inside ChatGPT, Perplexity, Gemini and Google AI Overviews. Zecadd combines technical SEO, entity schema, answer-first area content and third-party citations into one measured programme.",
      body: [
        "Zecadd starts with the places where buyers actually ask: area searches, developer comparisons, process questions and brokerage shortlists. For each surface the work has three layers. The site layer fixes crawlability, rendering and structured data. The content layer publishes pages that answer one question completely, using facts the client can prove. The authority layer builds the consistent profiles, reviews and independent mentions that AI engines read when they decide which agency to name. Zecadd reports every number as Measured, Observed or Unknown, so a client never receives a ranking promise or an invented traffic figure.",
      ],
    },
    {
      id: "ai-visibility-audit",
      q: "How does Zecadd audit a property brand's visibility in AI search?",
      answer:
        "Zecadd audits a property brand's AI visibility by running a fixed set of 100 buyer, investor and process prompts across ChatGPT, Perplexity, Gemini and Google, then logging which brands each engine cites, from which sources, on which date. The log shows where a client is present, where competitors are named instead, and why.",
      body: [
        "The prompt set covers agency shortlists by area, developer comparisons, regulation questions and the questions agency owners ask about marketing. Every cell in the log carries a date and a source URL, and Zecadd re-runs the same set monthly so movement is comparable. An absent citation counts as a finding only when the record shows it. The audit then maps each gap to a fix: a missing entity detail, a page that does not answer the question, a source that engines prefer, or a profile that contradicts another. The prompt set is a hypothesis that Zecadd refines with real People Also Ask data and client enquiries.",
      ],
    },
    {
      id: "portals-and-owned-channels",
      q: "Can a Dubai real estate agency win leads without depending on property portals?",
      answer:
        "A Dubai real estate agency can win leads outside property portals, but portals dominate area-level shortlist searches, so the realistic route is a mix. Agencies build owned visibility through branded search, Google Business Profile, answer-first guides and AI citations, while keeping portals for listings. Zecadd measures the mix instead of assuming it.",
      body: [
        "In one search Zecadd ran on 14 December 2026 for best real estate agency Dubai Marina, the results were almost entirely a portal's agent directory pages. That is a single Observed query from outside Dubai, so it marks a pattern to test and not a market statistic. Owned channels matter because they carry the agency's own entity: its licence details, team, areas and reviews. Zecadd compares leads from portals, branded search, the local pack and AI referrals in one report, so the agency can see which channel earns its cost. Zecadd does not promise page-one rankings for competitive area terms.",
      ],
      sources: [{ label: "Property Finder: Real estate agents in Dubai Marina (directory)", url: "https://www.propertyfinder.ae/en/find-agent/lp/dubai-marina" }],
    },
    {
      id: "advertising-permits",
      q: "How do Dubai property advertising permits affect real estate content?",
      answer:
        "Dubai property advertising is regulated: the Dubai Land Department operates the Trakheesi system for real estate advertising permits. Zecadd therefore treats a permit number as client-supplied evidence on any listing or campaign page, and publishes no listing, price or claim the client cannot document. Zecadd confirms current rules against the primary source before use.",
      body: [
        "Content for a property business falls into two groups. Educational pages, such as area guides and process explainers, carry no listing and need sources, not permits. Listing and campaign pages are advertisements, so the client provides the permit reference and Zecadd keeps that field in the template instead of leaving it to memory. Zecadd cites the Dubai Land Department's published guidance and not third-party summaries, and marks any rule it has not yet read in the primary document as unverified. Zecadd is not a law firm, and clients confirm their advertising obligations with a licensed compliance adviser.",
      ],
      sources: [{ label: "Dubai Land Department: Real estate ad permit e-service", url: "https://dubailand.gov.ae/en/eservices/real-estate-permit-application/" }],
    },
    {
      id: "proof-and-limits",
      q: "What proof does Zecadd have for real estate, and what does it not have?",
      answer:
        "Zecadd has no named real estate client yet, and this page claims no real estate results. The verified SEO, AEO and GEO work in the case studies covers a caterer, a chartered accountancy firm, a physicians group and a restaurant, each described only as a captured search or AI result. Real estate pilots will be reported with written client permission.",
      body: [
        "Zecadd's first real estate asset is a measured citation study of Dubai property prompts, published with its method and dataset so readers can check it. Pilot clients receive the same audit and monthly log as any retainer, at the same reporting standard. Case studies appear only when the client gives written permission and the captured evidence carries a date. Zecadd is based in Chennai and delivers remotely to the United Arab Emirates. Zecadd operates no Dubai office and claims no local presence.",
      ],
      links: [{ href: "/case-studies/", label: "See the verified case studies" }],
    },
  ],
  related: [
    { href: "/services/seo-aeo-geo-agency/", label: "SEO, AEO & GEO agency", note: "The general service, how Zecadd audits and reports." },
    { href: "/compare/seo-vs-aeo-vs-geo-for-b2b/", label: "SEO vs AEO vs GEO", note: "Definitions and differences, side by side." },
    { href: "/case-studies/", label: "Case studies", note: "What Zecadd has actually shown, exactly as captured." },
    { href: "/regions/uae/", label: "United Arab Emirates", note: "Zecadd's UAE delivery model and data-residency framing." },
  ],
};
