import { SEARCH_ROUTES } from "./search-site";
/**
 * Locked entity facts (ARCHITECTURE.md §1). Every page, JSON-LD node, llms.txt line and sitemap entry reads
 * from here. Change a fact here and nowhere else.
 */
export const SITE = {
  url: "https://solutions.zecadd.com",
  name: "Zecadd",
  flagship: "https://www.zecadd.com",
  /** Final (non-redirecting) flagship URL: apex zecadd.com 308-redirects to www. Used as Organization.url.
   * @ids match the live flagship JSON-LD (Observed 2026-11-26: https://www.zecadd.com/#organization). */
  flagshipUrl: "https://www.zecadd.com/",
  /** Public phone, identical to the Google Business Profile. */
  telephone: "+91 94444 20367",
  /** Public base city (GBP is a hidden-address service-area business: never publish the street address). */
  baseCity: "Chennai, Tamil Nadu, India",
  orgId: "https://www.zecadd.com/#organization",
  flagshipWebsiteId: "https://www.zecadd.com/#website",
  websiteId: "https://solutions.zecadd.com/#website",
  email: "teamzecadd@gmail.com",
  bookingUrl: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1N0xiEV8QGsuMMb4FRvdOMtHz2ZCJz9xiIAIS0HUSfikIk6i_QksoqCqUEcDU9K-tudhWvI92r",
  /** WhatsApp click-to-chat (inbound only: never send unsolicited WhatsApp messages). */
  whatsappLabel: "Message us on WhatsApp",
  whatsappUrl: "https://wa.me/919444420367?text=Hi%20Zecadd%2C%20I%27d%20like%20to%20talk%20about%20my%20website%27s%20AI%20and%20search%20visibility.",
  bookingLabel: "Book a Discovery Call",
  /** ARCHITECTURE.md §1.3, 27 words. Repeat verbatim; never paraphrase. */
  entityDescription:
    "Zecadd is a software engineering firm building custom software, private AI systems, AI voice agents, 21 CFR Part 11 SOP software, and SEO, AEO and GEO programs.",
  /** Visible "Last updated" label and schema dateModified. Change only with a real prose change. */
  lastUpdatedLabel: "December 2026",
  /**
   * Fixed content dates (never generated at build time: CLAUDE.md §4 deceptive-freshness gate).
   * datePublished = the day this content was finalised; change dateModified only with a real prose change.
   */
  dateModified: "2026-12-17",
  datePublished: "2026-11-26",
  /** Static social card in /public (1200×630). */
  ogImage: { path: "/og-zecadd.png", width: 1200, height: 630, alt: "Zecadd Solutions: custom software, private AI, Part 11 SOP software and AI-search engineering" },
  /**
   * sameAs: verified profile URLs only (ARCHITECTURE.md §1.2). Slots ready, filled when the owner confirms:
   * LinkedIn company page, GitHub org, Crunchbase, Clutch, GoodFirms, Wikidata item (https://www.wikidata.org/wiki/Q…).
   */
  sameAs: [] as string[],
  /** Same logo URL the flagship Organization node declares. */
  logo: "https://www.zecadd.com/logo.png",
  /** City-level public address only (identical to www.zecadd.com); never a street or PIN code. */
  address: { locality: "Chennai", region: "Tamil Nadu", country: "IN" },
  /** Markets the flagship Organization node states (Observed: archive site.snapshot.ts). */
  orgAreaServed: ["India", "United States"],
} as const;

/** Flagship pages linked from header, footer, /about/ and /case-studies/ so authority flows back to www. */
export const FLAGSHIP_LINKS: NavLink[] = [
  { href: "https://www.zecadd.com/", label: "Zecadd studio home" },
  { href: "https://www.zecadd.com/custom-software-ai/", label: "Custom software & AI (studio)" },
  { href: "https://www.zecadd.com/seo-aeo-geo/", label: "SEO, AEO & GEO (studio)" },
  { href: "https://www.zecadd.com/pharma-sop/", label: "Pharma SOP platform (studio)" },
];

/**
 * Dark-launch switch for the search programme (SEO, AEO and GEO pages from the growth-site branch).
 * true (default since 2026-12-17): the pages are indexable, listed, and linked from the header, footer and home page.
 * false (set NEXT_PUBLIC_GROWTH_LIVE=0 at build time): they are built but noindex and left out of the nav, sitemap.xml and llms.txt.
 */
export const GROWTH_LIVE = process.env.NEXT_PUBLIC_GROWTH_LIVE !== "0";

export const abs = (path: string) => `${SITE.url}${path}`;

export type NavLink = { href: string; label: string; short?: string };

export const SERVICES: NavLink[] = [
  { href: "/services/custom-software-engineering/", label: "Custom Software Engineering", short: "Custom software" },
  { href: "/services/ai-systems-private-rag/", label: "AI Systems & Private RAG", short: "Private AI & RAG" },
  { href: "/services/ai-voice-agents/", label: "AI Voice Agents", short: "AI voice agents" },
  { href: "/services/pharma-sop-software-21-cfr-part-11/", label: "Pharma SOP Software (21 CFR Part 11)", short: "Pharma SOP software" },
  { href: "/services/seo-aeo-geo-agency/", label: "SEO, AEO & GEO Agency", short: "SEO, AEO & GEO" },
];

export const REGIONS: NavLink[] = [
  { href: "/regions/united-states/", label: "United States", short: "FDA Part 11" },
  { href: "/regions/united-kingdom/", label: "United Kingdom", short: "MHRA GxP" },
  { href: "/regions/europe/", label: "Europe", short: "EU Annex 11" },
  { href: "/regions/uae/", label: "UAE", short: "MOHAP · PDPL" },
  { href: "/regions/india/", label: "India", short: "Schedule M" },
  { href: "/regions/singapore/", label: "Singapore", short: "HSA · PDPA" },
  { href: "/regions/malaysia/", label: "Malaysia", short: "NPRA · PDPA" },
  { href: "/regions/australia/", label: "Australia", short: "TGA · APPs" },
  { href: "/regions/sri-lanka/", label: "Sri Lanka", short: "NMRA" },
];

export const COMPARISONS: NavLink[] = [
  { href: "/compare/21-cfr-part-11-vs-eu-annex-11-sop-software/", label: "21 CFR Part 11 vs EU Annex 11" },
  { href: "/compare/cloud-eqms-vs-on-premise-air-gapped-sop/", label: "Cloud eQMS vs on-premise SOP" },
  { href: "/compare/seo-vs-aeo-vs-geo-for-b2b/", label: "SEO vs AEO vs GEO for B2B" },
  { href: "/compare/custom-ai-voice-agents-vs-saas-voice-bots/", label: "Custom voice agents vs SaaS bots" },
  { href: "/guides/21-cfr-part-11-and-eu-annex-11-sop-checklist/", label: "Part 11 & Annex 11 SOP checklist" },
];

/** Routes that exist in this build. sitemap.xml and llms.txt list only these. */
export const SOLUTIONS_ROUTES = [
  "/",
  "/about/",
  "/case-studies/",
  ...SERVICES.map((s) => s.href),
  ...REGIONS.map((r) => r.href),
  ...COMPARISONS.map((c) => c.href),
  "/industries/real-estate/",
];

/** Routes listed in sitemap.xml and llms.txt: the solutions routes, plus the search programme once GROWTH_LIVE is on. */
export const BUILT_ROUTES = GROWTH_LIVE ? [...SOLUTIONS_ROUTES, ...SEARCH_ROUTES] : SOLUTIONS_ROUTES;
