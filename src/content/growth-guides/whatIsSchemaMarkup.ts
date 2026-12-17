import type { ComparisonGuide } from "../types";

export const whatIsSchemaMarkup: ComparisonGuide = {
  "slug": "what-is-schema-markup",
  "path": "/learn/what-is-schema-markup/",
  "crumb": "What is schema markup?",
  "kind": "guide",
  "title": "What Is Schema Markup? Structured Data Explained | Zecadd",
  "description": "Schema markup explained for business owners: what structured data is, which types a service business needs, common mistakes and how to validate it.",
  "h1": "What is schema markup, and which types does a business need?",
  "lead": "Schema markup is structured data, usually written in JSON-LD, that tells search engines and AI systems what a page is about: the organisation, the service, the author and the questions answered. It supports understanding and eligibility for some features, but it must match visible text and does not guarantee rankings.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "You are unsure what structured data is for",
        "You want to know which types a service business needs",
        "You need to check existing markup for mistakes"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "Your markup shows errors in testing tools",
        "You run several pages that need one connected entity",
        "You want markup reviewed with the page copy"
      ]
    }
  ],
  "blocks": [
    {
      "id": "definition",
      "q": "What is schema markup?",
      "answer": "Schema markup is a vocabulary from schema.org that labels the parts of a page for machines: who published it, what service it describes, which questions it answers. Google recommends writing it in JSON-LD, a block of data placed in the page that does not change what visitors see.",
      "body": [
        "Search engines read the text of a page and infer its meaning, but structured data states that meaning outright. A page can declare that a business is an organisation with a name, logo, phone number and profile links, and that a separate section describes a service offered by that organisation. Markup does not make a page rank higher on its own. It helps systems connect pages to entities and can make pages eligible for certain search features. It also carries risk when wrong, since markup that contradicts visible content can breach Google's guidelines. The safest approach is to mark up only what the visitor can see."
      ],
      "sources": [
        {
          "label": "Google Search Central: Introduction to structured data markup",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
        }
      ]
    },
    {
      "id": "types",
      "q": "Which schema types does a service business need?",
      "answer": "A service business usually needs Organization, WebSite, WebPage, BreadcrumbList and Service types, linked together with stable identifiers. Article markup suits guides, and FAQPage suits visible question lists. LocalBusiness belongs only where the business has a real public address and serves customers there.",
      "body": [
        "Connecting the types matters more than adding many. One Organization identifier, reused on every page, tells systems that all pages belong to the same entity. Each service page then declares a Service provided by that organisation, with the area served. Breadcrumbs describe where the page sits in the site. Review and rating markup should appear only for genuine, visible reviews of the specific item, which Google's guidelines require. Businesses without a public address should not publish a LocalBusiness block with an invented one. After publishing, check that every referenced identifier is defined somewhere in the site's markup."
      ]
    },
    {
      "id": "mistakes",
      "q": "What are the most common schema markup mistakes?",
      "answer": "The most common mistakes are markup that does not match visible text, copied templates with another business's details, missing or duplicated identifiers, review markup without real reviews, and invented addresses. Each can trigger errors in testing tools, loss of eligibility for features or manual action under spam policies.",
      "body": [
        "Templates copied between sites often keep the old name, phone number or logo, which creates conflicting entity data. Plugins that generate markup automatically can also output contradictory blocks on the same page. FAQ markup added for questions that are not on the page is a policy breach, and Google says FAQ rich results are shown only for well-known, authoritative government and health sites, so the markup rarely brings a visible reward. Dates matter as well: a modified date that changes without a real prose change is misleading. Review the output after every template update, and keep one person responsible for the entity details used everywhere."
      ],
      "sources": [
        {
          "label": "Google Search Central: FAQ structured data",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/faqpage"
        }
      ]
    },
    {
      "id": "validate",
      "q": "How do you check that schema markup is correct?",
      "answer": "Check markup in three steps: run the page through Google's Rich Results Test for eligible features, run it through the Schema Markup Validator for general schema.org errors, and compare the markup with the visible page by eye. Recheck after each template or content change.",
      "body": [
        "The Rich Results Test shows whether a page's markup qualifies for the features Google supports. The Schema Markup Validator checks syntax against the full schema.org vocabulary, including types Google does not show as rich results. Neither tool confirms that the markup is truthful, so a human check against the visible page remains necessary. For a whole site, script a check that every referenced identifier is defined and that the same organisation details appear everywhere. Search Console's enhancement reports show errors found at scale after the pages are crawled. Keep a log of changes so that a sudden drop in eligibility can be traced to a specific edit."
      ],
      "sources": [
        {
          "label": "Rich Results Test",
          "url": "https://search.google.com/test/rich-results"
        },
        {
          "label": "Schema Markup Validator",
          "url": "https://validator.schema.org/"
        }
      ]
    }
  ],
  "related": [
    {
      "href": "/services/aeo-agency/",
      "label": "AEO agency",
      "note": "Markup as part of answer optimization."
    },
    {
      "href": "/learn/what-is-answer-engine-optimization/",
      "label": "What is AEO?",
      "note": "Answer-first passages."
    },
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "Technical foundations."
    },
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "Entity data for AI systems."
    }
  ],
  "pillar": "/services/aeo-agency/"
};
