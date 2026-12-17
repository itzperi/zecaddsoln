import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export const dynamic = "force-static";

/** master-seo-aeo-geo §3.1: the 14 search/user-fetch agents plus Google-Extended, all allowed. */
const AI_AND_SEARCH_AGENTS = [
  "Googlebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Bingbot",
  "Applebot",
  "Meta-WebIndexer",
  "Meta-ExternalFetcher",
  "Amzn-SearchBot",
  "MistralAI-Index",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_AGENTS, allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      // Training-only crawlers: allowed, matching zecadd.com's archived policy (ARCHITECTURE decision 6 pending).
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
