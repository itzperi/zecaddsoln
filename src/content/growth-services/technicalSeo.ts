import type { ServicePillar } from "../types";

export const technicalSeo: ServicePillar = {
  slug: "technical-seo-agency",
  path: "/services/technical-seo-agency/",
  crumb: "Technical SEO Agency",
  title: "Technical SEO Agency: Crawl, Speed and Schema | Zecadd",
  description:
    "Technical SEO that makes a site crawlable, indexable and fast, with schema that matches the page, for Google and AI crawlers. Book a 15-minute call.",
  h1: "Technical SEO agency: crawlable, fast and readable by AI",
  lead:
    "Zecadd is a technical SEO agency that fixes the crawl, index, speed and structured-data problems that stop good pages from ranking or being cited. Zecadd builds its own sites as static HTML so that text is present before any script runs, and applies the same standard when auditing a client site.",
  serviceType: "Technical search engine optimization",
  keywords: ["Technical SEO", "Core Web Vitals", "Crawlability", "Structured data", "JavaScript rendering"],
  blocks: [
    {
      id: "technical-scope",
      q: "What does a technical SEO audit from Zecadd cover?",
      answer:
        "A Zecadd technical SEO audit covers crawling, indexing, rendering, speed, structured data, internal links and security, in that order. Each finding is labelled measured, observed or unknown, ranked by effect and effort, and delivered with the evidence that shows why it matters.",
      body: [
        "Crawling checks robots rules, status codes, redirect chains and sitemaps. Indexing checks canonical tags, noindex directives and duplicate or thin pages. Rendering compares raw HTML with the displayed page, because text added late by scripts is easy for crawlers to miss. Speed work uses field data where traffic allows. Structured data is validated against visible content. Internal links are mapped so that important pages receive support. Security basics include HTTPS and clean redirects. The output is a prioritised fix list that a developer can act on directly, with a retest after each change.",
      ],
    },
    {
      id: "core-web-vitals",
      q: "What Core Web Vitals targets does Zecadd work toward?",
      answer:
        "Zecadd works toward the thresholds Google publishes as good: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint within 200 milliseconds, and Cumulative Layout Shift within 0.1, measured at the 75th percentile of real visits. Lab tests guide fixes, but field data decides whether a page passes.",
      body: [
        "Typical causes are oversized images, render-blocking scripts, slow server responses, late-loading fonts and layout shifts from elements without reserved space. Fixes start with the largest effect, such as a delayed hero image, and each is retested. Sites with little traffic have no field data, so lab results are used with that caveat stated. Core Web Vitals are one signal among many, and Google says relevance can outweigh them, so Zecadd does not present speed work as a ranking guarantee. It also helps real visitors, which is reason enough to do it.",
      ],
      sources: [{ label: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" }],
    },
    {
      id: "ai-crawlers",
      q: "How does technical SEO help AI crawlers read a site?",
      answer:
        "Technical SEO helps AI crawlers by keeping robots rules open to the search agents that drive citations, serving key text in the initial HTML, and keeping pages free of logins and pop-ups that block retrieval. These are the same fixes that help Google, applied with the AI agents' documented names in mind.",
      body: [
        "OpenAI, Perplexity and Anthropic publish the names of their crawlers, and each explains which agent indexes pages and which fetches a page for a user. Zecadd reviews the robots file for rules that block them by accident, often left by a security plugin or a migration. Where server logs are available, they show which agents actually visit. Static or server-rendered pages are the safest choice because many crawlers do not run scripts. An llms.txt file can summarise the site, but Google does not use it, so Zecadd treats it as optional.",
      ],
      sources: [{ label: "OpenAI: Overview of OpenAI crawlers", url: "https://platform.openai.com/docs/bots" }],
    },
    {
      id: "schema-delivery",
      q: "How does Zecadd implement structured data safely?",
      answer:
        "Zecadd writes structured data in JSON-LD that matches the visible text, connects every page to one organisation identifier, and validates it before release. Markup for content that visitors cannot see, or for reviews that do not exist, is never added, because it breaches Google's policies.",
      body: [
        "The usual set is Organization, WebSite, WebPage, BreadcrumbList and Service, with Article for guides. Zecadd checks that every referenced identifier is defined somewhere in the site and that the same organisation details appear on every page. Plugins that output conflicting or duplicate blocks are replaced or reconfigured. After release, Search Console's enhancement reports show errors found at scale, and a change log links any drop in eligibility to the specific edit that caused it. Markup supports understanding and eligibility, and it does not guarantee a rich result or any citation.",
      ],
      sources: [{ label: "Google Search Central: Introduction to structured data markup", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" }],
    },
  ],
  related: [
    { href: "/services/seo-agency/", label: "SEO agency", note: "Technical work inside a full programme." },
    { href: "/learn/what-is-schema-markup/", label: "What is schema markup?", note: "Structured data explained." },
    { href: "/services/geo-agency/", label: "GEO agency", note: "Crawler access and entity data for AI." },
    { href: "/problems/why-is-my-website-not-ranking-on-google/", label: "Why am I not ranking?", note: "Index, intent and competition." },
  ],
};
