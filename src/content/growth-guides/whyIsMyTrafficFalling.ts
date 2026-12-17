import type { ComparisonGuide } from "../types";

export const whyIsMyTrafficFalling: ComparisonGuide = {
  "slug": "why-is-my-traffic-falling",
  "path": "/problems/why-is-my-traffic-falling/",
  "crumb": "Why is my traffic falling?",
  "kind": "guide",
  "title": "Why Is My Website Traffic Falling? How to Diagnose | Zecadd",
  "description": "A step-by-step way to find why organic traffic is falling: tracking faults, seasonality, indexing, updates, intent and AI answers, checked in order.",
  "h1": "Why is my website traffic falling?",
  "lead": "Organic traffic falls for a handful of reasons: broken tracking, normal seasonality, pages dropping out of the index, ranking losses after an update or a competitor's gain, changed search intent, and answers shown directly in results. Checking them in that order separates real losses from reporting problems.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "Sessions dropped and you do not know why",
        "Impressions and clicks moved differently",
        "A recent site change might be involved"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want the cause confirmed from Search Console",
        "You need a recovery plan in order of effect",
        "You want changes logged against the data"
      ]
    }
  ],
  "blocks": [
    {
      "id": "verify",
      "q": "How do you confirm the drop is real?",
      "answer": "Confirm the drop by comparing Search Console clicks with analytics sessions for the same dates and checking that the analytics tag still fires on every page. If Search Console is steady while analytics fell, the cause is probably tracking, not search performance.",
      "body": [
        "Common tracking faults include a removed tag after a redesign, a consent banner that blocks measurement, a changed domain or a filter that excludes traffic. Compare like periods: last year's same weeks, because seasonality is common, not just the previous month. Check device and country splits for a pattern, such as a fall only on mobile or only from one country. Record exact dates, since the date of a drop is the best clue to its cause. Only after this check is it worth investigating search causes, otherwise effort goes into fixing a problem that exists only in a report."
      ]
    },
    {
      "id": "search-causes",
      "q": "Which search-related causes should you check next?",
      "answer": "Check indexing first, then ranking changes, then updates. In Search Console, look at the Pages report for newly excluded URLs, the Performance report for the queries and pages that lost clicks, and Google's Search Status Dashboard for confirmed ranking updates around the date of the fall.",
      "body": [
        "Pages can fall out of the index after a stray noindex tag, a robots rule, a canonical change or a migration without redirects. Losses concentrated on a few pages point to page-level causes, while a broad fall that begins on an update date suggests a quality or relevance reassessment. A competitor's new page may also have taken a position without any fault on your side. Compare the positions of lost queries, not only clicks, since a drop from position three to six changes clicks sharply without looking dramatic. Record each finding with evidence and avoid assuming a penalty unless Search Console shows a manual action."
      ],
      "sources": [
        {
          "label": "Google Search Status Dashboard",
          "url": "https://status.search.google.com/"
        }
      ]
    },
    {
      "id": "intent-and-ai",
      "q": "Could changed intent or AI answers explain the fall?",
      "answer": "Yes. Google may now show a different page type for a query, or answer it directly with a snippet or an AI Overview, which lowers clicks even when rankings hold. The sign is stable or rising impressions with falling click-through rate on the same queries.",
      "body": [
        "Search the affected queries and read the results as a buyer would. If the page types have changed, such as guides replacing service pages, the fix is a different page, not more keywords. If an overview or a featured answer now appears, check whether your page is cited and whether the query still brings valuable visits. Some lost clicks were low-value informational visits that never converted. Judge the change by enquiries and booked calls, not sessions alone. Third-party estimates of the impact vary and are modelled, so rely on your own Search Console data and dated captures."
      ]
    },
    {
      "id": "recovery",
      "q": "What is a sensible recovery plan?",
      "answer": "A sensible plan fixes verified faults first, then rebuilds weak pages, then adds evidence. Restore tracking and indexing, correct technical errors, rewrite the pages that lost the most valuable queries to match current intent, and add genuine mentions and reviews over time. Each change is logged with its date.",
      "body": [
        "Resist changing many things at once, since that makes the result impossible to interpret. After each group of fixes, wait long enough for recrawling, typically weeks, and then compare against the same queries. Recovery is not guaranteed even when every fault is fixed, because a competitor may now serve the query better. Honest reporting names what improved, what did not and what remains unknown. Where a drop followed a core update, Google's guidance emphasises helpful, reliable content, so improvements to depth, accuracy and trust are more relevant than quick tricks."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "How Zecadd runs an SEO programme."
    },
    {
      "href": "/problems/why-is-my-website-not-ranking-on-google/",
      "label": "Why am I not ranking?",
      "note": "Index, intent and competition."
    },
    {
      "href": "/problems/why-are-ai-overviews-reducing-my-clicks/",
      "label": "Why are AI Overviews reducing my clicks?",
      "note": "Diagnosis and options."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Index and crawl checks."
    }
  ],
  "pillar": "/services/seo-agency/"
};
