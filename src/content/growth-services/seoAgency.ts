import type { ServicePillar } from "../types";

export const seoAgency: ServicePillar = {
  slug: "seo-agency",
  path: "/services/seo-agency/",
  crumb: "SEO Agency",
  title: "SEO Agency for B2B and Local Service Businesses | Zecadd",
  description:
    "Technical SEO, local SEO and commercial-page SEO for B2B and service businesses, reported only from measured or observed data. Book a 15-minute call.",
  h1: "SEO agency for B2B companies and local service businesses",
  lead:
    "Zecadd is an SEO agency that fixes how search engines crawl, understand and rank a business website, then builds the pages buyers use to decide. Each programme starts with an audit that labels every finding as measured, observed or unknown, and results are reported from Search Console and analytics rather than estimates.",
  serviceType: "Search engine optimization",
  keywords: ["Search engine optimization", "Technical SEO", "Local SEO", "SEO audit", "Commercial page SEO"],
  blocks: [
    {
      id: "seo-agency-scope",
      q: "What does Zecadd's SEO agency service include?",
      answer:
        "Zecadd's SEO agency service covers the technical health of a website, the pages that target buying queries, local visibility for service businesses and honest reporting. Each programme starts with an audit that labels findings as measured, observed or unknown, then sequences fixes by expected impact and effort.",
      body: [
        "The service suits B2B companies and local service businesses that depend on enquiries from Google. Technical work comes first, because ranking gains stack on a site that search engines can crawl and understand. Content work follows, aimed at the commercial pages where a buyer decides rather than at blog volume. Local work applies where customers search by place. The same foundations that help Google also help AI search, so one programme serves both. Zecadd is based in Chennai, India, and delivers remotely to businesses in India and internationally. Search results vary by query, location and time, so Zecadd does not promise a ranking position.",
      ],
    },
    {
      id: "technical-seo",
      q: "How does Zecadd fix technical SEO problems?",
      answer:
        "Zecadd fixes technical SEO problems in a fixed order: make pages crawlable, make them indexable, put the important content in the initial HTML, then improve speed and structured data. The order matters because later fixes earn nothing if a search engine cannot reach or render the page.",
      body: [
        "Crawl checks cover status codes, redirects, robots rules, sitemaps and internal links. Index checks confirm that canonical tags point to the intended page and that no useful page is blocked or duplicated. Rendering checks compare the raw HTML with what a browser displays, because content added late by scripts is easy to miss. Speed work targets the three Core Web Vitals, Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift, using field data where a site has enough traffic. Structured data comes last and must match visible text. Every fix is logged with the evidence that justified it, so the client can see what changed and why.",
      ],
      sources: [
        { label: "Google Search Central: SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
        { label: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" },
      ],
    },
    {
      id: "local-seo",
      q: "How does Zecadd improve local SEO for service businesses?",
      answer:
        "Zecadd improves local SEO by working on the three factors Google documents for local results: relevance, distance and prominence. The work covers the Google Business Profile, consistent business details across the web, location-aware page content and steady review practices. Zecadd cannot change distance, so effort goes to the other two.",
      body: [
        "The profile comes first: primary category, services, hours, photos and a service area that matches where the business actually works. The website then repeats the same name, address and phone details and describes each service in plain language. For SS Catering & Events, a Zecadd client in Coimbatore, a captured Google result for the search 'catering service in coimbatore' shows the business as the first local listing, with its own rating and contact actions. That capture is one observed result, not a permanent position, and local results shift with the searcher's location. Rank checks are therefore taken from the places customers search from.",
      ],
      sources: [{ label: "Google Business Profile Help: How Google determines local ranking", url: "https://support.google.com/business/answer/7091" }],
    },
    {
      id: "money-pages",
      q: "How does Zecadd build pages that rank for buying queries?",
      answer:
        "Zecadd builds ranking pages by assigning one buying query to one page, checking what kind of page Google already rewards for that query, and then writing the page to answer the buyer's decision questions. Pages that compete for the same query are merged so they stop splitting signals.",
      body: [
        "Many sites rank for blog posts but not for the service pages that bring enquiries. Zecadd starts from the search results page itself: if buyers see comparison pages, a service page will struggle, and the plan changes accordingly. Each commercial page states who the service is for, what is included and excluded, how long it takes and what evidence supports it. Internal links connect supporting articles to the page that should rank, and breadcrumb and service markup describe the page to machines. Pages with no measurable clicks after ninety days are reviewed, then improved or merged instead of left to dilute the site.",
      ],
    },
    {
      id: "seo-reporting",
      q: "How does Zecadd report SEO results to clients?",
      answer:
        "Zecadd reports SEO results from measured sources: clicks, impressions, queries and indexed pages from Google Search Console, plus enquiries and booked calls from analytics. Anything not measured is labelled unknown. Estimated search volumes are shown as estimates and never presented as outcomes or promised traffic.",
      body: [
        "A monthly report lists what changed on the site, what moved in search data and what happens next. Non-branded queries are separated from brand searches, because a rise in people searching a company by name is not the same as winning new demand. Leads are tied to the page and source that produced them wherever tracking allows, so the conversation focuses on enquiries, not rankings alone. When a data source is missing, the report says so and explains the gap. Clients can ask for the underlying data at any time, which keeps the programme accountable to measured evidence.",
      ],
    },
  ],
  related: [
    { href: "/services/aeo-agency/", label: "AEO agency", note: "Answer-first content for snippets, AI Overviews and voice." },
    { href: "/services/geo-agency/", label: "GEO agency", note: "Citations inside ChatGPT, Perplexity and Gemini." },
    { href: "/services/ai-search-visibility-agency/", label: "AI search visibility agency", note: "Audit and fix order." },
    { href: "/case-studies/", label: "Case studies", note: "Captured results and their limits." },
  ],
};
