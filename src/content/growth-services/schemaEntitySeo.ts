import type { ServicePillar } from "../types";

export const schemaEntitySeo: ServicePillar = {
  "slug": "schema-entity-seo",
  "path": "/services/schema-entity-seo/",
  "crumb": "Schema and Entity SEO",
  "title": "Schema Markup and Entity SEO Implementation Service | Zecadd",
  "description": "Schema markup and entity SEO: one organisation identifier, valid structured data that matches visible text, and consistent details across the web.",
  "h1": "Schema and entity SEO: one clear identity across your site and the web",
  "lead": "Zecadd implements schema.org structured data and entity clean-up so search engines and AI assistants can tell who a business is, what it offers and where it operates. Markup matches visible text, every identifier is checked, and no rich result or citation is promised.",
  "serviceType": "Schema markup and entity SEO",
  "keywords": [
    "Schema markup",
    "Entity SEO",
    "JSON-LD",
    "sameAs profiles",
    "Organization schema"
  ],
  "blocks": [
    {
      "id": "schema-scope",
      "q": "What does schema implementation include?",
      "answer": "Schema implementation includes JSON-LD for the organisation, website, pages, breadcrumbs, services and articles, all connected to one organisation identifier. Zecadd writes markup that matches the visible text, validates it before every release and rechecks it after every template change on the site.",
      "body": [
        "The usual set is Organization, WebSite, WebPage, BreadcrumbList and Service, with Article for guides and Person where a named author or reviewer is shown. Review and rating markup is added only for genuine, visible reviews of the specific item. Businesses without a public address do not receive a local business block with an invented one. A script checks that every referenced identifier is defined and that organisation details are identical everywhere. Zecadd has no captured client results for schema alone, and the report states that markup supports understanding and eligibility, not rankings. Each page is retested after changes."
      ]
    },
    {
      "id": "schema-entity",
      "q": "What is entity clean-up and why does it matter?",
      "answer": "Entity clean-up makes the business's name, description, services, contact details and profile links identical across its website and the profiles it controls. Conflicting details lead search systems and assistants to merge businesses, show outdated facts or leave the business out.",
      "body": [
        "The work starts with an inventory: website, Google Business Profile, directories, social profiles and any listings that name the business. Differences are logged, and the correct version is agreed with the client. Controlled profiles are corrected, and profiles run by others are requested to change where possible. Official profile links are listed with sameAs in the markup so systems can connect them. A change log records every edit with its date. Entity consistency does not guarantee a knowledge panel or a mention, and Zecadd reports it as a foundation, not a result. Changes are reviewed monthly."
      ],
      "links": [
        {
          "href": "/learn/what-is-an-entity-in-seo/",
          "label": "What is an entity in SEO?"
        }
      ]
    },
    {
      "id": "schema-checks",
      "q": "How is structured data validated?",
      "answer": "Zecadd validates markup with Google's Rich Results Test for eligible features, the Schema Markup Validator for general errors and a comparison against the visible page. Search Console enhancement reports then show errors found at scale after crawling, and a change log traces any drop to its edit.",
      "body": [
        "Neither tool confirms that markup is truthful, so a human check against the page remains part of every release. Plugins that output conflicting or duplicate blocks are replaced or reconfigured, and templates copied from other sites are cleaned of their old names and numbers. FAQ markup is added only for questions visible on the page, and Google shows FAQ rich results only for well-known government and health sites, so Zecadd treats it as clarity. Modified dates change only when prose changes, because a moving date without edits misleads readers and systems."
      ]
    },
    {
      "id": "schema-ai",
      "q": "Does schema help AI search?",
      "answer": "Schema helps AI search indirectly by stating entity facts clearly, but Google says structured data is not required for its AI features and no special markup is needed. Zecadd treats schema as a clarity and eligibility layer and measures AI visibility separately through dated prompt logs.",
      "body": [
        "Other assistants have not published rules about structured data, so claims that markup causes citations are unsupported. The reliable benefits are fewer contradictions, easier machine reading and eligibility for features that Google supports. The same facts should also appear in plain text, because assistants read pages as text. After release, prompt logs and Search Console are reviewed together, with unknowns labelled. If markup shows no measurable benefit, it is kept for accuracy and not presented as a growth lever. Reports label each benefit as measured, observed or unknown, so the client can see which gains are real."
      ]
    }
  ],
  "related": [
    {
      "href": "/learn/what-is-schema-markup/",
      "label": "What is schema markup?",
      "note": "Types and mistakes."
    },
    {
      "href": "/learn/what-is-an-entity-in-seo/",
      "label": "What is an entity in SEO?",
      "note": "Identity across sources."
    },
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Crawl and render checks."
    },
    {
      "href": "/services/geo-agency/",
      "label": "GEO agency",
      "note": "Citations in assistants."
    }
  ]
};
