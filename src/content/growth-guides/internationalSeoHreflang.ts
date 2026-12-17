import type { ComparisonGuide } from "../types";

export const internationalSeoHreflang: ComparisonGuide = {
  "slug": "international-seo-hreflang",
  "path": "/learn/international-seo-hreflang/",
  "crumb": "International SEO and hreflang",
  "kind": "guide",
  "title": "International SEO and Hreflang: A Practical Guide | Zecadd",
  "description": "International SEO explained: choosing country and language structure, using hreflang correctly, avoiding duplicate pages and serving customers remotely.",
  "h1": "International SEO: structure, hreflang and honest remote positioning",
  "lead": "International SEO is the work of making a site findable in other countries and languages. It involves choosing a URL structure, using hreflang to link language and country versions, avoiding duplicate pages and describing delivery truthfully, with no pretence of local offices that do not exist.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "You sell to customers in several countries",
        "You are deciding between subfolders and country domains",
        "Your regional pages compete with each other"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want a country and language plan",
        "You need hreflang checked",
        "You want a remote-delivery page written honestly"
      ]
    }
  ],
  "blocks": [
    {
      "id": "structure",
      "q": "How should a site be structured for several countries?",
      "answer": "Common structures are country domains, subdomains and subfolders. For most businesses, subfolders on one domain are the simplest to maintain, while country domains give the strongest geographic signal at higher cost. Choose by resources and by whether pages truly differ between countries.",
      "body": [
        "Create separate country pages only when something real differs: the currency, regulations, availability, case studies or the way service is delivered. If the content is the same in two English-speaking countries, one page often serves both better than two near-duplicates that compete with each other. Zecadd, based in Chennai, serves clients in several countries remotely and therefore explains time-zone cover, communication rhythm and reporting cadence on its market pages, without claiming offices abroad. Whatever structure is chosen, keep it consistent, avoid mixing signals, and record the reasoning so later changes do not undo it."
      ]
    },
    {
      "id": "hreflang",
      "q": "What is hreflang and how is it used?",
      "answer": "Hreflang is an annotation that tells Google about alternate versions of a page for different languages or regions. Each version must list itself and every alternate, using language and optional country codes, and the references must be reciprocal. A default version can be declared with x-default.",
      "body": [
        "Errors are common. Missing return links can make Google ignore or misread the annotation, and a wrong code is invalid, so each address must be live and indexable. Hreflang can be placed in the page head, in HTTP headers or in the sitemap. It helps Google point users to the right language or region version, and Google describes no ranking boost from it. Test with a crawler that reports annotation errors, and recheck after template changes. Use it only where real alternate versions exist, and not as a way to multiply pages."
      ],
      "sources": [
        {
          "label": "Google Search Central: Localized versions of your pages",
          "url": "https://developers.google.com/search/docs/specialty/international/localized-versions"
        }
      ]
    },
    {
      "id": "duplicate",
      "q": "How do you avoid duplicate and thin country pages?",
      "answer": "Avoid them by publishing a country page only when it holds information unique to that country, merging pages that differ only in a place name, and using one hub where facts are shared. Google's spam policies treat swapped-name pages as doorway or scaled content abuse.",
      "body": [
        "Check each planned page with a simple test: what would a visitor from that country learn here that they could not learn elsewhere on the site? Examples include local regulations, currency, working-hours overlap, how invoicing works and examples of clients in the region, if real. If the answer is nothing, place the information in a table on a shared page. Zecadd applies this to its own plan, which is why it builds a hub for Tamil Nadu in place of 38 clones and why country pages come only after real facts exist. Review traffic after ninety days and merge pages that earn nothing."
      ],
      "sources": [
        {
          "label": "Google Search Central: Spam policies for Google web search",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        }
      ]
    },
    {
      "id": "remote",
      "q": "How should a remote business describe serving another country?",
      "answer": "Describe it plainly: where the team is based, how calls are scheduled across time zones, how reports are shared and how work proceeds without a local office. Never use a virtual address, a fake local number or a location page that implies a presence the business does not have.",
      "body": [
        "Buyers usually accept remote delivery when it is clear and specific. A good page names the overlap hours, the way communication works, the tools used for reporting and the process for approvals. It also states what the business cannot do, such as visit in person. Directory profiles and Google Business Profile entries should use the real location only. Misleading location claims can lead to suspended profiles and damage trust with the buyers the business wants. Honesty here is also a competitive advantage, since many competitors blur the point and buyers notice when details do not add up."
      ]
    }
  ],
  "related": [
    {
      "href": "/learn/tamil-seo-guide/",
      "label": "Tamil SEO guide",
      "note": "Language setup and measurement."
    },
    {
      "href": "/comparisons/local-seo-vs-national-seo/",
      "label": "Local vs national SEO",
      "note": "Choosing by customer location."
    },
    {
      "href": "/comparisons/programmatic-vs-manual-pages/",
      "label": "Programmatic vs manual pages",
      "note": "Scaled page risk."
    },
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "Full programme."
    }
  ],
  "pillar": "/services/seo-agency/"
};
