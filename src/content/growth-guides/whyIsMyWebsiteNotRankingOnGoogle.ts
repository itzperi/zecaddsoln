import type { ComparisonGuide } from "../types";

export const whyIsMyWebsiteNotRankingOnGoogle: ComparisonGuide = {
  "slug": "why-is-my-website-not-ranking-on-google",
  "path": "/problems/why-is-my-website-not-ranking-on-google/",
  "crumb": "Why am I not ranking on Google?",
  "kind": "guide",
  "title": "Why Is My Website Not Ranking on Google? Causes | Zecadd",
  "description": "Why a business website may not rank on Google: indexing, intent mismatch, weak pages and competition. Check each cause in order and fix what is measured.",
  "h1": "Why is my website not ranking on Google?",
  "lead": "A website fails to rank on Google for one of five main reasons: the page is not indexed, it does not match what searchers want, it is weaker than the pages already ranking, it has technical faults, or it lacks signals of trust. Checking them in that order avoids wasted effort.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "Your pages exist but bring no search visits",
        "You rank for your name but not your services",
        "A competitor outranks you with a thinner site"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want the causes confirmed from Search Console data",
        "You need pages rebuilt around buying queries",
        "You want a fix order with evidence"
      ]
    }
  ],
  "blocks": [
    {
      "id": "indexing",
      "q": "How do you check whether Google has indexed a page?",
      "answer": "Use the URL Inspection tool in Google Search Console, which reports whether a specific page is indexed and why it might not be. A site: search gives a rough guide but is not a reliable test. A page that is not indexed cannot rank, so this check comes first.",
      "body": [
        "Common reasons for non-indexing include a noindex tag left from development, a robots rule that blocks crawling, a canonical tag that points to a different page, and pages that Google judged to be duplicates or too thin to keep. The Pages report in Search Console groups excluded pages by reason, which makes patterns visible across a whole site. Newly published pages can also take days or weeks to appear. If the page is fine but not yet crawled, submitting the sitemap and linking to the page from important pages helps. Repeating the same request does not speed up indexing."
      ],
      "sources": [
        {
          "label": "Google Search Central: SEO Starter Guide",
          "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
        }
      ]
    },
    {
      "id": "intent",
      "q": "What is search intent mismatch, and how do you spot it?",
      "answer": "Search intent mismatch means the page type does not match what Google shows for the query. If the results are all comparison articles and the page is a sales page, it will struggle. Search the target query and compare the page types in the top results with yours.",
      "body": [
        "Look at several results, not one. Note whether they are guides, lists, service pages, tools or local listings, and which questions they answer near the top. A mismatch is common when a business writes a service page for a query that searchers treat as informational, or a blog post for a query that searchers treat as a buying decision. The fix is usually to change the page type or to create the missing one, not to add keywords. Some queries, such as those with city names and a service, are served mostly by local results, which depend on the Google Business Profile as much as on the website."
      ]
    },
    {
      "id": "competition",
      "q": "How do you tell whether competitors are simply stronger?",
      "answer": "Compare your page with the top results on four points: how completely it answers the query, how specific its evidence is, how well the site links to it internally, and how many reputable sites reference the business. If competitors are stronger on all four, the gap is real and needs a longer plan.",
      "body": [
        "Strength differs by query, so choose a realistic target rather than the most valuable term. A newer or smaller site often ranks first for specific, lower-volume queries where fewer pages answer the question fully. Search Console shows which queries already bring impressions at low positions, which are the cheapest places to gain ground. Competitor tools provide estimates of difficulty, but those numbers are modelled, not measured, and should be treated as a guide. Avoid buying links or publishing mass pages to close the gap, since Google's spam policies target both and the damage can last."
      ]
    },
    {
      "id": "trust-technical",
      "q": "Which technical and trust problems hold rankings back?",
      "answer": "Slow or unstable pages, mobile layout problems, blocked resources, redirect chains and thin pages can all hold rankings back, as can unclear authorship and missing business details that make a site hard to trust. Fix problems that Search Console or field data actually report, not every item a generic checker lists.",
      "body": [
        "Core Web Vitals are measured from real visits and reported in Search Console when a site has enough traffic, and the three metrics are Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. Treat them as a tiebreaker, not a main lever: relevance and content quality usually matter more. Trust signals are practical: a clear business name, address or service area, contact details, named authors where relevant, and honest claims. Pages with invented statistics or unsupported promises weaken trust with readers and with quality systems alike. Work through measured problems in order of effect, and record each change."
      ],
      "sources": [
        {
          "label": "web.dev: Web Vitals",
          "url": "https://web.dev/articles/vitals"
        }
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
      "href": "/learn/what-is-answer-engine-optimization/",
      "label": "What is AEO?",
      "note": "Answer-first passages."
    },
    {
      "href": "/learn/what-is-schema-markup/",
      "label": "What is schema markup?",
      "note": "Structured data basics."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "Visibility beyond Google."
    }
  ],
  "pillar": "/services/seo-agency/"
};
