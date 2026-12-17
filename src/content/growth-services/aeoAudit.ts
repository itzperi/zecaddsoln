import type { ServicePillar } from "../types";

export const aeoAudit: ServicePillar = {
  "slug": "aeo-audit",
  "path": "/services/aeo-audit/",
  "crumb": "AEO Audit",
  "title": "AEO Audit: Answer-Readiness Review of Key Pages | Zecadd",
  "description": "An AEO audit checks whether your key pages answer buyer questions clearly enough to be quoted by search features and assistants. Book a short call.",
  "h1": "AEO audit: are your pages ready to be quoted as the answer?",
  "lead": "Zecadd's AEO audit reviews your priority pages for answer-readiness: whether each question is answered first, supported by sources, structured for extraction and eligible for Google's AI features. The audit records what is observed on each answer surface and promises no featured answer or citation.",
  "serviceType": "Answer engine optimization audit",
  "keywords": [
    "AEO audit",
    "Answer readiness",
    "Featured snippets",
    "AI Overviews eligibility",
    "Passage structure"
  ],
  "blocks": [
    {
      "id": "aeo-audit-checks",
      "q": "What does the AEO audit check on a page?",
      "answer": "For each priority page the audit checks whether the main question is answered in the opening lines, whether sections name their subject, whether claims carry sources and dates, whether tables and steps are used where suited, and whether the page is indexed and eligible to appear with a snippet.",
      "body": [
        "Pages are read out of context, the way an extracted passage would appear, to find pronouns and references that lose meaning. Snippet controls such as nosnippet and max-snippet are checked, because Google says they apply to its AI features. The audit also confirms the site is included in the Search generative AI features setting in Search Console, which Google lists as a requirement. Findings are scored by effect and effort, and each page receives specific rewrite notes, not general advice. Rewrite notes are page specific."
      ]
    },
    {
      "id": "aeo-audit-surfaces",
      "q": "Which answer surfaces are tested?",
      "answer": "The audit tests a fixed set of buyer questions on Google results, including featured snippets and People Also Ask, AI Overviews and AI Mode where shown, and on chat assistants such as ChatGPT, Perplexity and Gemini. Each run records the date, location, settings and what was displayed.",
      "body": [
        "Answers vary by user, location and day, so questions are repeated on different days and the audit reports patterns, not single results. The log notes which sources each surface cited, which competitors appeared and whether the client was described correctly. Surfaces that cannot be tested, such as those behind a login, are listed as unknown. Zecadd's captured examples so far include one Google AI Overview naming Apollo Physicians, and the case studies page describes it exactly as observed. Each run is saved with a screenshot, so findings can be checked later."
      ]
    },
    {
      "id": "aeo-audit-output",
      "q": "What does the AEO audit deliver?",
      "answer": "The audit delivers a page-by-page answer-readiness report, the question log with dated results, a rewrite list ranked by effort and likely effect, and a recommended structure for new pages. It separates findings that are measured from those observed in a single run or unknown.",
      "body": [
        "Rewrite notes show the current opening, the issue and the suggested direction, and a client's writer can apply them. Schema findings are included only where markup is missing, wrong or contradicts the page, because Google says structured data is not required for its AI features. A proposed scope follows, stating what Zecadd would rewrite, what the client would do, and what is excluded. Pricing is discussed in the scope document, and no outcome is promised. The client keeps the question log, the dated results and every screenshot, so the findings can be repeated later by another team without relying on Zecadd."
      ]
    },
    {
      "id": "aeo-audit-limits",
      "q": "What are the limits of an AEO audit?",
      "answer": "No audit can guarantee that a page will be chosen as a featured answer or cited by an assistant, because selection rules are not published and answers change between runs. The audit improves readiness and records evidence, and it labels everything it cannot confirm.",
      "body": [
        "A page can meet every check and still not appear, since systems choose from many pages and weigh quality, relevance and trust. A single screenshot of an answer proves little in either direction. The audit therefore recommends repeated checks over several weeks after fixes, and a review at ninety days. Where the cause of a gap lies in the business, such as no independent mentions, the report says so and points to the relevant GEO or SEO work. Reports record the date of each check and the sample size, so readers can judge how much weight a result deserves."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/aeo-agency/",
      "label": "AEO agency",
      "note": "Programme after the audit."
    },
    {
      "href": "/learn/what-is-answer-engine-optimization/",
      "label": "What is AEO?",
      "note": "Definition and method."
    },
    {
      "href": "/learn/how-google-ai-overviews-work/",
      "label": "How Google AI Overviews work",
      "note": "Eligibility and reporting."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "Audit across assistants."
    }
  ]
};
