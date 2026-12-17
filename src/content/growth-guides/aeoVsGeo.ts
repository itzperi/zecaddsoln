import type { ComparisonGuide } from "../types";

export const aeoVsGeo: ComparisonGuide = {
  "slug": "aeo-vs-geo",
  "path": "/comparisons/aeo-vs-geo/",
  "crumb": "AEO vs GEO",
  "kind": "guide",
  "title": "AEO vs GEO: Key Differences and Which Comes First | Zecadd",
  "description": "AEO and GEO are often confused. Compare what each targets, how each is measured and what a business should do first, with limits stated plainly.",
  "h1": "AEO vs GEO: what is the difference?",
  "lead": "AEO structures individual pages so a single passage can be extracted as the answer, while GEO builds a brand's presence so AI assistants name it when they write recommendations. AEO works at the passage level and GEO at the brand level, and both depend on pages that systems can read.",
  "decisions": [
    {
      "option": "Choose AEO work when",
      "when": [
        "You own pages that already rank",
        "Your answers sit below long introductions",
        "You want to appear in snippets and voice replies"
      ]
    },
    {
      "option": "Choose GEO work when",
      "when": [
        "Assistants recommend competitors in your field",
        "Directory entries disagree about your business",
        "You lack independent mentions"
      ]
    }
  ],
  "blocks": [
    {
      "id": "core-difference",
      "q": "What is the core difference between AEO and GEO?",
      "answer": "AEO targets the passage and GEO targets the brand. An AEO edit makes one paragraph easy to lift as an answer, while a GEO effort makes a business recognisable and corroborated so that assistants include it in a recommendation. One edits text, the other shapes reputation and identity.",
      "body": [
        "A page can be excellent for AEO and still produce no mentions in assistants, because the business behind it has few outside references. A business can be well known and still lose answer boxes, because its pages open with marketing language instead of answers. The two efforts therefore address different failures. AEO changes can be made on the site in days and checked with a rerun of the target question. GEO changes depend partly on third parties, such as review sites and publications, and take weeks. Because of that gap, results from the two should be reported separately, even when one team does both."
      ]
    },
    {
      "id": "techniques",
      "q": "Which techniques belong to AEO and which to GEO?",
      "answer": "AEO techniques include question-led headings, forty-to-sixty-word direct answers, tables and numbered steps, and matching structured data. GEO techniques include crawler access checks, consistent entity details, genuine reviews, directory presence and expert contributions to publications. A few, such as clear facts and named sources, serve both.",
      "body": [
        "Sorting techniques helps with budgeting. AEO work is mostly editorial and technical: it can be finished page by page. GEO work is partly editorial, such as a clear organisation description, and partly relational, such as persuading a publication to quote an expert. Some tasks look like GEO but are really AEO, for example rewriting a page so an assistant can quote it accurately. Others look like AEO but depend on GEO, such as a structured data block that names an organisation no independent source mentions. Listing every task under its main purpose keeps the plan honest about what is within a team's control."
      ],
      "table": {
        "caption": "Techniques sorted by main purpose",
        "head": [
          "Technique",
          "Main purpose",
          "Within your control?"
        ],
        "rows": [
          [
            "Answer-first rewrite",
            "AEO",
            "Yes"
          ],
          [
            "Question-led headings",
            "AEO",
            "Yes"
          ],
          [
            "Matching structured data",
            "AEO",
            "Yes"
          ],
          [
            "Robots and crawler access",
            "GEO",
            "Yes"
          ],
          [
            "Consistent entity details",
            "GEO",
            "Mostly"
          ],
          [
            "Third-party reviews and mentions",
            "GEO",
            "Partly"
          ]
        ]
      }
    },
    {
      "id": "measurement",
      "q": "How do you measure AEO and GEO differently?",
      "answer": "AEO is measured by whether a specific question returns your passage, tracked with dated captures. GEO is measured by how often the brand is named across repeated runs of a fixed prompt set. The first checks a page, the second checks a brand, and each needs repeats to be reliable.",
      "body": [
        "For AEO, record the question, the surface, the date and which source the answer cited. For GEO, record each prompt, the assistant, the brands named and the sources shown, repeating runs on different days. Do not combine the two into one score, because a rise in one can hide a fall in the other. Search Console helps with AEO since it shows impressions for question-style queries. GEO has no equivalent first-party report, so evidence comes from your own logs and, where it exists, referral visits from assistant domains in analytics. Say so in any report, and label unmeasured areas as unknown."
      ]
    },
    {
      "id": "which-first",
      "q": "Which should a business do first?",
      "answer": "Most businesses should start with AEO on their highest-value pages, because the edits are within their control and benefit readers immediately, then add GEO as the entity and outside evidence work matures. A business missing from assistant answers entirely may reverse the order after an audit.",
      "body": [
        "The audit decides. If branded prompts return wrong or empty answers, entity work comes first, because nothing else will be recognised. If branded prompts are correct but discovery prompts omit the business, third-party evidence and answer-first content both matter. If the pages are unreadable to crawlers, both AEO and GEO wait until access is fixed. Neither effort has a guaranteed outcome, and any agency promising citations or answer boxes is overstating what it controls. A fair plan names the prompts, the surfaces, the number of repeats and the review date for each target."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/aeo-agency/",
      "label": "AEO agency",
      "note": "Answer-first content and markup."
    },
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "Brand citations in AI assistants."
    },
    {
      "href": "/comparisons/seo-vs-aeo-vs-geo/",
      "label": "SEO vs AEO vs GEO",
      "note": "The three disciplines compared."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt sets and repeat runs."
    }
  ],
  "pillar": "/services/geo-agency/"
};
