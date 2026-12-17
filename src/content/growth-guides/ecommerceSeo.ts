import type { ComparisonGuide } from "../types";

export const ecommerceSeo: ComparisonGuide = {
  "slug": "ecommerce-seo",
  "path": "/industries/ecommerce-seo/",
  "crumb": "SEO for e-commerce",
  "kind": "guide",
  "title": "SEO and AI Visibility for E-commerce Stores | Zecadd",
  "description": "E-commerce search work: category and product pages, product structured data, faceted navigation, feeds and AI answers, with honest limits and no proof claims.",
  "h1": "SEO, AEO and GEO for e-commerce stores",
  "lead": "Online stores win search traffic through category pages, product pages and clean feeds, and they lose it through duplicate URLs and thin listings. Zecadd's e-commerce work centres on crawl control, product structured data and content that helps a buyer choose. Zecadd has no captured e-commerce results yet.",
  "decisions": [
    {
      "option": "This page helps when",
      "when": [
        "Your store has thousands of URLs",
        "Category pages do not rank",
        "Products are missing from search or assistants"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want a crawl and index audit",
        "You need product markup checked",
        "You want category content rewritten"
      ]
    }
  ],
  "blocks": [
    {
      "id": "structure",
      "q": "How should an e-commerce site be structured for search?",
      "answer": "A store should have a clear hierarchy from categories to subcategories to products, with one canonical URL for each product, descriptive category pages that help a buyer choose, and internal links that point to the pages that should rank. Category pages usually matter more than individual products.",
      "body": [
        "Buyers search for types of product more often than for model names, so categories are the main entry point. A category page needs more than a grid: a short explanation of how to choose, key attributes, and links to the main subcategories. Product pages need unique descriptions, specifications, clear availability and shipping information, and honest reviews if the store has them. Duplicate content from manufacturers' text weakens a page, so key products deserve original copy. Out-of-stock pages should be handled deliberately, with a redirect, a replacement link or an explicit status, instead of being left to confuse search engines."
      ]
    },
    {
      "id": "faceted",
      "q": "How do you control faceted navigation and duplicate URLs?",
      "answer": "Control them by deciding which filter combinations deserve their own page, giving those a clean URL and unique content, and keeping the rest out of crawling, where Google lists robots rules as the first choice and says canonical tags are less effective over time. Without control, filters can create millions of near-duplicate addresses.",
      "body": [
        "Sorting, filtering and tracking parameters multiply URLs quickly. Search engines may spend their attention on those instead of the products that matter, and signals scatter across duplicates. The first step is to measure: which parameter URLs are crawled and which are indexed, using Search Console and server logs. Then decide on rules by pattern. A filter such as colour may deserve a page where people search for it, while a sort order never does. Google documents how to manage faceted navigation, and the rules should be tested on a sample before being applied sitewide."
      ],
      "sources": [
        {
          "label": "Google Search Central: Managing crawling of faceted navigation URLs",
          "url": "https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation"
        }
      ]
    },
    {
      "id": "markup",
      "q": "How does product structured data and a feed help visibility?",
      "answer": "Product structured data describes price, availability, ratings and identifiers in a machine-readable way, and a product feed in Google Merchant Center supplies the same information for shopping surfaces. Both must match the visible page, and neither guarantees a rich result or a placement.",
      "body": [
        "Google documents the properties it supports for product snippets and merchant listings, and requirements differ between them. Prices and availability must be accurate and current, because mismatches between markup and the visible page can cause errors. Ratings markup is only appropriate for genuine reviews of the product shown. Identifiers such as brand and product codes help systems match products across sources. After release, check Search Console's enhancement reports and the Merchant Center diagnostics for errors, and keep the feed and the page data generated from one single source so they always stay aligned with each other."
      ],
      "sources": [
        {
          "label": "Google Search Central: Product structured data",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/product"
        }
      ]
    },
    {
      "id": "ai-answers",
      "q": "How do AI assistants affect e-commerce visibility?",
      "answer": "Assistants increasingly answer product-choice questions with a short list of options and sources, so clear specifications, honest comparisons and independent reviews matter. Stores can check how assistants describe their products and which sites they cite, then fix gaps in their own data and presence.",
      "body": [
        "Run a fixed set of buyer prompts, such as the best product for a particular need, in several assistants on different days, and record which stores and review sites are named. If third-party lists dominate, the practical route is to provide accurate information to those sources and to publish comparison and guide content that is genuinely useful. Make sure crawlers can reach the product pages and that prices and availability are readable in the HTML. No assistant behaviour is guaranteed, and results vary by run. Report observations with dates, and treat any single result as one data point."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Crawl, index and schema."
    },
    {
      "href": "/comparisons/programmatic-vs-manual-pages/",
      "label": "Programmatic vs manual pages",
      "note": "Scaled page risks."
    },
    {
      "href": "/learn/what-is-schema-markup/",
      "label": "What is schema markup?",
      "note": "Structured data basics."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "Audit across assistants."
    }
  ],
  "pillar": "/services/technical-seo-agency/"
};
