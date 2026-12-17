import type { ServicePillar } from "../types";

export const internationalSeo: ServicePillar = {
  slug: "international-seo-agency",
  path: "/services/international-seo-agency/",
  crumb: "International SEO Agency",
  title: "International SEO Agency for Multi-Country Search | Zecadd",
  description:
    "International SEO for businesses selling in several countries: structure, hreflang, honest remote positioning and AI visibility by market. Book a short call.",
  h1: "International SEO agency: be found in each country you sell in",
  lead:
    "Zecadd is an international SEO agency that plans country and language structure, sets up hreflang, and builds market pages that hold real differences between countries. The team works remotely from Chennai, India, and describes delivery honestly, with no local office or address that does not exist.",
  serviceType: "International search engine optimization",
  keywords: ["International SEO", "Hreflang", "Multi-country SEO", "Multilingual SEO", "Remote delivery"],
  blocks: [
    {
      id: "intl-structure",
      q: "How does Zecadd decide the structure for a multi-country site?",
      answer:
        "Zecadd compares country domains, subdomains and subfolders against the client's resources and against real differences between markets. Most businesses are best served by subfolders on one domain, with separate country pages only where currency, regulation, availability or delivery truly differ. The decision and its reasons are written down.",
      body: [
        "If the content for two English-speaking countries is the same, one page often serves both better than two near-duplicates that compete. Where differences are real, such as pricing in local currency, legal requirements or service coverage, a separate page earns its address. The audit checks existing country pages for overlap, reviews Search Console by country and flags pages that rank in the wrong market. Hreflang annotations are then planned for the versions that exist, with return links and an x-default fallback where needed. Zecadd has no captured international client results yet, and the case studies page says what it can show.",
      ],
    },
    {
      id: "intl-hreflang",
      q: "What does hreflang setup involve?",
      answer:
        "Hreflang setup lists every language and region version of a page, including the page itself, using valid codes, with return links between all versions. Annotations go in the page head, HTTP headers or the sitemap. Zecadd tests them with a crawler and rechecks after template changes.",
      body: [
        "Common faults are missing return links, invalid codes, annotations pointing to redirected or noindexed addresses and sets that differ between versions. Google describes hreflang as a way to point users to the right version, and it does not detect page language from the annotation or the language attribute. Each version should also carry matching entity details, so the organisation is described identically in every market. Zecadd documents the annotation scheme, so a client's developers can maintain it when pages are added, and the report lists any versions that Search Console shows as indexed in the wrong country.",
      ],
      links: [{ href: "/learn/international-seo-hreflang/", label: "International SEO and hreflang guide" }],
    },
    {
      id: "intl-remote",
      q: "How does Zecadd serve countries it has no office in?",
      answer:
        "Zecadd works remotely from Chennai, India, and states that plainly on every market page. Each page explains time-zone cover, communication rhythm, reporting cadence and how an engagement runs across borders. There are no virtual addresses, borrowed phone numbers or location pages that imply a presence the company does not have.",
      body: [
        "Buyers generally accept remote delivery when it is specific: the hours that overlap with their working day, how calls are scheduled, where reports are shared and how approvals work. Clients are advised to follow the same rule for their own profiles, since Google's Business Profile guidelines make virtual offices ineligible, and fake addresses risk suspension. Where a client does have a real office in a country, a profile and page can reflect it. Where it does not, the site describes how it serves that country, and market pages are built only when there are facts specific to that market.",
      ],
      links: [{ href: "/markets/tamil-nadu/", label: "Tamil Nadu hub" }],
    },
    {
      id: "intl-ai",
      q: "How is international visibility measured, including in AI assistants?",
      answer:
        "Zecadd reports Search Console performance by country and page, enquiries by country and service, and dated AI answer logs run for each target market. Assistants answer differently by country and language, so each market gets its own prompts. Results are observations from specific runs, not rankings.",
      body: [
        "The baseline uses a fixed prompt set per market, run on several days, with the assistant, settings, date and cited sources recorded. Differences between countries are reported as observed, with unknown figures labelled unknown. Free tools cover some languages poorly, so volume estimates are treated as rough and replaced by Search Console data as it accumulates. A ninety-day review decides which markets justify more pages and which should be merged into a shared page. Zecadd does not promise rankings, citations or a number of leads in any country.",
      ],
    },
  ],
  related: [
    { href: "/learn/international-seo-hreflang/", label: "International SEO and hreflang", note: "Structure and annotation guide." },
    { href: "/learn/tamil-seo-guide/", label: "Tamil SEO guide", note: "Language and measurement." },
    { href: "/services/seo-agency/", label: "SEO agency", note: "Technical and commercial-page foundations." },
    { href: "/services/ai-search-visibility-agency/", label: "AI search visibility agency", note: "Audit across assistants." },
  ],
};
