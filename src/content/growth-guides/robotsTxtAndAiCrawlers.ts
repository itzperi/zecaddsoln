import type { ComparisonGuide } from "../types";

export const robotsTxtAndAiCrawlers: ComparisonGuide = {
  "slug": "robots-txt-and-ai-crawlers",
  "path": "/learn/robots-txt-and-ai-crawlers/",
  "crumb": "robots.txt and AI crawlers",
  "kind": "guide",
  "title": "robots.txt and AI Crawlers: What to Allow and Block | Zecadd",
  "description": "How robots.txt works with OpenAI, Perplexity, Anthropic and Google crawlers: search agents, user-triggered fetchers, training bots and what it cannot do.",
  "h1": "robots.txt and AI crawlers: which agents to allow, and what it cannot do",
  "lead": "A robots.txt file tells crawlers which parts of a site they may request. AI companies publish separate agents for search, user-triggered fetches and training, so one blanket rule can block more than intended, and robots.txt cannot keep a page out of search or secure private content.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "You want your business named in AI answers",
        "A security plugin or host may be blocking bots",
        "You must decide about AI training crawlers"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want your robots file read line by line",
        "You need server logs checked for AI agents",
        "You want a policy you can explain to your team"
      ]
    }
  ],
  "blocks": [
    {
      "id": "what-it-does",
      "q": "What can robots.txt do, and what can it not do?",
      "answer": "Robots.txt manages crawler traffic, mainly to avoid overloading a site. Google states that it is not a mechanism for keeping a page out of Google, and that noindex or a password should be used instead. Compliance is voluntary, so some crawlers may ignore it.",
      "body": [
        "The file must be named robots.txt and sit at the root of the site host it controls. Google says respectable crawlers obey it, while others might not, and that private information should be protected by other methods such as passwords. Different crawlers also interpret syntax differently. A page blocked in robots.txt can still appear in results if other sites link to it, which is why noindex, on a page that crawlers are allowed to fetch, is the documented way to keep a page out of search. Rules should be tested and logged."
      ],
      "sources": [
        {
          "label": "Google Search Central: Introduction to robots.txt",
          "url": "https://developers.google.com/search/docs/crawling-indexing/robots/intro"
        }
      ]
    },
    {
      "id": "agents",
      "q": "Which agents do AI companies publish?",
      "answer": "OpenAI publishes OAI-SearchBot for search, GPTBot for training and ChatGPT-User for user-triggered visits. Perplexity publishes PerplexityBot for its search index and Perplexity-User for user requests. Anthropic publishes ClaudeBot for training, Claude-User for user requests and Claude-SearchBot for improving search result quality.",
      "body": [
        "OpenAI says its settings are independent: a site can allow OAI-SearchBot to appear in ChatGPT search while disallowing GPTBot to opt out of training. Perplexity says PerplexityBot is not used to crawl content for foundation models. Anthropic says that disabling Claude-SearchBot may reduce visibility in search results and that disabling Claude-User may reduce visibility for user-directed search. Each vendor also publishes address ranges for allowing its agents in a firewall. Names and behaviour change, so the vendor pages are the reference. Zecadd lists the agents in the client's report with the date each vendor page was last read, so the client can see which names were current when the audit ran and when to recheck."
      ],
      "sources": [
        {
          "label": "OpenAI: Overview of OpenAI crawlers",
          "url": "https://platform.openai.com/docs/bots"
        },
        {
          "label": "Perplexity: Perplexity crawlers",
          "url": "https://docs.perplexity.ai/guides/bots"
        },
        {
          "label": "Anthropic: Does Anthropic crawl data from the web?",
          "url": "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler"
        }
      ]
    },
    {
      "id": "user-fetch",
      "q": "Do robots rules apply to user-triggered fetches?",
      "answer": "Not necessarily. OpenAI says robots rules may not apply to ChatGPT-User because a person triggers each visit, and Perplexity says Perplexity-User generally ignores robots rules for the same reason. Search and training agents are the ones robots rules are meant to control.",
      "body": [
        "The distinction matters when planning. Blocking a user-triggered agent in robots.txt may not stop its visits, and allowing it does not make a page appear in search. Anthropic says its bots honour robots directives, and its documentation describes Claude-User as respecting site owner controls. If a business needs to restrict access reliably, firewall rules or authentication are firmer tools than a robots file. Server logs show which agents actually visit, which is better evidence than assumptions about what a setting should do. Zecadd reports which agents it saw in logs, with dates, and marks any it could not observe as unknown."
      ],
      "sources": [
        {
          "label": "OpenAI: Overview of OpenAI crawlers",
          "url": "https://platform.openai.com/docs/bots"
        },
        {
          "label": "Perplexity: Perplexity crawlers",
          "url": "https://docs.perplexity.ai/guides/bots"
        }
      ]
    },
    {
      "id": "choose",
      "q": "How should a business decide what to allow?",
      "answer": "Allow the search agents if you want to appear in AI answers, treat training agents as a separate business decision, and review security plugins and firewalls that may block unfamiliar bots. Both OpenAI and Perplexity say changes can take about a day to be reflected.",
      "body": [
        "Open the robots file and look for blanket disallow rules left from development, rules naming the agents above and any CDN or security setting that blocks unknown bots. Some sites block training crawlers for licensing reasons, which is a legitimate choice with no effect on search agents when set correctly. Record every change with a date, retest with server logs and record which agents appear. Allowing a crawler is a precondition for being cited and never a guarantee. Zecadd reports access findings as measured and any visibility effect as observed."
      ],
      "sources": [
        {
          "label": "OpenAI: Overview of OpenAI crawlers",
          "url": "https://platform.openai.com/docs/bots"
        }
      ]
    }
  ],
  "related": [
    {
      "href": "/services/geo-audit/",
      "label": "GEO audit",
      "note": "Access, entity and evidence checks."
    },
    {
      "href": "/problems/why-am-i-not-showing-up-in-chatgpt/",
      "label": "Why am I not showing up in ChatGPT?",
      "note": "Diagnose step by step."
    },
    {
      "href": "/learn/how-chatgpt-cites-sources/",
      "label": "How ChatGPT cites sources",
      "note": "Agents and settings."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Crawl and render checks."
    }
  ],
  "pillar": "/services/geo-audit/"
};
