import type { ServicePillar } from "../types";

export const geoAudit: ServicePillar = {
  "slug": "geo-audit",
  "path": "/services/geo-audit/",
  "crumb": "GEO Audit",
  "title": "GEO Audit: Can AI Assistants Find and Name You? | Zecadd",
  "description": "A GEO audit tests crawler access, entity consistency and third-party evidence to show why ChatGPT, Perplexity and Gemini do or do not name you.",
  "h1": "GEO audit: why AI assistants do or do not name your business",
  "lead": "Zecadd's GEO audit checks the three things generative assistants depend on: whether crawlers can read your site, whether your identity is consistent across the web, and whether independent sources describe you. Prompt runs show the result, and no mention is promised.",
  "serviceType": "Generative engine optimization audit",
  "keywords": [
    "GEO audit",
    "AI crawler access",
    "Entity consistency",
    "Third-party evidence",
    "Prompt logs"
  ],
  "blocks": [
    {
      "id": "geo-audit-access",
      "q": "How does the audit test crawler access?",
      "answer": "The audit reads the robots file for rules affecting OAI-SearchBot, PerplexityBot, Claude-SearchBot and Googlebot, checks that key text appears in the page's initial HTML, and looks for security tools or firewalls that block unfamiliar bots. Server logs, where available, show which agents actually visit.",
      "body": [
        "Each assistant publishes the names of its crawlers and what each does, and the audit follows those documents. User-triggered fetchers such as ChatGPT-User and Perplexity-User are noted separately, because their vendors say robots rules may not apply to them. Blocking training crawlers is a business choice and is reported separately from search access. Pages that need scripts to show their text, or sit behind logins and pop-ups, are flagged. Zecadd records every change to the robots file with its date. Any rule that blocks a search agent is reported with the line that causes it."
      ]
    },
    {
      "id": "geo-audit-entity",
      "q": "What does the entity and evidence check involve?",
      "answer": "The audit compares the business's name, description, services and contact details across its website, profiles and directories, and lists which independent sources describe it. Conflicts and gaps are logged, because assistants can merge businesses, repeat outdated facts or omit a business that few sources describe.",
      "body": [
        "Third-party sources appearing for the client's category prompts, such as comparison lists, directories and publications, are listed with whether the client appears on each. Zecadd does not buy listings or write reviews. Gaps are ranked by effort: accurate controlled profiles first, then earned coverage. The audit notes where schema is missing or contradicts the page. The findings show where the business is hard to recognise, not why any single answer was given. Corrections to profiles controlled by the client are listed with the exact wording to use, and requests to other site owners are logged, so progress on each conflict can be followed."
      ],
      "links": [
        {
          "href": "/learn/what-is-an-entity-in-seo/",
          "label": "What is an entity in SEO?"
        }
      ]
    },
    {
      "id": "geo-audit-prompts",
      "q": "How are prompt runs recorded?",
      "answer": "Zecadd writes a prompt set with the client from real buyer questions, then runs it across assistants on several days. Each run records the assistant, date, location, settings, brands named in order and sources cited. Results are summarised as observed patterns with sample size stated.",
      "body": [
        "Both discovery prompts, which do not name the client, and branded prompts, which do, are used, because they reveal different problems. Turning web search on and off shows the difference between what a model recalls and what it retrieves. Single runs are never presented as rankings. Zecadd's own single-run checks on 16 December 2026 gave three different shortlists from three assistants for one prompt, which is why repeated runs are standard. Assistants that cannot be tested are listed as unknown. Results are saved with dated screenshots where the platform permits it."
      ]
    },
    {
      "id": "geo-audit-output",
      "q": "What is delivered and what comes next?",
      "answer": "The audit delivers the prompt log, a findings report on access, entity and evidence, and a fix list ranked by effort and likely effect, with every item labelled measured, observed or unknown. A proposed scope follows, and the client can act on the findings with or without Zecadd.",
      "body": [
        "The report states which fixes depend on the client's developers, which need content and which need time, such as earned mentions. A retest after fixes repeats the same prompts so changes can be compared. Zecadd reports improvements and non-improvements with equal plainness, and it does not promise citations, rankings or a number of mentions. Pricing is discussed in the scope document. Reports state the date of each run, the settings used and the number of repeats, so the client understands how much confidence each finding deserves, and the retest uses identical prompts to keep the comparison fair and the evidence easy to follow over time."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "Programme after the audit."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt logs."
    },
    {
      "href": "/learn/how-chatgpt-cites-sources/",
      "label": "How ChatGPT cites sources",
      "note": "Agents and settings."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "Audit across assistants."
    }
  ]
};
