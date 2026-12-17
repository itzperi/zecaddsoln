import type { ComparisonGuide } from "../types";

export const whatIsAnEntityInSeo: ComparisonGuide = {
  "slug": "what-is-an-entity-in-seo",
  "path": "/learn/what-is-an-entity-in-seo/",
  "crumb": "What is an entity in SEO?",
  "kind": "guide",
  "title": "What Is an Entity in SEO? Entity Graph Basics | Zecadd",
  "description": "Entities in SEO explained: what a search or AI system treats as one distinct business, how entity data is built and how to keep yours consistent.",
  "h1": "What is an entity in SEO, and why does it matter for AI search?",
  "lead": "An entity is a distinct, identifiable thing such as a business, a person or a place, which search and AI systems try to recognise and connect to facts about it. Clear entity data helps those systems describe a business correctly, though no markup or profile can force a mention.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "An assistant describes your business wrongly",
        "Directories show different names or details",
        "You want to know what entity work involves"
      ]
    },
    {
      "option": "Book an audit when",
      "when": [
        "You need entity data checked across the web",
        "You want schema linked to one organisation identifier",
        "You want wrong descriptions traced to their sources"
      ]
    }
  ],
  "blocks": [
    {
      "id": "definition",
      "q": "What is an entity in search?",
      "answer": "An entity is a uniquely identifiable thing that search and AI systems can distinguish from similar names: a company, a founder, a product or a city. Systems link an entity to attributes such as what it does, where it operates and who it is connected to.",
      "body": [
        "Names alone are ambiguous. Many businesses share a name, and the same business may appear under variants such as abbreviations or older names. Systems resolve this by looking for consistent attributes across sources: a website, a business profile, directory listings, press mentions and structured data. When the attributes agree, the business is easier to recognise and describe correctly. When they conflict, an assistant may merge two businesses, give outdated details or leave the business out. Entity work is therefore mostly about removing contradictions and making the right facts easy to find, repeat and verify."
      ]
    },
    {
      "id": "entity-graph",
      "q": "What is an entity graph?",
      "answer": "An entity graph is a map of entities and the relationships between them, such as a company that offers a service, employs a founder and operates in a city. Google's Knowledge Graph is the best-known example, and a business can describe its own small graph through structured data.",
      "body": [
        "On a website, the graph is built with identifiers. One organisation identifier is defined once, and every page's markup refers to it: pages belong to the website, the website is published by the organisation, services are provided by it and articles are written by named people. Profile links are listed with the sameAs property so that systems can connect the website to the business's other official pages. The result is a connected description in place of scattered fragments. A script can check that every referenced identifier is defined and that the organisation details are identical everywhere, which prevents contradictions from creeping in."
      ],
      "sources": [
        {
          "label": "Google Search Central: Organization structured data",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/organization"
        }
      ]
    },
    {
      "id": "build",
      "q": "How do you build clear entity data?",
      "answer": "Build it in five steps: fix one official name and description, make every profile and directory match it, publish Organization markup with sameAs links, add named people where relevant, and correct third-party sources that are wrong. Never invent profiles, awards or identifiers to appear more established.",
      "body": [
        "Start by auditing what exists: search the business name, read how directories describe it and note differences in name, address, phone and services. Update the profiles the business controls, and ask directory owners to correct the rest. Claim the Google Business Profile if the business is eligible. Reference sources that the business does not control only if they are reliable. A Wikidata or Wikipedia entry is appropriate only when the business meets the notability standards, and self-promotional entries are removed. Record every change and recheck how assistants describe the business after a few weeks, noting that results vary between runs."
      ],
      "list": {
        "ordered": true,
        "items": [
          {
            "term": "Fix the description",
            "text": "One official name and a short factual description."
          },
          {
            "term": "Align profiles",
            "text": "Make directories and social profiles match."
          },
          {
            "term": "Publish markup",
            "text": "Organization schema with sameAs links."
          },
          {
            "term": "Name people",
            "text": "Add real authors or reviewers where relevant."
          },
          {
            "term": "Correct sources",
            "text": "Ask third parties to fix wrong details."
          }
        ]
      }
    },
    {
      "id": "limits",
      "q": "What can entity work not do?",
      "answer": "Entity work cannot guarantee a knowledge panel, a citation or a recommendation. It removes confusion and gives systems accurate facts to use, but whether an assistant names a business also depends on its sources, the question asked and the model's own behaviour, all of which change.",
      "body": [
        "Be careful with claims in this area. A knowledge panel appears when Google decides there is enough reliable information, and a business can claim one only after it exists. Schema markup supports understanding but does not create reputation. Entity work also takes time, since third-party sources update slowly and assistants refresh on their own schedules. Measure it by checking branded prompts on different days and recording whether the description is correct, which is a more honest test than counting mentions. If the descriptions improve, report it as observed. If not, say so and look for the source of the error."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "Entity and mention work."
    },
    {
      "href": "/learn/what-is-schema-markup/",
      "label": "What is schema markup?",
      "note": "Structured data basics."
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
    }
  ],
  "pillar": "/services/geo-agency/"
};
