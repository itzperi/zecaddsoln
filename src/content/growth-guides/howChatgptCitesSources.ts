import type { ComparisonGuide } from "../types";

export const howChatgptCitesSources: ComparisonGuide = {
  "slug": "how-chatgpt-cites-sources",
  "path": "/learn/how-chatgpt-cites-sources/",
  "crumb": "How ChatGPT cites sources",
  "kind": "guide",
  "title": "How ChatGPT Cites Sources and Chooses Websites | Zecadd",
  "description": "How ChatGPT search shows sources, what OpenAI documents about crawler access, how referral traffic is labelled and what remains unknown about selection.",
  "h1": "How does ChatGPT cite sources, and what decides which sites appear?",
  "lead": "When ChatGPT searches the web, it can show inline citations and a list of sources linked to the pages it used. OpenAI documents which crawlers feed that feature and how to allow them, but it does not publish how sources are ranked, so selection rules remain unknown.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "You want to know how citations appear in ChatGPT",
        "You need to check crawler access",
        "You want to track visits from ChatGPT"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You want a dated record of who ChatGPT names",
        "You need access and entity checks",
        "You want repeat runs done and logged"
      ]
    }
  ],
  "blocks": [
    {
      "id": "how-citations-appear",
      "q": "How does ChatGPT show sources in its answers?",
      "answer": "When ChatGPT uses web search, it can place inline citations next to statements and show a Sources list that links to the pages used. Whether search runs depends on the question and on the user's settings, so many answers appear without any citations at all.",
      "body": [
        "OpenAI's help documentation describes ChatGPT search as combining the model with web results and presenting links to relevant sources. A person can also turn search on for a conversation. When search is off, the answer comes from the model's training and carries no live citations, which is a common reason a business is described inaccurately or not at all. Checking an answer therefore means noting whether web search was on, what the prompt was, the country and the date. Without those details, two people comparing results may be comparing different processes and drawing wrong conclusions about a site's visibility."
      ],
      "sources": [
        {
          "label": "OpenAI Help: ChatGPT search",
          "url": "https://help.openai.com/en/articles/9237897-chatgpt-search"
        }
      ]
    },
    {
      "id": "access",
      "q": "Which OpenAI crawlers affect whether a site can be cited?",
      "answer": "OpenAI documents separate agents: OAI-SearchBot indexes pages for search results, ChatGPT-User fetches a page when a user or action requests it, and GPTBot collects data that may be used for training. A site allowing OAI-SearchBot can appear in search answers, and the training setting is independent.",
      "body": [
        "OAI-SearchBot and GPTBot are controlled through the robots file, so one stray rule can block them, while OpenAI says robots rules may not apply to ChatGPT-User because a person triggers each visit. OpenAI states that allowing the search crawler is how a publisher can appear in ChatGPT search results, and that changes to robots rules can take time to take effect. Whether to allow the training crawler is a business choice with no effect on the others. Review the robots file, security plugins and content delivery network settings, since any of them can block unfamiliar agents. Server logs show which agents have actually visited, which is better evidence than assumptions about what the settings should do."
      ],
      "sources": [
        {
          "label": "OpenAI: Overview of OpenAI crawlers",
          "url": "https://platform.openai.com/docs/bots"
        }
      ]
    },
    {
      "id": "selection",
      "q": "What decides which sources ChatGPT chooses?",
      "answer": "OpenAI has not published ranking rules for ChatGPT search, so the selection factors are unknown. Observed patterns suggest that readable pages, clear answers, recognised entities and independent corroboration all help, but these are working hypotheses to test, not documented requirements.",
      "body": [
        "Anyone claiming to know the formula is guessing, including agencies. Useful work focuses on removing obstacles that can be verified: access, rendering, accuracy and consistent details. It also means studying what the assistant already cites in your category, such as review platforms, directories and publications, and asking whether the business can genuinely appear there. Zecadd's own checks on 16 December 2026 were single runs and showed that named agencies differed from prompt to prompt, so they support a cautious reading. Repeat runs on different days, logged with settings, are the only sound basis for saying a change had an effect."
      ]
    },
    {
      "id": "tracking-visits",
      "q": "How can you see visits that come from ChatGPT?",
      "answer": "Check analytics for referral traffic from chatgpt.com and for links carrying a utm_source parameter that names it, which OpenAI's publisher guidance describes for search citations. Treat the numbers as partial, because many answers produce no click and some visits arrive without a referrer.",
      "body": [
        "Create a segment in analytics for sessions whose source or campaign contains chatgpt, and compare landing pages against the pages you expected to be cited. A rise in direct traffic after a mention can also be an effect of the assistant, though it cannot be proved from analytics alone. Pair the quantitative view with a dated prompt log, so that a gain in visits can be matched to a change in answers. Report these figures as observed, label what could not be measured, and avoid presenting small counts as a trend until several months of data exist."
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
      "href": "/problems/why-am-i-not-showing-up-in-chatgpt/",
      "label": "Why am I not in ChatGPT?",
      "note": "Causes and first fixes."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt sets and repeats."
    },
    {
      "href": "/comparisons/chatgpt-visibility-vs-google-rankings/",
      "label": "ChatGPT visibility vs Google rankings",
      "note": "How the outcomes differ."
    }
  ],
  "pillar": "/services/geo-agency/"
};
