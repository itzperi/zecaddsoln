import type { ComparisonGuide } from "../types";

export const recruitmentSeo: ComparisonGuide = {
  "slug": "recruitment-seo",
  "path": "/industries/recruitment-seo/",
  "crumb": "SEO for recruitment",
  "kind": "guide",
  "title": "SEO, AEO and GEO for Recruitment and Staffing Firms | Zecadd",
  "description": "Search and AI visibility for recruitment agencies: client and candidate pages, job posting markup, expired job handling and fair-hiring caution.",
  "h1": "SEO, AEO and GEO for recruitment and staffing agencies",
  "lead": "Recruitment firms serve two audiences, hiring companies and candidates, and each searches differently. Zecadd builds separate client-facing and candidate-facing pages, handles job listings correctly, and treats hiring and data-protection rules as the client's responsibility to confirm. Zecadd has no captured recruitment results yet.",
  "decisions": [
    {
      "option": "This page helps when",
      "when": [
        "You place staff for client companies",
        "Job pages stay live after roles close",
        "Client and candidate content is mixed on the same pages"
      ]
    },
    {
      "option": "Book a call when",
      "when": [
        "You want client and candidate journeys separated",
        "You need job listings marked up correctly",
        "You want to see how assistants describe your agency"
      ]
    }
  ],
  "blocks": [
    {
      "id": "two-audiences",
      "q": "Why do recruitment sites need separate client and candidate pages?",
      "answer": "Hiring companies search for a provider, a sector specialism and process details, while candidates search for roles, salary information and how an agency treats them. Mixing both on the same pages serves neither, so each audience needs its own pages, language and next step.",
      "body": [
        "Client pages describe the sectors covered, how roles are sourced and screened, how fees and guarantees work in general terms and how a brief is taken. Candidate pages explain how to register, what the agency does and does not do, and how personal data is handled. Sector pages should show real specialism, such as the roles actually placed, not a template with a swapped industry name. Proof comes only from placements and testimonials the agency may disclose, with permission and dates, and the pages say so where none exists yet."
      ]
    },
    {
      "id": "job-markup",
      "q": "How should job listings be marked up and removed?",
      "answer": "Job pages can use JobPosting structured data, which makes them eligible for Google's job experience. Google requires that all marked-up information is visible on the page, allows baseSalary only from the employer, and says closed jobs must be expired or removed promptly or risk a manual action.",
      "body": [
        "Expiry is the common failure. When a role closes, the page should return a 404 or 410 status, or the validThrough date should be in the past, or the markup should be removed. Agencies posting on behalf of employers should name the hiring organisation accurately and never invent a salary. A script can compare live listings with the applicant tracking system, so closed roles do not linger. Job pages that duplicate the same text across many near-identical cities add little, and Google's spam policies apply here as elsewhere."
      ],
      "sources": [
        {
          "label": "Google Search Central: Job posting structured data",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/job-posting"
        },
        {
          "label": "Google Search Central: Spam policies for Google web search",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        }
      ]
    },
    {
      "id": "fairness",
      "q": "What rules affect recruitment marketing?",
      "answer": "Many countries have equal-opportunity and data-protection laws that affect how roles are advertised and how candidate data is handled. Agencies should confirm current rules with their own adviser, avoid discriminatory wording in listings and state plainly what personal data is collected and why.",
      "body": [
        "Zecadd works from the agency's written confirmation of what may be stated and does not provide legal advice. Pages that collect candidate details should describe the purpose, retention and contact for requests, and the site's privacy page should match. Claims such as the fastest placement or a stated success rate need a definition, a period and a source, or should be left out. Where an agency places candidates across borders, each market page should reflect the rules of that market and avoid implying a local office that does not exist. Reviews happen quarterly."
      ]
    },
    {
      "id": "ai-discovery",
      "q": "How do assistants describe recruitment agencies?",
      "answer": "Assistants asked for recruiters in a sector or city often draw on directories, review sites and agency pages. A clear, consistent entity, accurate directory profiles and pages that state the sectors actually served help an agency be described correctly, though no mention can be guaranteed.",
      "body": [
        "Run a fixed set of buyer prompts, such as agencies for a named role type in a city, on several days, and record which agencies and sources appear. Compare how each assistant describes the client with the agency's own wording, and correct sources that are wrong. Reviews should come from real clients and candidates through permitted channels, and agencies should not offer benefits in exchange for them. Results vary between runs and are reported as observations with dates, labelling anything unknown. Each change is logged with its date so effects can be compared fairly."
      ]
    }
  ],
  "related": [
    {
      "href": "/services/seo-agency/",
      "label": "SEO agency",
      "note": "Commercial-page system."
    },
    {
      "href": "/services/schema-entity-seo/",
      "label": "Schema and entity SEO",
      "note": "Markup that matches the page."
    },
    {
      "href": "/industries/professional-services-seo/",
      "label": "Professional services",
      "note": "Related sector guide."
    },
    {
      "href": "/problems/how-to-improve-lead-quality-from-seo/",
      "label": "Improve lead quality",
      "note": "Qualification and reporting."
    }
  ],
  "pillar": "/services/seo-agency/"
};
