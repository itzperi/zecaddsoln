import type { ComparisonGuide } from "../types";

export const whyAmINotShowingUpInChatgpt: ComparisonGuide = {
  "slug": "why-am-i-not-showing-up-in-chatgpt",
  "path": "/problems/why-am-i-not-showing-up-in-chatgpt/",
  "crumb": "Why am I not in ChatGPT?",
  "kind": "guide",
  "title": "Why Is My Business Not Showing Up in ChatGPT? | Zecadd",
  "description": "Common reasons ChatGPT does not name a business, how to check each one, and the order in which to fix them. Evidence-based, with no guarantees.",
  "h1": "Why is my business not showing up in ChatGPT?",
  "lead": "A business usually fails to appear in ChatGPT answers for one of four reasons: its site is unreadable to crawlers, its identity is unclear or inconsistent, few independent sources mention it, or its pages hold no quotable answers. Each cause can be checked, though no fix guarantees a mention.",
  "decisions": [
    {
      "option": "Check this page when",
      "when": [
        "Buyers say assistants name competitors but not you",
        "ChatGPT describes your services wrongly",
        "You have never tested your brand in an assistant"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want the causes confirmed with evidence",
        "You need a ranked fix list",
        "You want repeat runs done and logged for you"
      ]
    }
  ],
  "blocks": [
    {
      "id": "first-check",
      "q": "How do you check whether ChatGPT knows your business?",
      "answer": "Ask ChatGPT several neutral questions a buyer would ask, such as who offers your service in your city, and note whether your business appears. Then ask it directly about your business name. Repeat on different days, because answers vary, and record each result with the date and settings.",
      "body": [
        "Two kinds of prompt give different information. A discovery prompt, which does not name you, tests whether the assistant would recommend you. A branded prompt tests whether it recognises you at all and describes you correctly. If branded answers are wrong or empty, the entity problem comes first. If branded answers are correct but discovery prompts omit you, the issue lies in third-party evidence or content. Turn web search on and off to see the difference between what the model recalls and what it retrieves. Log the competitors that appear, since they show which sources the assistant trusts in your category."
      ]
    },
    {
      "id": "crawler-causes",
      "q": "Can robots rules or site design keep ChatGPT from reading a site?",
      "answer": "Yes. OpenAI documents separate agents for search, user requests and training. A robots rule controls the search and training agents. Pages that need scripts to show their text, or that sit behind logins and pop-ups, may also be unreadable. Blocking the search agent can keep a site out of ChatGPT search results.",
      "body": [
        "Open the robots file and look for rules naming OAI-SearchBot or GPTBot, or a blanket disallow left over from development. Then view the page source to see whether the main text is present before scripts run. Content delivery networks and security tools sometimes block unfamiliar crawlers without anyone deciding to, so check server logs for blocked requests where available. OpenAI says that allowing its search crawler lets a site appear in search answers, and that the training crawler is controlled separately. Whether to allow training is a business decision, and it does not affect the other agents."
      ],
      "sources": [
        {
          "label": "OpenAI: Overview of OpenAI crawlers",
          "url": "https://platform.openai.com/docs/bots"
        }
      ]
    },
    {
      "id": "evidence-causes",
      "q": "Why do third-party mentions matter for being named?",
      "answer": "Assistants tend to name businesses that independent sources describe, such as review platforms, directories, industry lists and news. A business described only on its own website gives the assistant little corroboration. Zecadd treats third-party evidence as one of four influences, observed in practice and not confirmed by any published rule.",
      "body": [
        "Zecadd has not yet established which sources feed ChatGPT's answers for any category, and says so. Observations from single runs show which brands appeared once, not why they appeared, so no list of sources can be called the cause. The practical step is to identify which sources an assistant cites for your category, then earn honest presence there: genuine reviews, accurate directory profiles and credible expert contributions. Buying fake reviews or listings is against platform rules and risks removal, so Zecadd refuses it. Progress here is slow and uneven, and early months may show no change."
      ]
    },
    {
      "id": "fix-order",
      "q": "In what order should you fix the causes?",
      "answer": "Fix them in dependency order: crawler access first, identity second, content third, outside evidence fourth, tracking throughout. Access fixes are quick and unblock everything else, while outside evidence takes weeks and cannot be forced. Re-run the same prompts after each change to see whether anything moved.",
      "body": [
        "Start by correcting any robots or rendering problem and confirming the fix by testing the page as a crawler would see it. Next, align the business name, description and contact details across the website, Google Business Profile, directories and social profiles, and connect the site's structured data to the same identifiers. Then rewrite priority pages so each question is answered first. Only after that does it make sense to invest in reviews and mentions. Change one group at a time and log the date, so any movement can be linked to a cause rather than guessed."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Access",
            "text": "Fix robots rules and unreadable pages."
          },
          {
            "term": "Identity",
            "text": "Make name, description and details match everywhere."
          },
          {
            "term": "Content",
            "text": "Answer each buyer question first on its page."
          },
          {
            "term": "Evidence",
            "text": "Earn genuine reviews, listings and mentions."
          },
          {
            "term": "Tracking",
            "text": "Repeat the same prompts and log every run."
          }
        ]
      }
    }
  ],
  "related": [
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "How Zecadd runs a GEO programme."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt sets and repeat runs."
    },
    {
      "href": "/learn/what-is-generative-engine-optimization/",
      "label": "What is GEO?",
      "note": "Definition and influences."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "The audit that confirms causes."
    }
  ],
  "pillar": "/services/geo-agency/"
};
