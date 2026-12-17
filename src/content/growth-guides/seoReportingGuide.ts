import type { ComparisonGuide } from "../types";

export const seoReportingGuide: ComparisonGuide = {
  "slug": "seo-reporting-guide",
  "path": "/learn/seo-reporting-guide/",
  "crumb": "SEO reporting guide",
  "kind": "guide",
  "title": "SEO Reporting Guide: What to Measure and Report | Zecadd",
  "description": "What a useful SEO report contains: Search Console metrics, branded vs non-branded split, leads by page, AI answer logs and honest labels for unknowns.",
  "h1": "SEO reporting: what to measure and how to report it honestly",
  "lead": "A useful SEO report shows what changed on the site, what moved in search data and what happens next, using sources that can be checked. It separates branded from non-branded search, ties leads to pages, logs AI answers by date and labels anything unknown, so the reader can judge progress without guessing.",
  "decisions": [
    {
      "option": "Read this page when",
      "when": [
        "Your reports show traffic but not enquiries",
        "You cannot tell what was actually done",
        "You want to judge an agency's reporting"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want a dashboard built from your own data",
        "You need AI answers added to reporting",
        "You want a report format agreed in writing"
      ]
    }
  ],
  "blocks": [
    {
      "id": "metrics",
      "q": "Which metrics belong in an SEO report?",
      "answer": "A report should include Search Console clicks, impressions, click-through rate and average position by query and page, indexed pages, leads or booked calls by landing page, and referring domains where tracked. Each metric needs a date range, a comparison period and a note on its source.",
      "body": [
        "Clicks and impressions are first-party data, so they carry the most weight. Average position is an average across many queries and locations, so it should be read with care and not treated as a ranking for a single term. Indexed page counts show whether new pages are being found. Leads and booked calls come from analytics or the enquiry channels, and should be tied to the first organic landing page where tracking allows. Tool-based estimates of traffic or difficulty should be labelled as estimates. A metric that cannot be measured should appear in the report as unknown, with the plan to measure it."
      ]
    },
    {
      "id": "branded",
      "q": "Why split branded from non-branded search?",
      "answer": "Branded searches contain the company's name and mostly come from people who already know it, while non-branded searches show new demand. Mixing them hides whether SEO is winning customers, since growth in brand searches can come from advertising, referrals or word of mouth.",
      "body": [
        "In Search Console, filter queries that contain the brand name and its common misspellings, and report the two groups separately. A fall in non-branded clicks alongside a rise in branded clicks can look like growth in a combined total while hiding a real loss. Report enquiries the same way when the source allows. For local businesses, calls and direction requests from the profile are a separate channel and should not be added to website clicks. Keep the grouping rules fixed from month to month, because changing them makes trends meaningless and comparisons unreliable."
      ]
    },
    {
      "id": "ai-section",
      "q": "How should AI visibility be reported?",
      "answer": "Report AI visibility from a fixed prompt set run on several days, with each run logged by prompt, assistant, date, settings, brands named and sources cited. Summarise as a citation rate over repeated runs, and state which assistants could not be tested and why.",
      "body": [
        "No assistant provides first-party reporting comparable to Search Console, so evidence comes from the log and from referral visits in analytics, which are partial. Do not combine these with Google data into one score. Keep the prompt set stable so changes are comparable, and record when a prompt is added or removed. Note any competitor that appears repeatedly, since that shows who the assistants prefer and which sources they cite. Be open about sample size: a few runs show a pattern at best. Present results as observed, not as rankings."
      ]
    },
    {
      "id": "honest",
      "q": "What makes a report honest and useful?",
      "answer": "An honest report lists what was done, shows the data behind each claim, labels measured, observed and unknown items, notes anything that could distort a number and says what will happen next. It focuses on qualified enquiries and clients, not on the largest chart.",
      "body": [
        "Include a change log with dates, so readers can link movements to actions and see what was not changed. Show setbacks as clearly as gains, and explain likely causes without overstating certainty. Avoid vanity measures that do not link to business results, and avoid promises about future rankings. Offer access to the underlying data on request, and agree the report format in writing before work begins. If a client cannot understand the report, it has failed, however accurate it is, so use plain language and keep it short enough to read in one sitting."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "How Zecadd reports."
    },
    {
      "href": "/learn/how-to-measure-ai-visibility/",
      "label": "How to measure AI visibility",
      "note": "Prompt logs."
    },
    {
      "href": "/problems/how-to-improve-lead-quality-from-seo/",
      "label": "Improve lead quality",
      "note": "Lead tracking."
    },
    {
      "href": "/problems/why-is-my-traffic-falling/",
      "label": "Why is my traffic falling?",
      "note": "Diagnose any drop."
    }
  ],
  "pillar": "/services/seo-agency/"
};
