import type { ComparisonGuide } from "../types";

export const howAiSearchWorks: ComparisonGuide = {
  "slug": "how-ai-search-works",
  "path": "/learn/how-ai-search-works/",
  "crumb": "How AI search works",
  "kind": "guide",
  "title": "How AI Search Works: Retrieval, Citations, Limits | Zecadd",
  "description": "A plain explanation of how AI search answers are produced: model knowledge, live web retrieval, query fan-out, citations and what site owners can control.",
  "h1": "How does AI search work, and what can a website control?",
  "lead": "AI search products write an answer by combining a language model with material retrieved from the web, then show links to some of the sources. Which pages are retrieved, and which are cited, is not published in full, so this guide separates what is documented from what is only observed.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "You are new to AI search",
        "You want to know what a website can influence",
        "You are judging claims from vendors"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want an AI visibility audit",
        "You need crawler access checked",
        "You want answers tracked over time"
      ]
    }
  ],
  "blocks": [
    {
      "id": "steps",
      "q": "What happens when someone asks an AI search product a question?",
      "answer": "The product interprets the question, may search the web for current information, reads the retrieved pages, writes an answer and often shows links to supporting sources. Whether web search runs depends on the question and the product, so some answers come from the model alone and carry no live citations.",
      "body": [
        "OpenAI states that ChatGPT may search the web automatically when a question would benefit from current information, and that a user can also choose web search. Responses that use it may include citations, and OpenAI warns that results and citations can be incomplete, outdated or incorrect. Google describes its AI features as drawing on its index and ranking systems. The practical lesson is to check which mode produced an answer before drawing conclusions about a website's visibility, and to record the date and settings."
      ],
      "sources": [
        {
          "label": "OpenAI Help: Searching the web with ChatGPT",
          "url": "https://help.openai.com/en/articles/9237897-chatgpt-search"
        }
      ]
    },
    {
      "id": "fanout",
      "q": "What is query fan-out?",
      "answer": "Query fan-out is Google's term for a set of related searches that the model generates at once to gather more information and results for a user's question. A page can therefore be retrieved for a subtopic that the user never typed, if it answers that subtopic well.",
      "body": [
        "Google's own example turns a question about fixing a weedy lawn into related searches about herbicides, chemical-free removal and prevention. For site owners, the implication is that clear, complete passages on each subtopic of a service matter. Google also warns against creating separate content for every possible variation mainly to manipulate results, and says doing so violates its scaled content abuse policy. A high quantity of pages does not make a site better, so the aim is coverage that helps a visitor. Reports record each check with its date."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    },
    {
      "id": "control",
      "q": "What can a website owner control?",
      "answer": "A site owner can control whether crawlers can access pages, whether pages are indexable and eligible to appear with a snippet, how clearly each page answers questions, and how consistently the business is described. The owner cannot control which sources a model selects or how it phrases an answer.",
      "body": [
        "For Google, a page must be indexed and eligible to appear with a snippet, and the site must be included in the Search generative AI features setting in Search Console. For other products, vendors publish crawler names and robots guidance, with differences between search crawlers and user-triggered fetchers. Beyond access, the controllable factors are accuracy, structure and independent mentions. Each is a foundation and none is a guarantee, which is why results should be tracked across repeated, dated checks. Each setting is checked and logged."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    },
    {
      "id": "unknowns",
      "q": "What remains unknown about AI search?",
      "answer": "Vendors do not publish how sources are ranked or selected, how often answers change or how much traffic AI answers send. Claims that a tactic always works are therefore unsupported, and any measurement should be treated as an observation from specific runs, not as a stable ranking.",
      "body": [
        "Answers differ between users, locations and days, so a single screenshot proves little. Third-party tools that report AI visibility scores sample results, and their methods vary. The honest approach is a fixed prompt set, repeated runs, recorded settings and a clear label on every finding: measured, observed or unknown. Where evidence is thin, such as for llms.txt, the sensible position is to treat the practice as optional and keep the documented work first: access, indexing and accurate pages. Reports keep a plain list of open questions, so readers can see what has not been established."
      ]
    }
  ],
  "related": [
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt logs."
    },
    {
      "href": "/learn/how-google-ai-overviews-work/",
      "label": "How Google AI Overviews work",
      "note": "Eligibility and reporting."
    },
    {
      "href": "/learn/how-chatgpt-cites-sources/",
      "label": "How ChatGPT cites sources",
      "note": "Agents and settings."
    },
    {
      "href": "/services/geo-audit/",
      "label": "GEO audit",
      "note": "Crawler, entity and evidence checks."
    }
  ],
  "pillar": "/services/ai-search-visibility-agency/"
};
