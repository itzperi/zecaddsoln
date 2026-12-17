import type { ComparisonGuide } from "../types";

export const howGoogleAiOverviewsWork: ComparisonGuide = {
  "slug": "how-google-ai-overviews-work",
  "path": "/learn/how-google-ai-overviews-work/",
  "crumb": "How Google AI Overviews work",
  "kind": "guide",
  "title": "How Google AI Overviews Work and How Sites Appear | Zecadd",
  "description": "How Google AI Overviews and AI Mode choose sources, what eligibility requires, how to control snippets and where the traffic shows in Search Console.",
  "h1": "How do Google AI Overviews work, and how does a site appear in them?",
  "lead": "Google AI Overviews are AI-written summaries shown above or within search results, with links to supporting pages. Google states that a page must be indexed and eligible to appear in Search with a snippet to be used, that the site must be included in the Search generative AI features setting in Search Console, and that no special markup is required, so ordinary SEO foundations apply.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "AI Overviews appear for your key queries",
        "You want to know what makes a page eligible",
        "You need to know where the traffic is reported"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want your pages checked for eligibility",
        "You want answer-first rewrites on priority pages",
        "You need dated captures of your target answers"
      ]
    }
  ],
  "blocks": [
    {
      "id": "what-they-are",
      "q": "What are Google AI Overviews and AI Mode?",
      "answer": "AI Overviews are generated summaries that Google shows for some searches, with links to pages that support the answer. AI Mode is a separate conversational search experience. Both draw on Google's index and on the same ranking and quality systems that apply to regular results.",
      "body": [
        "Google's documentation explains that these features may use a technique called query fan-out, which runs several related searches across subtopics and data sources to assemble a response, and it warns against creating separate pages for every fan-out variation mainly to manipulate results, which would breach its scaled content abuse policy. The features do not appear for every query, and their presence changes by country, language and time. For site owners, the practical meaning is that content may be surfaced for questions it does not directly target, if it answers a subtopic well. That raises the value of clear, complete passages on each subtopic of a service or product."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    },
    {
      "id": "eligibility",
      "q": "What makes a page eligible to be linked in an AI Overview?",
      "answer": "Eligibility requires that the page is indexed and can appear in Search with a snippet. Google also says the site must be included in the Search generative AI features setting in Search Console, and that no special markup or file is needed. Blocked, noindex or snippet-restricted pages are not eligible.",
      "body": [
        "Start with the basics: confirm indexing in Search Console, check the generative AI features setting there, check robots rules and look for noindex tags added by plugins or migrations. Then check snippet controls. Google documents that nosnippet, data-nosnippet and max-snippet settings limit how much text can be used, and that these controls apply to AI features as well. A page that meets eligibility is not guaranteed a link, because the systems choose from many pages. Quality signals matter, including accurate content, clear structure and a trustworthy site. Eligibility is therefore a floor, and the content itself decides whether a page is useful enough to be cited."
      ],
      "sources": [
        {
          "label": "Google Search Central: Robots meta tag and data-nosnippet",
          "url": "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag"
        }
      ]
    },
    {
      "id": "write-for-it",
      "q": "How should content be written to be useful in AI Overviews?",
      "answer": "Write for the question and its subtopics: a direct answer first, then the evidence, steps or comparisons that support it, each in a self-contained passage that names its subject. Use accurate facts with sources, clear headings and tables where a comparison helps, and keep the page current.",
      "body": [
        "Because the system may combine information from several pages, passages that stand alone are easier to use than ones that depend on surrounding text. Pronoun openings and vague references weaken a passage when it is lifted out. Original information, such as a documented process or a dated observation, gives a page something other pages lack. Avoid thin variations of the same content across many URLs, since they dilute quality signals. After publishing, check the target queries on different days and in different locations, and record whether an overview appears, which sources it links and whether your page is among them."
      ]
    },
    {
      "id": "reporting",
      "q": "Where does AI Overview traffic appear in reports?",
      "answer": "Google says Search Console can show how people find a site through AI Overviews and AI Mode, and its documentation points to the Insights report's query groups for this. The effect on clicks is not reported directly, so isolating it needs query-level analysis and dated manual checks.",
      "body": [
        "Because the effect on clicks is not reported directly, a business that suspects losses should compare impressions and click-through rate for queries where an overview appears against queries where it does not, over the same period. Seasonality, ranking changes and tracking faults can all look similar, so a single month's drop proves little. Record the date and location of each manual check, and keep a log of site changes. Treat claims of exact traffic loss from third-party tools as estimates, because those tools sample results. Where a report says a figure is unknown, leave it as unknown instead of filling the gap."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    }
  ],
  "related": [
    {
      "href": "/services/aeo-agency/",
      "label": "AEO agency",
      "note": "Answer-first content and markup."
    },
    {
      "href": "/problems/why-are-ai-overviews-reducing-my-clicks/",
      "label": "Why are AI Overviews reducing my clicks?",
      "note": "Diagnosis and options."
    },
    {
      "href": "/learn/what-is-answer-engine-optimization/",
      "label": "What is AEO?",
      "note": "Answer-first passages."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Eligibility and indexing checks."
    }
  ],
  "pillar": "/services/aeo-agency/"
};
