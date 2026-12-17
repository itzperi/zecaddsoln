import type { ComparisonGuide } from "../types";

export const whyAreAiOverviewsReducingMyClicks: ComparisonGuide = {
  "slug": "why-are-ai-overviews-reducing-my-clicks",
  "path": "/problems/why-are-ai-overviews-reducing-my-clicks/",
  "crumb": "Why are AI Overviews reducing my clicks?",
  "kind": "guide",
  "title": "Why Are AI Overviews Reducing My Clicks? What to Do | Zecadd",
  "description": "How to check whether AI Overviews are cutting your clicks, what the evidence does and does not show, and practical options that do not rely on guesses.",
  "h1": "Why are AI Overviews reducing my clicks?",
  "lead": "AI Overviews can lower clicks when an answer is shown directly in the results, but the size of the effect varies by query and no public figure applies to every site. The way to know is to compare impressions and click-through rate on your own queries, then choose a response that fits the data.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "Impressions are steady but clicks have fallen",
        "Overviews appear for your main questions",
        "You need a plan that does not rely on guesses"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want affected queries identified",
        "You need your pages checked for citation eligibility",
        "You want dated captures of the answers"
      ]
    }
  ],
  "blocks": [
    {
      "id": "is-it-overviews",
      "q": "How do you tell whether AI Overviews are the cause?",
      "answer": "Compare impressions and click-through rate in Search Console for queries where an overview appears against similar queries where none does, over the same dates. A fall in click-through with steady impressions on overview queries points to the feature, while a fall in both points elsewhere.",
      "body": [
        "Because Search Console does not report the click effect of overviews directly, build the comparison by checking the queries manually and recording which show an overview, with date and location. Group the queries by type: definitions, how-to questions and comparisons are more likely to receive an overview than a branded or transactional search, though results vary. Rule out other causes at the same time, including seasonality, ranking drops and tracking faults. Treat any single month with caution. A stable pattern over several weeks across many queries is stronger evidence than a one-off dip on a handful of terms."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    },
    {
      "id": "what-evidence",
      "q": "What does the evidence say about the size of the effect?",
      "answer": "Published studies of AI Overview click impact differ in method and result, and most come from vendors or small samples, so no single figure should be trusted for your site. Zecadd has no measured data on this question and treats any universal percentage as unverified.",
      "body": [
        "Differences arise from the queries sampled, the countries covered, how clicks are counted and whether the study separates informational from commercial searches. Google has said that links in overviews can send visits and that its systems aim to show a variety of sources, but it has not published site-level effects. Your own Search Console data is the best evidence available, and it is first-party. Ask any agency quoting a loss or gain for its method, sample and date. If the answer is unclear, the number tells you little. Plan from your own measured queries, not from headlines."
      ]
    },
    {
      "id": "responses",
      "q": "What practical responses are available?",
      "answer": "Practical responses include becoming a cited source, shifting effort to queries that still bring clicks, making the page worth visiting beyond the summary, and measuring enquiries instead of sessions. None reverses the feature, and each should be tested against your own data before more effort is spent.",
      "body": [
        "Being cited needs eligible pages and clear, accurate passages, as explained on the AI Overviews page. Shifting effort means giving more attention to commercial and local queries, where buyers still tend to compare options. Making the page worth visiting means tools, original data, worked examples and clear next steps that a summary cannot replace. Measuring enquiries protects against chasing sessions that never converted. Brand strength helps as well, since people who recognise a business search for it by name. Avoid blocking Google's systems to protect clicks without understanding the cost, because snippet controls also reduce normal result visibility."
      ]
    },
    {
      "id": "zecadd",
      "q": "How does Zecadd approach AI Overview loss?",
      "answer": "Zecadd starts with a query-level check of Search Console and dated captures of the answers shown, then ranks fixes by effect: eligibility, answer-first rewrites, commercial-page strength and tracking. Results are reported as observed changes, with limits stated, and no recovery of clicks is promised.",
      "body": [
        "The first call covers which queries matter commercially, since protecting a low-value definition query is rarely worth the effort. The audit then separates losses caused by overviews from those caused by rankings, intent changes or tracking. Pages worth keeping are strengthened, and pages with no measurable value after ninety days are improved or merged. Reports show the same query set each month so changes are comparable. Questions can be sent on WhatsApp or booked through the calendar, and a written scope follows any call so that terms are clear before work begins."
      ]
    }
  ],
  "related": [
    {
      "href": "/learn/how-google-ai-overviews-work/",
      "label": "How AI Overviews work",
      "note": "Eligibility and reporting."
    },
    {
      "href": "/services/aeo-agency/",
      "label": "AEO agency",
      "note": "Answer-first content."
    },
    {
      "href": "/problems/why-is-my-traffic-falling/",
      "label": "Why is my traffic falling?",
      "note": "Diagnose any drop."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "Audit across surfaces."
    }
  ],
  "pillar": "/services/aeo-agency/"
};
