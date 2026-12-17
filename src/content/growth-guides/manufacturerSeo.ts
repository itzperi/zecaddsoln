import type { ComparisonGuide } from "../types";

export const manufacturerSeo: ComparisonGuide = {
  "slug": "manufacturer-seo",
  "path": "/industries/manufacturer-seo/",
  "crumb": "SEO for manufacturers",
  "kind": "guide",
  "title": "SEO, AEO and GEO for Manufacturers and Suppliers | Zecadd",
  "description": "Search and AI visibility for manufacturers: specification pages, RFQ paths, crawlable catalogues and supplier discovery in assistants, with honest limits.",
  "h1": "SEO, AEO and GEO for manufacturers and industrial suppliers",
  "lead": "Industrial buyers search by specification, material, standard and application, then shortlist suppliers who show clear data and a way to request a quote. Zecadd builds the product, capability and enquiry pages that serve that behaviour. Zecadd has no captured manufacturing results yet.",
  "decisions": [
    {
      "option": "This page helps when",
      "when": [
        "You make or supply products to other businesses",
        "Buyers send drawings or specifications",
        "Your catalogue sits in PDFs or images"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want product pages built from your data",
        "You need an enquiry path that qualifies requests",
        "You want to see how assistants describe your products"
      ]
    }
  ],
  "blocks": [
    {
      "id": "buyer-search",
      "q": "How do industrial buyers search for suppliers?",
      "answer": "Industrial buyers search by specification, material, standard, application and sometimes by part number, then compare a few suppliers on capability, location and proof. Pages that state exact specifications and capacity are easier to match with those searches than general descriptions of quality.",
      "body": [
        "A buyer may begin with a technical phrase, such as a material grade or tolerance, and look for a page that confirms the supplier can meet it. Pages that list sizes, finishes, standards, minimum order quantities and lead times answer the first screening questions. Buyers also use supplier directories and ask assistants for lists of makers, so the business's own details should match across those sources. Product names, codes and units should be consistent, since small differences make products hard to match. Claims such as certifications must be true and verifiable, and the certificate details should be available on request."
      ]
    },
    {
      "id": "catalogue",
      "q": "How should a catalogue and specification data be published?",
      "answer": "Publish specifications as readable HTML tables on each product or product-family page, not only in image files or downloadable catalogues. Crawlers and assistants can read text in HTML directly, while scanned PDFs and images hide the exact data that buyers want.",
      "body": [
        "Keep PDF datasheets as downloads, but make the key figures visible on the page: dimensions, materials, ratings, standards and typical applications. Use one page per product family, with a table for variants, and avoid creating many near-identical pages for each size. Add a clear link to request a quote that opens a short form or a WhatsApp message with the product pre-filled where possible. Product structured data may help for items with prices and availability, but many industrial products are quoted individually, so only mark up what is visible and accurate. Keep specification pages current, and log changes when data is corrected."
      ],
      "table": {
        "caption": "What to publish for each product family",
        "head": [
          "Item",
          "Why buyers need it",
          "Format"
        ],
        "rows": [
          [
            "Specifications",
            "Screening against requirements",
            "HTML table"
          ],
          [
            "Standards and certifications",
            "Compliance checks, if true",
            "Text with certificate reference"
          ],
          [
            "Capacity and lead time",
            "Planning",
            "Short statement"
          ],
          [
            "Applications",
            "Fit with the buyer's use",
            "Short list"
          ],
          [
            "How to request a quote",
            "Next step",
            "Button and form"
          ]
        ]
      }
    },
    {
      "id": "rfq",
      "q": "How should the enquiry path be designed?",
      "answer": "Design it to collect what the sales team needs to quote: product or drawing, quantity, delivery location, timeline and company details. A short form or message template with those fields raises the share of enquiries that can be answered, and filters out requests the business cannot meet.",
      "body": [
        "Too many fields lower completions, while too few create back-and-forth. A reasonable path asks for the product or part, the quantity, the country and the required date, and offers a way to attach a drawing. Say plainly what the business does not make, the minimum order size and the regions it ships to, so unsuitable enquiries drop away. Track enquiries by landing page and label each as qualified or not, using the sales team's judgement. Over time this shows which product pages attract serious buyers, and which attract students or resellers, and the pages can be revised accordingly."
      ]
    },
    {
      "id": "ai-discovery",
      "q": "How do assistants affect supplier discovery?",
      "answer": "Buyers increasingly ask assistants for suppliers of a material or component, and assistants answer from directories, comparison lists and company sites. A manufacturer can check what is said about it, correct sources that are wrong and make its own pages readable by the crawlers that feed those answers.",
      "body": [
        "Run a fixed set of prompts, such as suppliers of a named product in a region, in several assistants on different days, and record which companies and sources appear. Directories and trade listings often dominate, so keeping those listings accurate matters. Check the robots file for rules that block AI crawlers by accident, and make sure product pages return their text in plain HTML. Results vary between runs, and nothing is guaranteed. Report observations with dates, and note which findings are unknown, since many assistant answers cannot be reproduced exactly."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/technical-seo-agency/",
      "label": "Technical SEO agency",
      "note": "Crawl, rendering and schema."
    },
    {
      "href": "/comparisons/programmatic-vs-manual-pages/",
      "label": "Programmatic vs manual pages",
      "note": "Product-page scale."
    },
    {
      "href": "/problems/how-to-improve-lead-quality-from-seo/",
      "label": "Improve lead quality",
      "note": "Qualification and reporting."
    },
    {
      "href": "/services/ai-search-visibility-agency/",
      "label": "AI search visibility agency",
      "note": "Audit across assistants."
    }
  ],
  "pillar": "/services/technical-seo-agency/"
};
