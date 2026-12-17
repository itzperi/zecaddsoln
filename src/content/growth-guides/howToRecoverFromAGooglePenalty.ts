import type { ComparisonGuide } from "../types";

export const howToRecoverFromAGooglePenalty: ComparisonGuide = {
  "slug": "how-to-recover-from-a-google-penalty",
  "path": "/problems/how-to-recover-from-a-google-penalty/",
  "crumb": "Recover from a Google penalty",
  "kind": "guide",
  "title": "Recover From a Google Penalty or Manual Action | Zecadd",
  "description": "Learn how to tell a Google manual action from an algorithmic drop, what the recovery process involves and why no agency can promise a fast return.",
  "h1": "How do you recover from a Google penalty?",
  "lead": "A Google penalty is either a manual action, which a reviewer applies and Search Console reports, or an algorithmic loss, which no report announces. The two need different responses, and recovery is never guaranteed or fast, so any agency promising a quick return deserves caution.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "Traffic fell sharply and you suspect a penalty",
        "Search Console shows a manual action",
        "A previous agency built links or thin pages"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want the cause established from evidence",
        "You need a cleanup plan in order",
        "You want a reconsideration request reviewed"
      ]
    }
  ],
  "blocks": [
    {
      "id": "which-type",
      "q": "How do you tell a manual action from an algorithmic drop?",
      "answer": "Open the Manual actions report in Search Console. If it lists an issue, a reviewer has applied a manual action to the site or part of it. If it says no action, any loss comes from ranking systems or other causes, and no request or notice exists for it.",
      "body": [
        "Check the report first, before anything else. For a manual action, the report names the problem type and gives example pages. For a drop with no manual action, compare the date of the fall with Google's Search Status Dashboard and with your own site changes, since migrations, removed pages and tracking faults are more common causes than penalties. A broad fall on a confirmed update date suggests a reassessment of quality or relevance, which is not a penalty in the manual sense. Avoid acting on rumour or on third-party tools that label sites as penalised without evidence."
      ],
      "sources": [
        {
          "label": "Google Search Central: Spam policies for Google web search",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        }
      ]
    },
    {
      "id": "manual-fix",
      "q": "What does recovery from a manual action involve?",
      "answer": "Recovery involves fixing every instance of the violation, documenting what was changed, then submitting a reconsideration request through Search Console explaining the cleanup honestly. A reviewer assesses the request, and the response can take days or weeks. Partial fixes and vague explanations are usually rejected.",
      "body": [
        "The work depends on the type. For unnatural links, it means removing or disavowing links the site controls or paid for, and recording attempts. For thin or scraped content, it means rewriting, merging or removing pages. For spammy structured data, it means correcting the markup to match visible content. Keep a log of every change with dates and screenshots, since the request should show what was done. If the first request fails, read the response, fix what was missed and resubmit. No agency can promise a result, because the decision is Google's."
      ]
    },
    {
      "id": "algorithmic",
      "q": "What can you do about an algorithmic loss?",
      "answer": "There is no request to file for an algorithmic loss. The response is to improve the site: remove unhelpful or duplicate content, strengthen accuracy and originality, fix technical faults and earn genuine mentions, then wait for systems to reassess over weeks or months. Improvement may restore some performance, and none is guaranteed.",
      "body": [
        "Start with an honest review of the pages that lost the most, asking whether they truly help a visitor more than the pages now ranking above them. Consolidate thin pages, correct claims that cannot be supported, add named authorship and sources, and improve the pages' purpose and clarity. Avoid dramatic changes made in a panic, such as deleting everything or buying links, which can make matters worse. Record the changes and re-measure the same queries over time. Some losses reflect a competitor improving or a change in what searchers want, in which case the fix is a better page, not a repair of a penalty."
      ],
      "sources": [
        {
          "label": "Google Search Central: Creating helpful, reliable, people-first content",
          "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        }
      ]
    },
    {
      "id": "avoid",
      "q": "How do you avoid a penalty in the first place?",
      "answer": "Avoid penalties by following Google's spam policies: no bought links, no hidden text, no doorway or scaled low-value pages, no misleading markup and no fake reviews. Build pages for visitors, keep claims verifiable and review any agency's methods before agreeing to them.",
      "body": [
        "Ask an agency to explain how it earns links, what content it publishes and which tools it uses, and decline anything that relies on private networks or mass-produced pages. Keep control of your own Search Console and analytics so you can see what is being done. Run an overlap check before publishing batches of similar pages, and review the site quarterly for pages that add nothing. Zecadd's own rules prohibit purchased links, fake reviews and swapped-name pages for exactly this reason. If a site already carries risky legacy content, cleaning it up early is cheaper than waiting for a notice."
      ]
    }
  ],
  "related": [
    {
      "href": "/problems/why-is-my-traffic-falling/",
      "label": "Why is my traffic falling?",
      "note": "Diagnose any drop."
    },
    {
      "href": "/problems/how-to-fix-thin-location-pages/",
      "label": "How to fix thin location pages",
      "note": "Audit and merge."
    },
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "How Zecadd works."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Index and crawl checks."
    }
  ],
  "pillar": "/services/seo-agency/"
};
