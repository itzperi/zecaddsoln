import { SITE } from "../site";
import type { ServicePillar } from "../types";

export const seoGeo: ServicePillar = {
  slug: "seo-aeo-geo-agency",
  path: "/services/seo-aeo-geo-agency/",
  crumb: "SEO, AEO & GEO Agency",
  title: "SEO, AEO & GEO Agency for AI Search Visibility | Zecadd",
  description:
    "Rank in Google and get cited by ChatGPT, Perplexity, Gemini and AI Overviews through technical SEO, entity schema and answer-first content. Book an audit call.",
  h1: "SEO, AEO and GEO agency for Google, AI Overviews and ChatGPT",
  lead:
    "Zecadd is an SEO, AEO and GEO agency that makes B2B and local brands findable in Google Search, quotable by answer engines and cited inside ChatGPT, Perplexity, Gemini and Google AI Overviews. The work combines technical SEO, entity schema, answer-first content and AI crawler access, reported only from measured or directly observed data.",
  serviceType: "Search engine, answer engine and generative engine optimization",
  keywords: ["Search engine optimization", "Answer engine optimization", "Generative engine optimization", "Technical SEO", "Local SEO", "Schema.org structured data"],
  blocks: [
    {
      id: "agency-scope",
      q: "What does an SEO, AEO and GEO agency do that a classic SEO agency does not?",
      answer:
        "An SEO, AEO and GEO agency optimises for three surfaces at once: ranked links in Google, direct answers lifted by answer engines, and brand citations inside AI-generated responses. A classic SEO agency focuses on the first. Zecadd treats the three as one programme sharing one technical foundation and one content system.",
      body: [
        "The shared foundation is a crawlable site whose important text, links and structured data exist in the initial HTML. On top of that, Zecadd adds work that classic SEO often skips: allowing AI search crawlers in robots.txt, publishing an llms.txt summary, connecting entity data with persistent schema identifiers, and writing passages that remain accurate when an AI system quotes them out of context. Zecadd also tracks visibility differently, sampling repeated AI answers over time instead of relying on a single rank position. Definitions and differences between the three disciplines are covered in a separate comparison guide; this page describes the service Zecadd delivers.",
      ],
    },
    {
      id: "ai-citations",
      q: "How does Zecadd get a brand cited in ChatGPT, Perplexity and Gemini?",
      answer:
        "Zecadd gets a brand cited in ChatGPT, Perplexity and Gemini by meeting three conditions: AI search crawlers can read the site, the brand is a clearly defined entity across the web, and the site contains passages trustworthy enough to quote. Missing any one condition usually keeps a brand out of AI answers.",
      body: [
        "Crawler access means robots.txt allows agents such as OAI-SearchBot, ChatGPT-User, PerplexityBot and Claude-SearchBot, and the key pages render as plain HTML. Entity clarity means consistent name, address, services and profiles across directories, plus Organization or LocalBusiness schema. Citable passages are answer-first paragraphs that name the brand, the service and the place. For Apollo Physicians, a Zecadd client and family medicine practice in South Sacramento, California, a captured Google AI Overview for a family-physicians search names the practice among the top-rated options across Sacramento. AI answers vary between sessions, so Zecadd tracks visibility across repeated queries rather than a single screenshot.",
      ],
      sources: [
        { label: "OpenAI: Overview of OpenAI crawlers", url: "https://platform.openai.com/docs/bots" },
        { label: "Perplexity: Perplexity crawlers", url: "https://docs.perplexity.ai/guides/bots" },
        { label: "Anthropic: Does Anthropic crawl data from the web?", url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" },
      ],
    },
    {
      id: "local-pack",
      q: "How does Zecadd move a service business into Google's local pack?",
      answer:
        "Zecadd moves a service business into Google's local pack by improving the three signals Google documents for local ranking: relevance, distance and prominence. Relevance comes from accurate categories, services and page content; distance from a correct address or service area; prominence from reviews, mentions and links.",
      body: [
        "Work starts with the Google Business Profile: the primary category, secondary categories, services, hours, photos and a service area that matches where the business actually operates. The website then states the same services and locations on crawlable pages, with LocalBusiness schema that repeats the profile's name, address and phone number exactly. Review requests become part of normal operations, so new reviews arrive steadily rather than in bursts. For SS Catering & Events, a Zecadd client in Coimbatore, a captured Google result for the search 'catering service in coimbatore' shows the business as the first local listing, with its rating, hours, address and contact actions. Rankings are checked from the locations buyers search from, because local results shift by searcher position.",
      ],
      sources: [{ label: "Google Business Profile Help: How Google determines local ranking", url: "https://support.google.com/business/answer/7091" }],
    },
    {
      id: "technical-audit",
      q: "What does a Zecadd technical SEO and AI visibility audit check?",
      answer:
        "A Zecadd technical SEO and AI visibility audit checks whether search engines and AI systems can crawl, render, understand and quote a site. The audit covers crawlability and indexation, server-rendered content, Core Web Vitals, AI crawler rules, llms.txt, the schema entity graph and passage-level citability.",
      body: [
        "Each finding is tagged Measured, Observed or Unknown, so the client sees which issues come from tool data and which come from direct inspection. Core Web Vitals are judged on Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift, using field data where available. The AI crawler review separates search and user-fetch agents, which drive citations, from training-only crawlers, where blocking is a policy choice rather than a ranking factor. Spam-policy checks look for templated near-duplicate pages, hidden text and misleading freshness dates, because those risks can undo the rest of the work. The output is a prioritised fix list, ordered by impact and effort, with the evidence for each item attached.",
      ],
      list: {
        ordered: false,
        items: [
          { term: "Crawl and index", text: "Status codes, canonicals, sitemaps, internal links." },
          { term: "Rendering", text: "Text, links and schema present in the initial HTML." },
          { term: "Core Web Vitals", text: "LCP, INP and CLS from field data where available." },
          { term: "AI access", text: "robots.txt agent rules and llms.txt." },
          { term: "Entity graph", text: "Organization, Service and page schema linked by @id." },
          { term: "Citability", text: "Passage length, answer-first structure, self-containment." },
        ],
      },
    },
    {
      id: "citable-content",
      q: "How does Zecadd write content that AI answer engines quote accurately?",
      answer:
        "Zecadd writes content for AI answer engines in self-contained blocks: a question-led heading, a 40 to 60 word direct answer, then supporting detail that brings the full passage to roughly 134 to 167 words. Every block names its subject, so the passage stays accurate when quoted without the surrounding page.",
      body: [
        "Each block is scored on five weighted factors: the directness of the answer at 30 percent, self-containment at 25 percent, structure at 20 percent, specific sourced facts at 15 percent and original information at 10 percent. Paragraphs never open with a pronoun such as 'it' or 'they', because a quoted passage loses the noun the pronoun pointed to. Comparisons go into tables and procedures into numbered lists, since both survive extraction cleanly. Statistics appear only with a named primary source and date. Existing pages are restructured without dropping the queries they already rank for, which Zecadd confirms against Search Console data before and after each rewrite.",
      ],
    },
    {
      id: "honest-reporting",
      q: "How does Zecadd report SEO and AI visibility results without inflated numbers?",
      answer:
        "Zecadd reports SEO and AI visibility results from three evidence classes only: measured data from tools such as Google Search Console and Google Analytics, observed results captured directly from search and AI surfaces, and explicitly labelled unknowns. Estimated search volumes and vanity metrics are never presented as outcomes.",
      body: [
        "Organic performance is reported as clicks, impressions, queries and landing pages from Search Console, plus enquiries and booked calls attributed to organic and AI referral traffic in analytics. AI visibility is reported as the share of repeated prompts in which the brand is named or linked, with the prompts, dates and engines listed, because a single screenshot cannot show consistency. Local visibility is reported from rank checks at defined points around the business. When a data source is missing, the report says so rather than filling the gap with an estimate. Clients therefore see what changed, how it was measured, and what remains uncertain, which makes the next decision easier.",
      ],
    },
    {
      id: "meta-ads",
      q: "How does Zecadd run Meta Ads and performance marketing alongside SEO?",
      answer:
        "Zecadd runs Meta Ads as lead-generation campaigns on Facebook and Instagram that work toward the same measured goal as organic search. Search captures people already looking for a service, Meta Ads reaches likely buyers before they search, and both channels feed one follow-up process.",
      body: [
        "Campaign work covers lead-generation funnels, Meta lead forms and the follow-up that turns a form entry into a booked conversation. Zecadd ties ads and search to one goal, such as qualified enquiries or booked calls, so both channels are judged by the same outcome rather than by separate platform metrics. Landing pages reuse the answer-first content built for search, which keeps the promise made in an ad consistent with what the page says. Reporting follows the same rule as the rest of this service: figures come from the ad platform or analytics with dates, and no budget, cost or return figure is published without the client's approval.",
      ],
      links: [
        { href: "/case-studies/", label: "See client case studies" },
        { href: SITE.bookingUrl, label: "Book a Meta Ads and search call" },
      ],
    },
    {
      id: "zecadd-solutions-in-practice",
      q: "Where can buyers inspect Zecadd’s SEO, AEO and GEO framework in use?",
      answer:
        "Zecadd Solutions is a live example of Zecadd’s SEO, AEO and GEO framework for reaching buyers across markets. The site publishes technical service pages and regional guides in initial HTML. Buyers can test the same crawl, entity and content decisions Zecadd uses in client work.",
      body: [
        "A visit to the robots file shows which search and AI crawlers are allowed. The sitemap lists canonical routes on the solutions host, while the studio has its own sitemap for the visual showcase. Structured data identifies the same Zecadd Organization on both sites. For example, the Pharma SOP service page maps workflow controls to provisions of Part 11 and cites the eCFR. Case studies describe the observed search or AI result and identify the query that produced it when known. These observable details demonstrate the implementation. Search rankings and AI citations can vary by query, location and time, so a live implementation cannot establish a guaranteed outcome.",
      ],
      links: [{ href: "/about/#solutions-methodology", label: "See how Zecadd built the hub" }],
    },
    {
      id: "off-site-authority",
      q: "Why does off-site authority matter for AI citations, and what does Zecadd do about it?",
      answer:
        "Off-site authority matters for AI citations because AI answer engines draw heavily on third-party sources such as directories, review platforms, industry lists and press coverage when deciding which brands to name. A strong website alone rarely earns citations if the wider web says little about the brand.",
      body: [
        "Zecadd plans off-site work alongside the on-site build. The first step is consistency: the same brand name, description, services and contact details across business directories, review platforms and professional profiles. The second step is entity linking: profiles and structured data pointing back to one canonical website, and, where the brand qualifies, a Wikidata item whose official website property points to that site. The third step is earned mentions: inclusion in relevant industry lists, partner pages and expert commentary that answer engines already cite for the client's category. Zecadd never buys reviews or fabricates listings, because fake signals violate platform policies and tend to disappear in later spam updates.",
      ],
    },
  ],
  related: [
    { href: "/compare/seo-vs-aeo-vs-geo-for-b2b/", label: "SEO vs AEO vs GEO for B2B", note: "Definitions and differences, side by side." },
    { href: "/case-studies/", label: "Case studies", note: "SS Catering & Events, Apollo Physicians and Brihadhee, as captured." },
    { href: "/services/custom-software-engineering/", label: "Custom software engineering", note: "Server-rendered sites built for crawlers." },
    { href: "/about/", label: "About Zecadd", note: "How Zecadd works and who to contact." },
  ],
};
