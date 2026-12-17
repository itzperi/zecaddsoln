import type { ComparisonGuide } from "../types";

export const crawlBudgetExplained: ComparisonGuide = {
  "slug": "crawl-budget-explained",
  "path": "/learn/crawl-budget-explained/",
  "crumb": "Crawl budget explained",
  "kind": "guide",
  "title": "Crawl Budget Explained: When It Matters, How to Fix | Zecadd",
  "description": "Crawl budget is how much Google will crawl on a site. Learn who needs to worry, what wastes it and which fixes Google recommends, with sources.",
  "h1": "What is crawl budget, and does your site need to worry about it?",
  "lead": "Crawl budget is the amount of crawling Google is willing and able to do on a site, set by server capacity and by demand for its pages. Most small sites never need to manage it, and this guide shows how to tell, what wastes it and which fixes Google recommends.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "Search Console shows many pages discovered but not indexed",
        "Your site has filters, sorting or tens of thousands of URLs",
        "A developer mentions crawl budget as the cause"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want crawl logs and Search Console reviewed together",
        "You need a URL inventory and rules by pattern",
        "You want to know if budget is really the problem"
      ]
    }
  ],
  "blocks": [
    {
      "id": "definition",
      "q": "What is crawl budget?",
      "answer": "Crawl budget is the number of URLs Google can and wants to crawl on a site. Google says it is determined by two elements: the crawl capacity limit, which protects the server from overload, and crawl demand, which reflects how much Google wants to crawl the site's pages.",
      "body": [
        "Google also notes that not every crawled page will necessarily be indexed, since each page must be evaluated afterwards. The capacity limit goes up or down with how quickly and reliably the server responds: server errors and rate-limiting signals such as HTTP 429 make Google crawl less. Demand depends on factors unique to each crawler. The practical meaning is that a fast, reliable server and a clean list of worthwhile URLs give crawlers less reason to hold back, while a slow server or a mass of useless addresses gives them more."
      ],
      "sources": [
        {
          "label": "Google Search Central: Managing crawl budget for large sites",
          "url": "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget"
        }
      ]
    },
    {
      "id": "who",
      "q": "Which sites need to manage crawl budget?",
      "answer": "Google describes its crawl budget guide as advanced and aimed mainly at large sites with a million or more pages changing weekly, medium or larger sites with ten thousand or more pages changing daily, and sites with many URLs listed as discovered but currently not indexed. Google says these numbers are rough, not thresholds.",
      "body": [
        "For most small business sites, the first suspect should be something else: pages that are not linked, thin or duplicate content, or a noindex tag left from development. Google says that for sites not in the groups above, keeping the sitemap up to date and checking the page indexing report regularly is generally adequate. A site with filters, internal search results or calendar pages can still create huge numbers of addresses, so a URL inventory is worth doing before assuming the site is safe."
      ],
      "sources": [
        {
          "label": "Google Search Central: Managing crawl budget for large sites",
          "url": "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget"
        }
      ]
    },
    {
      "id": "waste",
      "q": "What wastes crawl budget, and what does Google recommend?",
      "answer": "Google recommends consolidating duplicate content, blocking unimportant URLs with robots rules, returning 404 or 410 for permanently removed pages, fixing soft 404 errors, avoiding long redirect chains, keeping sitemaps current and making pages efficient to load. Google advises against using noindex to save budget.",
      "body": [
        "The reason is that Google still requests a page before it sees a noindex tag, so the crawl is spent anyway. Blocking by robots rules prevents the request, and Google says blocked URLs stay in the crawl queue longer than removed ones. Google also says robots rules should not be used to shuffle budget around temporarily, since freed capacity is not reassigned unless the site is already reaching its limit. Faceted navigation and sort parameters are common sources, and the rules should be tested on a sample before sitewide use."
      ],
      "sources": [
        {
          "label": "Google Search Central: Managing crawl budget for large sites",
          "url": "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget"
        },
        {
          "label": "Google Search Central: Managing crawling of faceted navigation URLs",
          "url": "https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation"
        }
      ],
      "list": {
        "ordered": false,
        "items": [
          {
            "term": "Consolidate",
            "text": "Merge duplicate content and use redirects."
          },
          {
            "term": "Block",
            "text": "Use robots rules for URLs with no search value."
          },
          {
            "term": "Remove",
            "text": "Return 404 or 410 for permanently removed pages."
          },
          {
            "term": "Repair",
            "text": "Fix soft 404 errors and long redirect chains."
          },
          {
            "term": "Speed up",
            "text": "Faster, cached pages let Google read more."
          },
          {
            "term": "Keep current",
            "text": "Maintain sitemaps with accurate lastmod dates."
          }
        ]
      }
    },
    {
      "id": "diagnose",
      "q": "How do you check whether crawl budget is a problem?",
      "answer": "Check the page indexing report for large groups of discovered but not indexed URLs, compare crawled addresses in server logs with the pages that matter, and look for server errors or slow responses. If important pages are crawled and indexed promptly, crawl budget is probably not the cause.",
      "body": [
        "Logs show what Google requests, including parameter URLs and redirect chains that never appear in a crawl tool. Compare the share of requests spent on valuable pages with the share spent on filters, sorts and old addresses. Check the time between publishing a page and its first crawl. If a page is crawled but not indexed, the cause is more likely quality or duplication than budget. Zecadd reports these findings as measured from logs and Search Console, and labels anything it cannot access as unknown. Findings are dated."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Crawl, index and render checks."
    },
    {
      "href": "/learn/technical-seo-fundamentals/",
      "label": "Technical SEO fundamentals",
      "note": "The core checks in order."
    },
    {
      "href": "/industries/ecommerce-seo/",
      "label": "SEO for e-commerce",
      "note": "Faceted navigation."
    },
    {
      "href": "/learn/internal-linking-for-seo/",
      "label": "Internal linking",
      "note": "Help crawlers find pages."
    }
  ],
  "pillar": "/services/technical-seo-agency/"
};
