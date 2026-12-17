import type { ComparisonGuide } from "../types";

export const howToGetCitedByPerplexity: ComparisonGuide = {
  "slug": "how-to-get-cited-by-perplexity",
  "path": "/problems/how-to-get-cited-by-perplexity/",
  "crumb": "How to get cited by Perplexity",
  "kind": "guide",
  "title": "How to Get Cited by Perplexity: What Can Be Done | Zecadd",
  "description": "Perplexity cites web sources in its answers. Learn what Perplexity documents about its crawlers, what stays unknown and which steps improve your odds.",
  "h1": "How do you get cited by Perplexity?",
  "lead": "Perplexity answers questions with numbered source citations drawn from the web. Perplexity documents its crawlers and how to allow them, but does not publish how it ranks sources, so the steps that help are access, clear answers, accurate entity details and independent mentions, with no guarantee.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "Perplexity cites competitors for your topics",
        "You want to confirm its crawlers can reach your site",
        "You need a method for tracking citations"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want a dated log of Perplexity answers",
        "You need access and content checks",
        "You want repeat runs done for you"
      ]
    }
  ],
  "blocks": [
    {
      "id": "how-it-cites",
      "q": "How does Perplexity show and choose sources?",
      "answer": "Perplexity shows numbered citations beside statements and a source list, built from live web retrieval. It has not published how it ranks the sources it uses, so any claim about a precise formula is unverified. Observation of answers is the only evidence available to site owners.",
      "body": [
        "Zecadd's logged-out single run on 16 December 2026 for a United States software agency prompt named RevenueZen, Stratabeat and Breaking B2B, and a second prompt then hit a sign-up wall, so the sample is tiny and shows nothing about stability. Another assistant gave a different shortlist for the same prompt. That variation is typical, which is why a baseline needs repeated runs. Because answers come from retrieval, a page that the crawler cannot read, or that is slow to fetch, is less likely to be used than one that is clean and direct."
      ]
    },
    {
      "id": "crawlers",
      "q": "Which Perplexity crawlers matter, and how are they controlled?",
      "answer": "Perplexity documents PerplexityBot, which indexes pages so they can appear in answers, and Perplexity-User, which fetches a page when a person asks about it. PerplexityBot follows robots rules, so a site that blocks it can stay out of the search index, while Perplexity says Perplexity-User generally ignores robots rules because a person asked for the fetch.",
      "body": [
        "Open the robots file and look for rules naming either agent, for a blanket disallow, or for a security tool or content delivery network that blocks unfamiliar bots. Perplexity's documentation lists the user agents and published address ranges, which lets a developer allow them in a firewall. Server logs show whether they visit and which pages they request. Allowing access is a decision for the business, since some sites choose to block AI crawlers for licensing reasons. If the aim is to be cited, access is a precondition, and the remaining steps do not work without it."
      ],
      "sources": [
        {
          "label": "Perplexity: Perplexity crawlers",
          "url": "https://docs.perplexity.ai/guides/bots"
        }
      ]
    },
    {
      "id": "steps",
      "q": "Which steps improve the chance of being cited?",
      "answer": "Five steps improve the chance without guaranteeing it: allow the crawlers, put a direct answer at the top of each key page, keep the entity details consistent across the web, add dated facts with named sources, and earn mentions on sites that Perplexity already cites for the topic.",
      "body": [
        "Study the sources Perplexity cites for your category, as they show what the retrieval step finds useful: comparison lists, documentation, news or review platforms. Then ask where the business can honestly appear. Genuine reviews, accurate directory profiles and expert commentary are legitimate routes, while bought listings and fake reviews are not and risk removal. Rewrite priority pages in the answer-first format so a passage can be lifted cleanly. Publish original information, such as a documented method or dated observation, which other pages may lack. After each change, rerun the same prompts on different days and record results."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Allow access",
            "text": "Check robots rules, firewalls and logs."
          },
          {
            "term": "Answer first",
            "text": "Put a direct answer at the top of key pages."
          },
          {
            "term": "Keep details consistent",
            "text": "Match name and description everywhere."
          },
          {
            "term": "Add sourced facts",
            "text": "Dated figures with named sources."
          },
          {
            "term": "Earn mentions",
            "text": "Appear where Perplexity already cites."
          }
        ]
      }
    },
    {
      "id": "track",
      "q": "How do you track Perplexity citations?",
      "answer": "Track them with a fixed prompt set run on several days, logging the exact prompt, the date, the brands named and the sources cited. Add Perplexity referral visits from analytics as a supporting signal. Report a citation rate over repeated runs, and label untested periods as unknown.",
      "body": [
        "Free access may limit the number of queries, and automating a consumer interface may breach its terms, so use the official API or manual checks and note which was used. Keep the prompt set stable so months are comparable, and separate branded prompts from discovery prompts. A single citation proves little, while a pattern over many runs is meaningful. Keep the raw log so any figure in a report can be traced to its source. If the business never appears, the log still helps by showing which competitors and sources dominate, which defines the next piece of work."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "How Zecadd runs a GEO programme."
    },
    {
      "href": "/learn/how-chatgpt-cites-sources/",
      "label": "How ChatGPT cites sources",
      "note": "Compare the same questions."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt sets and repeats."
    },
    {
      "href": "/learn/what-is-an-entity-in-seo/",
      "label": "What is an entity?",
      "note": "Consistent entity data."
    }
  ],
  "pillar": "/services/geo-agency/"
};
