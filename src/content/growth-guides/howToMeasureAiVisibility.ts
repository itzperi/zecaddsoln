import type { ComparisonGuide } from "../types";

export const howToMeasureAiVisibility: ComparisonGuide = {
  "slug": "how-to-measure-ai-visibility",
  "path": "/learn/how-to-measure-ai-visibility/",
  "crumb": "How to measure AI visibility",
  "kind": "guide",
  "title": "How to Measure AI Visibility: A Practical Method | Zecadd",
  "description": "How to measure whether ChatGPT, Perplexity, Gemini and Google name your business: build a prompt set, run repeats, log sources and report honestly.",
  "h1": "How to measure AI visibility in ChatGPT, Perplexity and Gemini",
  "lead": "AI visibility is measured by running a fixed set of buyer prompts across assistants, repeating each run on different days, and logging which brands and sources appear. The result is a citation rate with dates attached, not a single screenshot, because answers change between sessions, users and model versions.",
  "decisions": [
    {
      "option": "Use this method when",
      "when": [
        "You need a baseline before buying AI search work",
        "You want to compare your brand with competitors in answers",
        "You need to report progress without inflated numbers"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You do not have time to run the prompts",
        "You want the prompt set written with buyer input",
        "You need the findings turned into a fix list"
      ]
    }
  ],
  "blocks": [
    {
      "id": "what-to-measure",
      "q": "What should a business measure for AI visibility?",
      "answer": "A business should measure four things: whether its brand is named, the position in which it appears, whether its own site is cited as a source, and how accurately the assistant describes it. Each is recorded per prompt, per assistant and per date, then summarised as a rate over repeated runs.",
      "body": [
        "Mention rate is the share of runs in which the brand appears at all. Position matters because assistants often list several providers and users read the first few. Source citation shows whether the assistant links the business's own pages or relies on third-party lists. Accuracy covers services, locations and any figures quoted. Competitor appearances are logged alongside, because the useful question is who is named instead and which sources support them. Referral visits from assistant domains in analytics add a second signal, though many answers create no click. Treat each measure as observed evidence, not as a ranking position."
      ]
    },
    {
      "id": "prompt-set",
      "q": "How do you build a prompt set that reflects real buyers?",
      "answer": "Build the prompt set from real buyer language: sales call questions, search queries from Search Console and the questions people ask before choosing a provider. Write ten to twenty prompts covering the service, the sector, the location and the price concern, and keep the wording fixed for the whole engagement.",
      "body": [
        "Variation in wording changes answers, so the set should be frozen once agreed. Include prompts that name a place if buyers search by place, and prompts that ask for affordable options if price is a common concern. Keep branded prompts separate, because a prompt that contains the brand name proves recognition rather than discovery. Add a few comparison prompts that mirror how buyers shortlist. Record the exact text, the assistant and its settings, whether web search was on, and the country of the person running it. If the business serves several markets, run the same prompts for each and keep the results apart."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Collect questions",
            "text": "Sales calls, Search Console and customer emails."
          },
          {
            "term": "Write fixed prompts",
            "text": "Ten to twenty, with exact wording saved."
          },
          {
            "term": "Separate branded prompts",
            "text": "Keep recognition apart from discovery."
          },
          {
            "term": "Note the settings",
            "text": "Assistant, web search on or off, country, date."
          },
          {
            "term": "Freeze the set",
            "text": "Change it only with a written reason."
          }
        ]
      }
    },
    {
      "id": "repeat-runs",
      "q": "Why do repeated runs matter, and what did Zecadd observe?",
      "answer": "Repeated runs matter because assistants generate each answer fresh and may name different brands each time. One run shows what appeared once, while several runs on different days show how often. A baseline needs at least three runs per prompt before any rate is reported.",
      "body": [
        "Zecadd ran ten single-run prompts on 16 December 2026, asking ChatGPT for affordable SEO and GEO agencies in specific sectors and countries. The agencies named differed from sector to sector, and for the same United States software prompt, ChatGPT, Perplexity and Gemini each returned a different shortlist with partial overlap. Zecadd itself was not named in any of the ten answers. Those are observations from single runs, so they show instability rather than a stable ranking. Any report that gives a firm position after one run is overstating what the evidence can show."
      ]
    },
    {
      "id": "tools-limits",
      "q": "What are the limits of AI visibility tools and manual checks?",
      "answer": "Manual checks are transparent but slow, while tools are faster but rely on their own methods and sampling. Neither can see every user's answer, because responses depend on wording, account settings, location and model version. Reports should state the method, the sample and the date range used.",
      "body": [
        "Consumer assistants have terms of service, so automating them through the interface may be restricted, and official APIs are the safer route where they exist. API answers can differ from what the consumer product displays, because system prompts and retrieval settings differ. A tool that reports a single score without exposing the prompts and runs behind it cannot be audited. Whatever the method, keep the raw log so that any figure can be traced to its prompt and date, and say clearly when a platform could not be tested. Unknowns should be reported as unknowns."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "The audit Zecadd runs."
    },
    {
      "href": "/learn/what-is-generative-engine-optimization/",
      "label": "What is GEO?",
      "note": "Definition and influences."
    },
    {
      "href": "/problems/why-am-i-not-showing-up-in-chatgpt/",
      "label": "Why am I not in ChatGPT?",
      "note": "Causes and first fixes."
    },
    {
      "href": "/case-studies/",
      "label": "Case studies",
      "note": "Captured results and their limits."
    }
  ],
  "pillar": "/services/ai-search-visibility-agency/"
};
