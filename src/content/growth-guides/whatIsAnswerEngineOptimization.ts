import type { ComparisonGuide } from "../types";

export const whatIsAnswerEngineOptimization: ComparisonGuide = {
  "slug": "what-is-answer-engine-optimization",
  "path": "/learn/what-is-answer-engine-optimization/",
  "crumb": "What is AEO?",
  "kind": "guide",
  "title": "What Is Answer Engine Optimization (AEO)? | Zecadd",
  "description": "Answer engine optimization explained: how to write answer-first passages, which surfaces AEO targets and the mistakes that stop pages being quoted.",
  "h1": "What is answer engine optimization (AEO)?",
  "lead": "Answer engine optimization, or AEO, is the practice of structuring content so a search engine, voice assistant or AI system can extract a direct, accurate answer from it. The method relies on question-led headings, a short answer first, supporting detail after it and markup that matches the visible text.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "Your pages rank but are not quoted in answer boxes",
        "You want a method for writing answer-first passages",
        "You need to explain AEO to a writer or developer"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You have many pages to restructure",
        "You want question research tied to your buyers",
        "You need the markup checked against the visible text"
      ]
    }
  ],
  "blocks": [
    {
      "id": "definition",
      "q": "What is answer engine optimization?",
      "answer": "Answer engine optimization is the practice of writing and structuring pages so that systems which return a single answer can lift one from them. Those systems include featured snippets, voice assistants, AI Overviews and conversational assistants. The page succeeds when its answer is correct, complete and easy to extract.",
      "body": [
        "Search used to present ten links and leave the reading to the user. Answer systems read first and then respond, so the page's job changes from attracting a click to supplying the sentence that the system reuses. AEO does not replace SEO: a page still needs to be crawled, indexed and trusted before anything can be extracted from it. What AEO adds is attention to the passage level. Each section is written to stand alone, because an extracted sentence will appear without the page around it. That discipline helps human readers too, who also scan for the answer first."
      ]
    },
    {
      "id": "answer-first-steps",
      "q": "How do you write an answer-first passage?",
      "answer": "An answer-first passage opens with a heading phrased as the question, gives the direct answer in forty to sixty words, and then adds the evidence, conditions and examples. The subject is named in the first sentence so the passage still makes sense when quoted alone.",
      "body": [
        "Writers can follow a short sequence. First, find the real question from Search Console queries, sales calls or the questions search engines list for the topic. Second, answer it plainly before adding context. Third, add one verifiable fact with a named source and date. Fourth, choose a table for comparisons or numbered steps for procedures. Fifth, read the passage out of context to check that no pronoun points to a noun that is not in the passage. Finally, check that the claim is current and remove anything that cannot be supported. A last-updated date should change only when the prose changes."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Find the question",
            "text": "Use real queries and sales questions, not guesses."
          },
          {
            "term": "Answer first",
            "text": "Give the direct answer before the background."
          },
          {
            "term": "Add evidence",
            "text": "Name a source and date for each fact."
          },
          {
            "term": "Choose the format",
            "text": "Tables for comparisons, numbered steps for procedures."
          },
          {
            "term": "Test out of context",
            "text": "Check the passage reads correctly when quoted alone."
          }
        ]
      }
    },
    {
      "id": "surfaces",
      "q": "Where do answer engines show extracted answers?",
      "answer": "Extracted answers appear in Google's featured snippets and People Also Ask boxes, in AI Overviews and AI Mode, in voice assistants that read one result aloud, and in the cited sources of conversational assistants. Each surface has its own selection rules, and none can be guaranteed.",
      "body": [
        "Google documents that a page needs to be indexed and eligible to appear in Search with a snippet to be used in its AI features, and that no special markup is required, although the same page says a site must also be included in the Search generative AI features setting in Search Console. That makes indexability, snippet settings and that setting the first checks for any AEO project. Conversational assistants vary: some retrieve live web pages and cite them, others answer from training data without sources. Observing which surface shows an answer for a given question, and recording the date, is more reliable than assuming a surface will behave a certain way."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    },
    {
      "id": "mistakes",
      "q": "What mistakes stop a page from being quoted?",
      "answer": "The common mistakes are burying the answer below a long introduction, opening paragraphs with pronouns, mixing several questions in one section, using markup that does not match the visible text, and leaving outdated facts on the page. Each makes an extracted passage unclear, wrong or risky for the system to reuse.",
      "body": [
        "A long introduction delays the answer and pushes it beyond the length systems typically lift. Pronoun openings leave a quoted sentence without its subject. Sections that cover several questions produce answers that are partly irrelevant. Structured data that describes content not shown on the page breaches Google's guidelines and can remove eligibility for rich results. Stale statistics are a particular risk, because a system that quotes a wrong figure damages the brand's credibility. Pages should show a real last-updated date, link the primary source for each figure and be reviewed on a schedule, with the review noted in the change log."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/aeo-agency/",
      "label": "AEO agency",
      "note": "How Zecadd runs an AEO programme."
    },
    {
      "href": "/learn/what-is-generative-engine-optimization/",
      "label": "What is GEO?",
      "note": "Citations in AI assistants."
    },
    {
      "href": "/learn/what-is-schema-markup/",
      "label": "What is schema markup?",
      "note": "Markup that matches visible text."
    },
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "The foundation AEO builds on."
    }
  ],
  "pillar": "/services/aeo-agency/"
};
