import type { ComparisonGuide } from "../types";

export const internalLinkingForSeo: ComparisonGuide = {
  "slug": "internal-linking-for-seo",
  "path": "/learn/internal-linking-for-seo/",
  "crumb": "Internal linking for SEO",
  "kind": "guide",
  "title": "Internal Linking for SEO: A Practical Guide | Zecadd",
  "description": "Internal links help search engines find and understand pages. Learn how to plan links, write anchor text, fix orphan pages and measure the result.",
  "h1": "Internal linking for SEO: how to plan and fix it",
  "lead": "Internal links connect a site's pages, and search engines follow them to discover and understand content. A sound plan links each important page from relevant pages, uses descriptive anchor text and avoids orphan pages, which have no links pointing to them and may never be found.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "Important pages get few impressions",
        "You publish often but nothing links to new pages",
        "You inherited a site with no structure"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want a link map and orphan list",
        "You need a plan for a large site",
        "You want changes tracked against queries"
      ]
    }
  ],
  "blocks": [
    {
      "id": "why",
      "q": "Why do internal links matter?",
      "answer": "Internal links let crawlers discover pages, show how pages relate and signal which pages matter most. A page with no internal links may not be found, and a page linked only from unimportant places is likely to be seen as less important by the site's owner and by search engines.",
      "body": [
        "Google states that it finds pages by following links, and that links should be crawlable anchor elements with an address, not scripts that act as links. Beyond discovery, the text of a link helps explain what the target page covers. Internal links also guide visitors, so they serve readers as well as crawlers. A common weakness is relying on menus alone, which treats every page the same. Contextual links inside the text of related pages carry more meaning, because they show which page answers the question raised at that point in the content."
      ],
      "sources": [
        {
          "label": "Google Search Central: Link best practices",
          "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable"
        }
      ]
    },
    {
      "id": "plan",
      "q": "How do you plan internal links across a site?",
      "answer": "Plan by listing the pages that should rank, then linking to each from the most relevant pages: guides link to the service page they support, service pages link to proof and related services, and hubs link to every child page. Keep important pages within a few clicks of the home page.",
      "body": [
        "Start with a crawl that exports every page, its inbound link count and its depth. Mark the priority pages and check whether they have enough links from relevant places. Create a short rule set: every guide links to one service page, every service page links to related guides and to the case studies, and every new page receives links from at least two existing pages at publication. Avoid adding dozens of links to a single page, which dilutes their value and confuses readers. The map should be reviewed when pages are added, merged or removed, since links to redirected addresses waste crawl effort."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Crawl the site",
            "text": "Export pages, depth and inbound links."
          },
          {
            "term": "Mark priorities",
            "text": "List the pages that should rank."
          },
          {
            "term": "Add contextual links",
            "text": "Link from relevant text to those pages."
          },
          {
            "term": "Set publishing rules",
            "text": "Two inbound links per new page."
          },
          {
            "term": "Review changes",
            "text": "Update when pages move or merge."
          }
        ]
      }
    },
    {
      "id": "anchors",
      "q": "How should anchor text be written?",
      "answer": "Write anchor text that describes the target page in a few natural words, such as local SEO services, not click here or a long sentence. Vary the wording naturally, avoid stuffing the same keyword every time, and make sure the link reads sensibly to a visitor.",
      "body": [
        "Descriptive anchors help search engines and screen reader users alike, since many assistive tools list links out of context. Generic anchors waste that opportunity. Over-optimised patterns, such as the same exact phrase repeated sitewide, can look manipulative and read poorly. Link to the most specific relevant page instead of the home page. Where an image is a link, its alt text acts as the anchor. After a redesign or migration, check that internal links point to final addresses, not through redirects, and that none point to pages that have been removed."
      ]
    },
    {
      "id": "orphans",
      "q": "How do you find and fix orphan pages?",
      "answer": "Find orphan pages by comparing the sitemap and analytics or Search Console URLs against a crawl that follows links, because pages that appear in the first two but not the crawl have no internal links. Fix each by linking it, merging it or removing it.",
      "body": [
        "Decide first whether the page deserves to exist. A page that earns impressions or enquiries should be linked from relevant pages and from a hub. A page that duplicates another should be merged with a permanent redirect. A page with no value can be removed with an appropriate status code. Track the effect by watching indexing and impressions for the pages concerned over several weeks, and log the change date. Internal linking is rarely a dramatic lever, but it is one of the few ranking-related tasks fully within a site owner's control, and it costs nothing beyond careful editing."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "Technical and content work."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Crawl and index checks."
    },
    {
      "href": "/problems/how-to-fix-thin-location-pages/",
      "label": "How to fix thin location pages",
      "note": "Audit and merge."
    },
    {
      "href": "/learn/core-web-vitals-explained/",
      "label": "Core Web Vitals explained",
      "note": "Speed targets."
    }
  ],
  "pillar": "/services/seo-agency/"
};
