import type { ComparisonGuide } from "../types";

export const coreWebVitalsExplained: ComparisonGuide = {
  "slug": "core-web-vitals-explained",
  "path": "/learn/core-web-vitals-explained/",
  "crumb": "Core Web Vitals explained",
  "kind": "guide",
  "title": "Core Web Vitals Explained: LCP, INP and CLS Targets | Zecadd",
  "description": "Core Web Vitals explained for business owners: what LCP, INP and CLS measure, the published targets, how to check them and how much they affect rankings.",
  "h1": "Core Web Vitals explained: what LCP, INP and CLS mean",
  "lead": "Core Web Vitals are three measurements of real page experience: how fast the main content loads, how quickly the page responds to input and how stable the layout stays. Google publishes targets for each, and they are one signal among many, so they rarely outweigh relevance.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "A speed report shows red or amber scores",
        "You need to brief a developer on what to fix",
        "You want to know how much speed affects ranking"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want causes found and ranked by effect",
        "You need field data separated from lab tests",
        "You want fixes retested after release"
      ]
    }
  ],
  "blocks": [
    {
      "id": "three-metrics",
      "q": "What are the three Core Web Vitals?",
      "answer": "The three Core Web Vitals are Largest Contentful Paint, which times how long the main content takes to appear, Interaction to Next Paint, which measures how quickly a page responds to taps and clicks, and Cumulative Layout Shift, which scores how much visible content moves unexpectedly while loading.",
      "body": [
        "Interaction to Next Paint replaced First Input Delay as the responsiveness metric in March 2024, because it looks at all interactions during a visit instead of only the first. Each metric reflects something a visitor feels: waiting, lag and jumping text. Google groups results into good, needs improvement and poor, and evaluates a page at the seventy-fifth percentile of real visits, so most visitors must have a good experience for the page to pass. The measurements come from real Chrome users where enough traffic exists, which is why a page can pass a laboratory test and still fail in the field."
      ],
      "sources": [
        {
          "label": "web.dev: Web Vitals",
          "url": "https://web.dev/articles/vitals"
        }
      ]
    },
    {
      "id": "targets",
      "q": "What are the published targets?",
      "answer": "Google's published targets for a good score are Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint within 200 milliseconds and Cumulative Layout Shift within 0.1. Pages are assessed at the seventy-fifth percentile of visits, separately for mobile and desktop.",
      "body": [
        "Mobile results are usually the harder ones, since phones have slower processors and variable connections. The thresholds are published by Google and may be revised, so a project should cite the current documentation instead of a remembered number. Passing all three at the seventy-fifth percentile is the standard for a good assessment. Pages with too little traffic have no field data, and Search Console shows no report for them at all. In that case laboratory tools give useful guidance, with the caveat that they simulate a single device and connection and cannot reproduce every visitor."
      ],
      "table": {
        "caption": "Core Web Vitals targets for a good score",
        "head": [
          "Metric",
          "Measures",
          "Good target"
        ],
        "rows": [
          [
            "Largest Contentful Paint",
            "Main content load",
            "2.5 seconds or less"
          ],
          [
            "Interaction to Next Paint",
            "Responsiveness",
            "200 milliseconds or less"
          ],
          [
            "Cumulative Layout Shift",
            "Visual stability",
            "0.1 or less"
          ]
        ]
      }
    },
    {
      "id": "check",
      "q": "How do you check your Core Web Vitals?",
      "answer": "Use Search Console's Core Web Vitals report for field data across the whole site, PageSpeed Insights for a single page with both field and laboratory results, and Chrome DevTools to trace a specific problem. Start with field data, since it reflects real visitors, and use laboratory tests to find causes.",
      "body": [
        "The Search Console report groups URLs with similar problems, which helps a developer fix a template once instead of page by page. PageSpeed Insights shows the field assessment when enough data exists and lists opportunities from a laboratory run. DevTools lets a developer see which element is the largest paint, which scripts block the main thread and which images shift the layout. After each fix, retest and wait for field data to update, which can take weeks because it covers a rolling period. Record each change with its date so an improvement can be linked to its cause."
      ]
    },
    {
      "id": "ranking-effect",
      "q": "How much do Core Web Vitals affect rankings?",
      "answer": "Google says its ranking systems use Core Web Vitals as part of page experience, but that relevance and helpful content generally matter more. A fast page with weak content will not outrank a stronger page, so treat speed work as a foundation and a tiebreaker, not a shortcut.",
      "body": [
        "The practical case for fixing them is partly about visitors: slow or jumping pages lose enquiries regardless of rankings. Prioritise by template and traffic, fixing the pages that bring the most visits or enquiries first. Typical causes include oversized images, blocking scripts, slow server responses, late fonts and elements that load without reserved space. Avoid promising a ranking gain from a score alone, because many other signals change at the same time. Report the metrics as measured, note when field data is missing and keep expectations modest about what speed work alone can achieve."
      ],
      "sources": [
        {
          "label": "Google Search Central: Understanding page experience",
          "url": "https://developers.google.com/search/docs/appearance/page-experience"
        }
      ]
    }
  ],
  "related": [
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Audit and fixes."
    },
    {
      "href": "/problems/why-is-my-website-not-ranking-on-google/",
      "label": "Why am I not ranking?",
      "note": "Index, intent and competition."
    },
    {
      "href": "/learn/what-is-schema-markup/",
      "label": "What is schema markup?",
      "note": "Structured data basics."
    },
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "Full programme."
    }
  ],
  "pillar": "/services/technical-seo-agency/"
};
