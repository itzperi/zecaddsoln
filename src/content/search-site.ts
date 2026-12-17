/**
 * Search programme (SEO, AEO and GEO) navigation lists, merged from the growth-site branch.
 * Pages for these routes are built, but stay noindex, out of the sitemap, llms.txt and the navigation until
 * GROWTH_LIVE in ./site.ts is switched on.
 */
import type { NavLink } from "./site";


export const SERVICES: NavLink[] = [
  { href: "/services/seo-agency/", label: "SEO Agency", short: "SEO" },
  { href: "/services/aeo-agency/", label: "AEO Agency", short: "AEO" },
  { href: "/services/geo-agency/", label: "GEO Agency", short: "GEO" },
  { href: "/services/ai-search-visibility-agency/", label: "AI Search Visibility Agency", short: "AI visibility" },
  { href: "/services/technical-seo-agency/", label: "Technical SEO Agency", short: "Technical SEO" },
  { href: "/services/local-seo-agency/", label: "Local SEO Agency", short: "Local SEO" },
  { href: "/services/saas-seo-agency/", label: "SaaS SEO Agency", short: "SaaS SEO" },
  { href: "/services/b2b-seo-agency/", label: "B2B SEO Agency", short: "B2B SEO" },
  { href: "/services/international-seo-agency/", label: "International SEO Agency", short: "International SEO" },
  { href: "/services/ecommerce-seo-agency/", label: "E-commerce SEO Agency", short: "E-commerce SEO" },
  { href: "/services/programmatic-seo-agency/", label: "Programmatic SEO Agency", short: "Programmatic SEO" },
  { href: "/services/content-strategy-agency/", label: "SEO Content Strategy", short: "Content strategy" },
  { href: "/services/digital-pr-link-building/", label: "Digital PR and Link Building", short: "Digital PR" },
  { href: "/services/schema-entity-seo/", label: "Schema and Entity SEO", short: "Schema and entity" },
  { href: "/services/seo-audit/", label: "SEO Audit", short: "SEO audit" },
  { href: "/services/aeo-audit/", label: "AEO Audit", short: "AEO audit" },
  { href: "/services/geo-audit/", label: "GEO Audit", short: "GEO audit" },
];

/** Menu grouping for SERVICES. Every service href must appear in exactly one group. */
export const SERVICE_GROUPS: { title: string; hrefs: string[] }[] = [
  { title: "Core search programmes", hrefs: ["/services/seo-agency/", "/services/aeo-agency/", "/services/geo-agency/", "/services/ai-search-visibility-agency/"] },
  { title: "By business type", hrefs: ["/services/saas-seo-agency/", "/services/b2b-seo-agency/", "/services/ecommerce-seo-agency/", "/services/local-seo-agency/", "/services/international-seo-agency/"] },
  { title: "Specialist work", hrefs: ["/services/technical-seo-agency/", "/services/schema-entity-seo/", "/services/programmatic-seo-agency/", "/services/content-strategy-agency/", "/services/digital-pr-link-building/"] },
  { title: "Audits", hrefs: ["/services/seo-audit/", "/services/aeo-audit/", "/services/geo-audit/"] },
];

/** Routes that exist in this build. sitemap.xml and llms.txt list only these. */
export const LEARN: NavLink[] = [
  { href: "/learn/what-is-generative-engine-optimization/", label: "What is GEO?" },
  { href: "/learn/what-is-answer-engine-optimization/", label: "What is AEO?" },
  { href: "/learn/how-to-measure-ai-visibility/", label: "How to measure AI visibility" },
  { href: "/learn/what-is-schema-markup/", label: "What is schema markup?" },
  { href: "/learn/how-much-does-geo-cost/", label: "How much does GEO cost?" },
  { href: "/learn/what-is-llms-txt/", label: "What is llms.txt?" },
  { href: "/learn/how-google-ai-overviews-work/", label: "How Google AI Overviews work" },
  { href: "/learn/how-chatgpt-cites-sources/", label: "How ChatGPT cites sources" },
  { href: "/learn/core-web-vitals-explained/", label: "Core Web Vitals explained" },
  { href: "/learn/what-is-an-entity-in-seo/", label: "What is an entity in SEO?" },
  { href: "/learn/google-business-profile-optimization/", label: "Google Business Profile guide" },
  { href: "/learn/internal-linking-for-seo/", label: "Internal linking for SEO" },
  { href: "/learn/what-is-topical-authority/", label: "What is topical authority?" },
  { href: "/learn/tamil-seo-guide/", label: "Tamil SEO guide" },
  { href: "/learn/international-seo-hreflang/", label: "International SEO and hreflang" },
  { href: "/learn/seo-reporting-guide/", label: "SEO reporting guide" },
  { href: "/learn/digital-pr-for-seo/", label: "Digital PR for SEO" },
  { href: "/learn/how-ai-search-works/", label: "How AI search works" },
  { href: "/learn/crawl-budget-explained/", label: "Crawl budget explained" },
  { href: "/learn/robots-txt-and-ai-crawlers/", label: "robots.txt and AI crawlers" },
  { href: "/learn/technical-seo-fundamentals/", label: "Technical SEO fundamentals" },
  { href: "/learn/what-is-seo/", label: "What is SEO?" },
  { href: "/learn/what-is-eeat/", label: "What is E-E-A-T?" },
];

export const PROBLEMS: NavLink[] = [
  { href: "/problems/why-am-i-not-showing-up-in-chatgpt/", label: "Why am I not in ChatGPT?" },
  { href: "/problems/why-is-my-website-not-ranking-on-google/", label: "Why am I not ranking on Google?" },
  { href: "/problems/why-is-my-traffic-falling/", label: "Why is my traffic falling?" },
  { href: "/problems/why-are-ai-overviews-reducing-my-clicks/", label: "Why are AI Overviews reducing my clicks?" },
  { href: "/problems/how-to-fix-thin-location-pages/", label: "How to fix thin location pages" },
  { href: "/problems/how-to-improve-lead-quality-from-seo/", label: "How to improve lead quality from SEO" },
  { href: "/problems/how-to-get-cited-by-perplexity/", label: "How to get cited by Perplexity" },
  { href: "/problems/how-to-recover-from-a-google-penalty/", label: "How to recover from a Google penalty" },
  { href: "/problems/how-to-rank-for-commercial-keywords/", label: "How to rank for commercial keywords" },
  { href: "/problems/how-to-build-a-content-engine-without-a-large-team/", label: "Content engine without a large team" },
];

export const COMPARE: NavLink[] = [
  { href: "/comparisons/seo-vs-aeo-vs-geo/", label: "SEO vs AEO vs GEO" },
  { href: "/comparisons/aeo-vs-geo/", label: "AEO vs GEO" },
  { href: "/comparisons/chatgpt-visibility-vs-google-rankings/", label: "ChatGPT visibility vs Google rankings" },
  { href: "/comparisons/agency-vs-in-house-seo/", label: "Agency vs in-house SEO" },
  { href: "/comparisons/programmatic-vs-manual-pages/", label: "Programmatic vs manual pages" },
  { href: "/comparisons/local-seo-vs-national-seo/", label: "Local SEO vs national SEO" },
  { href: "/comparisons/google-seo-vs-ai-search-visibility/", label: "Google SEO vs AI search visibility" },
  { href: "/comparisons/content-marketing-vs-seo-content/", label: "Content marketing vs SEO content" },
  { href: "/comparisons/zecadd-vs-freelance-seo/", label: "Zecadd vs freelance SEO" },
  { href: "/comparisons/zecadd-vs-traditional-seo-agency/", label: "Zecadd vs traditional SEO agency" },
];

export const INDUSTRIES: NavLink[] = [
  { href: "/industries/saas-seo/", label: "SaaS companies" },
  { href: "/industries/healthcare-seo/", label: "Healthcare" },
  { href: "/industries/law-firm-seo/", label: "Law firms" },
  { href: "/industries/professional-services-seo/", label: "Professional services" },
  { href: "/industries/hospitality-seo/", label: "Restaurants and caterers" },
  { href: "/industries/ecommerce-seo/", label: "E-commerce" },
  { href: "/industries/manufacturer-seo/", label: "Manufacturers" },
  { href: "/industries/real-estate-seo/", label: "Real estate" },
  { href: "/industries/education-seo/", label: "Education" },
  { href: "/industries/logistics-seo/", label: "Logistics" },
  { href: "/industries/recruitment-seo/", label: "Recruitment" },
  { href: "/industries/finance-seo/", label: "Finance" },
];

export const MARKETS: NavLink[] = [
  { href: "/markets/tamil-nadu/", label: "Tamil Nadu (all 38 districts)" },
  { href: "/markets/chennai/", label: "Chennai (25 areas)" },
  { href: "/markets/bengaluru/", label: "Bengaluru" },
  { href: "/markets/hyderabad/", label: "Hyderabad" },
  { href: "/markets/india-cities/", label: "20 Indian cities" },
  { href: "/markets/international/", label: "US, UK, UAE and 7 more markets" },
];

export const TRUST_PATHS = ["/team/", "/process/", "/reporting/", "/contact/", "/privacy/", "/terms/", "/disclaimer/", "/sitemap/"];

/** Every route that belongs to the search programme (home, About and Case studies stay on the solutions pages). */
export const SEARCH_ROUTES: string[] = [
  ...TRUST_PATHS,
  ...SERVICES.map((s) => s.href),
  ...LEARN.map((l) => l.href),
  ...PROBLEMS.map((l) => l.href),
  ...COMPARE.map((l) => l.href),
  ...MARKETS.map((l) => l.href),
  ...INDUSTRIES.map((l) => l.href),
];
