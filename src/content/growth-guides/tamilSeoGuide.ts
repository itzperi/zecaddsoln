import type { ComparisonGuide } from "../types";

export const tamilSeoGuide: ComparisonGuide = {
  "slug": "tamil-seo-guide",
  "path": "/learn/tamil-seo-guide/",
  "crumb": "Tamil SEO guide",
  "kind": "guide",
  "title": "Tamil SEO Guide: Ranking in Tamil and English | Zecadd",
  "description": "How to approach SEO for Tamil-speaking customers: language choice, Tamil and romanised queries, page setup and measurement, without assumptions about volume.",
  "h1": "Tamil SEO: how to reach customers who search in Tamil and English",
  "lead": "Customers in Tamil Nadu may search in Tamil script, in English or in a mix, and the right content language depends on what your own data shows. This guide covers how to check that, how to set up Tamil pages correctly and how to measure results without guessing search volume.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "Your customers speak Tamil but your site is English only",
        "You are unsure whether to publish Tamil pages",
        "You want a method to test demand before writing"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want a language check from Search Console",
        "You need Tamil and English pages linked correctly",
        "You want Tamil answers checked in AI assistants"
      ]
    }
  ],
  "blocks": [
    {
      "id": "which-language",
      "q": "Should a Tamil Nadu business publish pages in Tamil?",
      "answer": "Publish in Tamil when your customers ask for services in Tamil, which you can check in Search Console queries, enquiries and sales calls. Many businesses will need both languages, but each page should serve one language well and not mix them awkwardly.",
      "body": [
        "Do not assume. Look at the queries already bringing impressions: are any typed in Tamil script, in English or in Tamil words written with English letters? Ask the sales team which language customers use on the phone and on WhatsApp. Sectors differ, so a clinic serving older patients may see more Tamil than a software firm serving businesses. If demand exists, start with the two or three pages that bring enquiries and publish careful Tamil versions written by a native speaker, not machine translation. Zecadd cannot give search volumes for Tamil queries from free sources, and will not invent them, so the test is your own data."
      ]
    },
    {
      "id": "setup",
      "q": "How do you set up Tamil and English pages correctly?",
      "answer": "Give each language its own address, mark the page language with the lang attribute, write natural Tamil in UTF-8, and link the versions to each other with hreflang annotations. If the home page redirects visitors automatically, Google suggests an x-default fallback version for unmatched languages.",
      "body": [
        "Google documents hreflang as a way to tell it about localised versions of a page, with each version listing itself and the others, so the links must be reciprocal. Use ta for Tamil and en for English. Fonts must display Tamil properly on phones, which is worth testing on real devices. Titles and descriptions should be written in the page language, because snippets drawn from them appear in results. Do not publish a Tamil page that is only partly translated, since mixed pages confuse readers and may be treated as low quality. Keep names, addresses and phone numbers identical across both versions."
      ],
      "sources": [
        {
          "label": "Google Search Central: Localized versions of your pages",
          "url": "https://developers.google.com/search/docs/specialty/international/localized-versions"
        }
      ]
    },
    {
      "id": "queries",
      "q": "How do Tamil and romanised queries affect research?",
      "answer": "Searchers may type Tamil in Tamil script or in English letters, and assistants may also be asked in either form, so keyword research must check both. Use Search Console, the suggestions that search engines display, and the language of real customer messages, not a single tool's estimates.",
      "body": [
        "Tools that estimate volume often cover Tamil poorly, so treat their numbers as rough. A more reliable method is to collect actual phrases from enquiries and calls, then search them in both scripts and see which pages appear and what features show, such as maps or answer boxes. Record the findings in a sheet with the date. Write the page to answer the question in the language the searcher used, and where both forms are common, a bilingual heading with the main text in one language can help. Test with assistants too, since they may answer in a different language from the question and name different businesses."
      ]
    },
    {
      "id": "measure",
      "q": "How do you measure Tamil content?",
      "answer": "Measure it with Search Console by filtering queries and pages for the Tamil versions, with enquiries and WhatsApp messages by landing page, and with dated checks of AI answers in Tamil. Compare against the English equivalents and keep a log of changes to the pages.",
      "body": [
        "Allow time for indexing and assessment, which can take weeks, and avoid judging a page after days. If Tamil pages earn impressions but few clicks, review the titles and snippets, since they may not match how people phrase the question. If they earn clicks but no enquiries, review whether the page answers the buyer's actual needs. Report only what is measured and label gaps as unknown. Zecadd's captured results so far come from English-language pages, and no Tamil-language result has been captured yet, which the case studies page makes clear."
      ]
    }
  ],
  "related": [
    {
      "href": "/markets/tamil-nadu/",
      "label": "Tamil Nadu hub",
      "note": "All 38 districts."
    },
    {
      "href": "/learn/international-seo-hreflang/",
      "label": "International SEO and hreflang",
      "note": "Language and country versions."
    },
    {
      "href": "/services/local-seo-agency/",
      "label": "Local SEO agency",
      "note": "Profile and map work."
    },
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "How Zecadd runs an SEO programme."
    }
  ],
  "pillar": "/services/seo-agency/"
};
