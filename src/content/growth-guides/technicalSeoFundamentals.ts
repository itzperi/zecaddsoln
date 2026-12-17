import type { ComparisonGuide } from "../types";

export const technicalSeoFundamentals: ComparisonGuide = {
  "slug": "technical-seo-fundamentals",
  "path": "/learn/technical-seo-fundamentals/",
  "crumb": "Technical SEO fundamentals",
  "kind": "guide",
  "title": "Technical SEO Fundamentals: Crawl, Index, Link | Zecadd",
  "description": "The core technical SEO checks in order: crawl access, indexing, canonicals, redirects, sitemaps and crawlable links, each tied to Google's documentation.",
  "h1": "Technical SEO fundamentals: the checks that come before everything else",
  "lead": "Technical SEO makes sure search engines can reach a page, read it and choose the right address for it. The checks run in order: crawl access, indexing, canonical and redirect signals, sitemaps and crawlable links. Later work such as content and links earns little if these fail.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "Pages are missing from Google",
        "You are planning a redesign or migration",
        "A site audit lists many technical errors"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want a prioritised technical fix list",
        "You need migration redirects planned",
        "You want the site checked for AI crawler access"
      ]
    }
  ],
  "blocks": [
    {
      "id": "access",
      "q": "How do you check that search engines can reach a page?",
      "answer": "Check that the page returns a normal success status, that robots.txt does not block it and that no noindex rule applies. Google's URL Inspection tool in Search Console shows how Google sees a specific page, and the site: search operator gives only a rough view of what is indexed.",
      "body": [
        "A noindex tag left over from development is one of the most common causes of missing pages. Google says robots rules and noindex settings can only be followed if crawlers are allowed to access the page, so a page blocked in robots.txt cannot have its noindex read. Check status codes in bulk with a crawler, then confirm key pages individually. Zecadd also compares the raw HTML with the rendered page, because text added late by scripts is easy for some crawlers to miss. Every check is logged."
      ],
      "sources": [
        {
          "label": "Google Search Central: SEO starter guide",
          "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
        },
        {
          "label": "Google Search Central: Robots meta tag, data-nosnippet, and X-Robots-Tag",
          "url": "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag"
        }
      ]
    },
    {
      "id": "canonical",
      "q": "How do canonicals and redirects signal the preferred address?",
      "answer": "Google lists redirects and rel canonical annotations as strong signals for the preferred address, and sitemap inclusion as a weak one. These signals can stack. Use a permanent redirect when a page has moved for good, and a canonical link where similar pages must stay live.",
      "body": [
        "Google keeps track of both the old and new address after a redirect, and which becomes canonical depends on signals such as whether the redirect was temporary or permanent. Server-side redirects are the most reliably understood type. Redirect old pages to the closest matching new page, not to the home page, and avoid long chains. After a migration, spot-check a sample of old addresses, and keep the redirect map in a document so the team can audit it later. Zecadd documents each redirect decision with its reason, the date and the person who approved it, so later teams can understand why the structure exists."
      ],
      "sources": [
        {
          "label": "Google Search Central: Specify a canonical URL",
          "url": "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"
        },
        {
          "label": "Google Search Central: Redirects and Google Search",
          "url": "https://developers.google.com/search/docs/crawling-indexing/301-redirects"
        }
      ]
    },
    {
      "id": "sitemaps",
      "q": "Do you need an XML sitemap?",
      "answer": "A sitemap helps search engines discover URLs, but it does not guarantee that every page is crawled or indexed. Google says sites of about five hundred pages or fewer that are well linked internally may not need one, while large, new or media-heavy sites benefit from one.",
      "body": [
        "Omitting a URL from the sitemap does not stop Google from crawling or indexing it if it finds the address through links. To keep a page out of search, noindex is the documented method. Include only addresses that should be indexed, with accurate last-modified dates, and keep the file current. This site publishes a sitemap and an HTML site map page so that crawlers and visitors can reach every page. Search Console shows which sitemap addresses Google has processed and any errors in the file. Errors are logged."
      ],
      "sources": [
        {
          "label": "Google Search Central: Learn about sitemaps",
          "url": "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview"
        }
      ]
    },
    {
      "id": "links",
      "q": "Why do crawlable links matter?",
      "answer": "Google can generally follow a link only if it is an anchor element with an href attribute. Links built from scripts or other elements may not be parsed. Pages with no crawlable internal links may never be found, so every important page should be reachable through normal links.",
      "body": [
        "Menus, footers and contextual links in the body all count, and descriptive anchor text helps explain the target page. Orphan pages, which nothing links to, are a common finding in audits. Google primarily finds pages through links from pages it already crawled, so a new site with few external links relies on its own internal linking and on submitted sitemaps. Zecadd maps internal links from a crawl, lists pages with few or no links and proposes where each should be linked from. Findings are dated and logged."
      ],
      "sources": [
        {
          "label": "Google Search Central: Link best practices for Google",
          "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
        }
      ]
    }
  ],
  "related": [
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "How Zecadd runs these checks."
    },
    {
      "href": "/learn/crawl-budget-explained/",
      "label": "Crawl budget explained",
      "note": "For large sites."
    },
    {
      "href": "/learn/internal-linking-for-seo/",
      "label": "Internal linking",
      "note": "Link the library together."
    },
    {
      "href": "/services/seo-audit/",
      "label": "SEO audit",
      "note": "A written review with a fix list."
    }
  ],
  "pillar": "/services/technical-seo-agency/"
};
