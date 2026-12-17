import type { ComparisonGuide } from "../types";

export const whatIsLlmsTxt: ComparisonGuide = {
  "slug": "what-is-llms-txt",
  "path": "/learn/what-is-llms-txt/",
  "crumb": "What is llms.txt?",
  "kind": "guide",
  "title": "What Is llms.txt and Does Your Site Need One? | Zecadd",
  "description": "llms.txt explained: what the file is, who proposed it, whether Google or AI assistants use it, and how to decide if your site should publish one.",
  "h1": "What is llms.txt, and does your website need one?",
  "lead": "The llms.txt file is a proposed plain-text summary placed at the root of a website to help language models find its key pages. It is a community proposal, not a standard that Google uses for Search, so a site should publish one only after its basic crawl access and content are in order.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "You were told llms.txt is essential for AI visibility",
        "You want to know what the file contains",
        "You need to decide whether to publish one"
      ]
    },
    {
      "option": "Skip it for now when",
      "when": [
        "Your robots rules or pages block crawlers",
        "Key text only loads through scripts",
        "Your entity details are inconsistent"
      ]
    }
  ],
  "blocks": [
    {
      "id": "definition",
      "q": "What is an llms.txt file?",
      "answer": "An llms.txt file is a Markdown file at a site's root, proposed in 2024, that gives language models a short description of the site and links to its most useful pages. It is meant to help a model find clean content quickly, much as a sitemap helps crawlers.",
      "body": [
        "The proposal, published at llmstxt.org, suggests a title, a short summary and lists of links with one-line descriptions, plus an optional section for secondary pages. Some sites also publish a longer companion file with page text included. The format is simple on purpose, so a person can write it by hand or generate it from the same content that builds the pages. Because no standards body governs it, there is no certification and no enforced behaviour. A file that lists accurate pages is harmless, and a file that lists stale or contradictory pages can mislead any system that reads it, so it needs maintenance like any page."
      ],
      "sources": [
        {
          "label": "llmstxt.org: The /llms.txt file proposal",
          "url": "https://llmstxt.org/"
        }
      ]
    },
    {
      "id": "who-uses",
      "q": "Do Google and AI assistants use llms.txt?",
      "answer": "Google has said it does not use llms.txt for Search, and its documentation for AI features says no special files or markup are needed beyond normal indexing. AI providers have not published commitments to read it, so any benefit is unproven and should be treated as an experiment.",
      "body": [
        "Evidence for use is thin. Some tools and developer assistants fetch the file when a person points them at a site, which is a different case from a search crawler reading it unprompted. Server logs show whether any AI agent requests the file on your own site, and that is a better guide than claims from vendors. Agencies that present llms.txt as a requirement for AI citations are going beyond what has been documented. The sensible position is that the file is optional, cheap to publish and unlikely to hurt, while the work that is documented to matter remains access, indexability and clear, accurate pages."
      ],
      "sources": [
        {
          "label": "Google Search Central: AI features and your website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        }
      ]
    },
    {
      "id": "how-to-write",
      "q": "How do you write an llms.txt file?",
      "answer": "Write it as Markdown: a single H1 with the site name, a short quoted summary, then sections of links, each with a one-line description. List only pages that exist and are indexable, keep descriptions factual, and generate the file from the same data that builds the pages so the two never drift apart.",
      "body": [
        "Start with the pages a newcomer would need: the services, the proof, the contact details and the guides that answer common questions. Leave out thin pages, duplicates and anything blocked from crawling. Keep the summary identical to the organisation description used elsewhere, because consistent wording helps every system that reads it. Avoid promotional claims and avoid prices that change. Publish the file at the root path, confirm it returns a plain text response, and add a review date to the maintenance calendar. If a page is removed or renamed, update the file in the same release."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Title and summary",
            "text": "One H1 and a short factual description."
          },
          {
            "term": "Core links",
            "text": "Services, proof, contact and key guides."
          },
          {
            "term": "One-line notes",
            "text": "A factual sentence for each link."
          },
          {
            "term": "Exclusions",
            "text": "Thin, duplicate or blocked pages."
          },
          {
            "term": "Maintenance",
            "text": "Regenerate when pages change."
          }
        ]
      }
    },
    {
      "id": "priority",
      "q": "Where does llms.txt rank among AI visibility tasks?",
      "answer": "The llms.txt file ranks low. Crawler access, readable HTML, consistent entity details, accurate answer-first pages and genuine third-party mentions all come first, because each has documented or observable effects. Publishing llms.txt after those are done costs little and may help tools that look for it.",
      "body": [
        "A site that blocks OAI-SearchBot or hides its text behind scripts gains nothing from a summary file, since the underlying pages remain unreadable. A site whose business details differ across directories will still confuse assistants however tidy its llms.txt is. Treat the file as a finishing step on a sound base. Track whether it changes anything by logging requests to it and by rerunning a fixed prompt set before and after publication. If nothing moves, that is a legitimate finding, and the file can stay as harmless documentation of the site's structure."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "Crawler access and entity data."
    },
    {
      "href": "/learn/what-is-generative-engine-optimization/",
      "label": "What is GEO?",
      "note": "Definition and influences."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Access and rendering."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt logs and repeats."
    }
  ],
  "pillar": "/services/geo-agency/"
};
