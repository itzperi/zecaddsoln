import type { ComparisonGuide } from "../types";

export const howToFixThinLocationPages: ComparisonGuide = {
  "slug": "how-to-fix-thin-location-pages",
  "path": "/problems/how-to-fix-thin-location-pages/",
  "crumb": "How to fix thin location pages",
  "kind": "guide",
  "title": "Fix Thin Location Pages Without Losing Rankings | Zecadd",
  "description": "Thin location pages with swapped city names can harm a site. Learn how to audit them, merge or improve each one, and keep local visibility intact.",
  "h1": "How do you fix thin location pages?",
  "lead": "Thin location pages repeat the same text with a different place name and add no information for the visitor. Fix them by auditing each page for real local value, then improving the ones that have it, merging the rest into a hub and redirecting the old addresses, instead of deleting everything at once.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "You have dozens of near-identical city pages",
        "Location pages get impressions but no enquiries",
        "You were told to add more city pages"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want each page assessed before changes",
        "You need a redirect map",
        "You want a hub designed to replace the pages"
      ]
    }
  ],
  "blocks": [
    {
      "id": "why-harmful",
      "q": "Why can thin location pages harm a website?",
      "answer": "Google's spam policies describe doorway abuse as pages made to rank for similar searches that lead users to the same place, and scaled content abuse as producing many pages that add little value. Pages that differ only by place name can fall under both and weaken trust in the whole site.",
      "body": [
        "Even without a manual action, such pages dilute the site. Search engines may choose not to index many of them, or may treat them as duplicates and show only one. Visitors who land on a page with no real local information leave, and the signals from that behaviour are poor. The pages also consume crawling attention that better pages could use. A page earns its place by telling a visitor something specific to that place: who is served, what is different, which facts are verifiable. When none can be written truthfully, the page should not exist as a separate address."
      ],
      "sources": [
        {
          "label": "Google Search Central: Spam policies for Google web search",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        }
      ]
    },
    {
      "id": "audit",
      "q": "How do you audit location pages before changing them?",
      "answer": "List every location page with its impressions, clicks, enquiries, backlinks and word count, then compare the text for overlap. Pages with real traffic or links need care, pages with no value are candidates to merge, and the audit should record what each page offers that others do not.",
      "body": [
        "Export performance data from Search Console and analytics for a period of at least three months, so that seasonal swings do not mislead. Mark pages that bring enquiries, even if few, because they may serve a real local need. Run a text comparison to find pages that share most of their sentences. Check whether each place has verifiable facts to add, such as a service area, a nearby customer story with permission, or local regulations that genuinely differ. If a place has none, a section on a hub page is a better home. Keep a spreadsheet of decisions so each change can be traced."
      ]
    },
    {
      "id": "fix-options",
      "q": "What are the options for each page?",
      "answer": "Each page gets one of three outcomes: improve it with verified local facts, merge it into a hub and redirect the old address with a permanent redirect, or remove it with a proper status code if it never had value. Redirect only to a closely matching page, not to the home page.",
      "body": [
        "Improvement means adding information a visitor would want: the area served, how remote delivery works, proof from the area if real, and answers to questions asked there. Merging concentrates the signals on one stronger page, and a permanent redirect sends visitors to it and tells Google the target should be the canonical page. Removal suits pages with no traffic, links or purpose, and a gone status tells search engines it is intentional. Update internal links so nothing points at redirected addresses. Zecadd's Tamil Nadu hub applies this approach: one page lists all districts and promises dedicated pages only where verified facts exist."
      ],
      "sources": [
        {
          "label": "Google Search Central: Redirects and Google Search",
          "url": "https://developers.google.com/search/docs/crawling-indexing/301-redirects"
        }
      ]
    },
    {
      "id": "local-visibility",
      "q": "How do you keep local visibility while fixing the pages?",
      "answer": "Keep local visibility by protecting the Google Business Profile, preserving pages that earn enquiries, and making changes in stages with checks between them. Map results depend mainly on the profile, so removing weak website pages rarely harms them, but the changes should still be monitored.",
      "body": [
        "Change a small group first, such as ten pages, and watch indexing, impressions and enquiries for several weeks before continuing. Confirm that redirects resolve in one step and that the sitemap lists only live, canonical addresses. Keep the business name, address or service area and phone number consistent everywhere. Never add a virtual office or a fake address to justify another location page. If the business really has several locations, each needs its own profile and a page with real details such as staff, hours and photographs. Report the changes with dates so the effect of each stage is visible."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/local-seo-agency/",
      "label": "Local SEO agency",
      "note": "Profile, map and local pages."
    },
    {
      "href": "/markets/tamil-nadu/",
      "label": "Tamil Nadu hub",
      "note": "One hub instead of 38 clones."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Redirects and indexing."
    },
    {
      "href": "/problems/why-is-my-website-not-ranking-on-google/",
      "label": "Why am I not ranking?",
      "note": "Index, intent and competition."
    }
  ],
  "pillar": "/services/local-seo-agency/"
};
