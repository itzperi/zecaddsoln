import type { Block } from "./types";

export const HOME = {
  title: "Custom Software, Private AI & AI Search Engineering | Zecadd",
  description:
    "Custom software, private RAG, AI voice agents, Part 11 SOP software and SEO, AEO and GEO from one engineering team. See verified results and book a call.",
  h1: "Custom software, private AI and AI-search visibility, engineered by one team",
  tldr:
    "Zecadd engineers five things for B2B and regulated teams: custom software and SaaS products, private RAG and on-premise AI systems, AI voice agents that update business systems during a call, an on-premise SOP platform built for 21 CFR Part 11 and EU Annex 11, and SEO, AEO and GEO programmes that earn Google rankings and AI citations.",
  blocks: [
    {
      id: "what-zecadd-engineers",
      q: "What does Zecadd engineer for B2B and regulated teams?",
      answer:
        "Zecadd is a software engineering firm for B2B and regulated teams. One team designs the application, the systems behind it and the pages buyers use to evaluate it. Projects start with constraints such as confidential data, controlled records, legacy integrations and who needs to find the finished product.",
      body: [
        "Custom software covers internal tools, portals, SaaS products and offline desktop applications. Private AI covers retrieval-augmented assistants that answer from a company's own documents, deployed in a private cloud or on-premise. Voice agents answer business calls and write outcomes into CRMs and calendars. The Pharma & CRO SOP Lifecycle Platform is Zecadd's own product for regulated document control. Search work spans technical SEO, answer engine optimisation and generative engine optimisation. For example, a private AI assistant built with retrieval can read approved records through the same access controls used by the application.",
      ],
    },
    {
      id: "regulations-and-markets",
      q: "Which markets and regulations does Zecadd design software for?",
      answer:
        "Zecadd designs software for teams in nine markets: the United States, the United Kingdom, Europe, the UAE, India, Singapore, Malaysia, Australia and Sri Lanka. Each market brings different regulators and privacy laws, so architecture decisions such as hosting location, audit trails and consent handling start from the rules that apply locally.",
      body: [
        "For US pharmaceutical buyers, FDA 21 CFR Part 11 governs electronic records and signatures within its scope. EU GMP Annex 11 covers computerised systems used in GMP activities. Buyers in Singapore, Malaysia and Australia follow PIC/S-aligned GMP through HSA, NPRA and TGA, alongside national privacy statutes. UAE buyers weigh federal data-protection law against free-zone regimes in DIFC and ADGM. Indian manufacturers work under CDSCO's Revised Schedule M and the DPDP Act. Zecadd works remotely with all nine markets, and each regional page explains which rules shape a build there and how delivery across time zones is organised.",
      ],
      sources: [
        { label: "21 CFR Part 11, eCFR", url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" },
        { label: "EudraLex Vol. 4, Annex 11 (2011)", url: "https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf" },
        { label: "Regulation (EU) 2024/1689 (AI Act), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" },
        { label: "Central Drugs Standard Control Organisation (CDSCO)", url: "https://cdsco.gov.in/opencms/opencms/en/Home/" },
      ],
    },
    {
      id: "choose-a-service",
      q: "Which Zecadd service fits the problem you need to solve?",
      answer:
        "Custom software is a fit when the workflow itself needs a new application. Private AI is a fit when staff need answers from internal information under existing access rules. Search engineering is a fit when buyers cannot find or evaluate a service through Google and AI answers.",
      body: [
        "For example, a distributor replacing manual order entry may need an internal portal with permissions and an API. A team answering repeated questions about internal policy may need retrieval with citations so staff can check the underlying documents. An operations team handling calls can scope a voice agent around the calendar and CRM actions it actually needs. A pharmaceutical quality unit can evaluate the SOP platform against its approval sequence, audit trail and training responsibilities. A buyer researching search work can bring actual service queries and review the site's crawlable pages, evidence and links during discovery.",
      ],
    },
    {
      id: "how-engagements-start",
      q: "How does an engagement with Zecadd start?",
      answer:
        "A Zecadd discovery call is a technical review of the workflow, existing systems and constraints that shape a proposed build. An engineer checks fit before writing a proposal. Buyer teams can bring a deployment boundary, a process that needs an audit trail or a search visibility problem.",
      body: [
        "Calls work best when the buyer brings the workflow to change, the systems already in place, and any rule that limits where data can live. After the call, Zecadd sends a written scope describing the architecture, the milestones and what would be built first, so pricing discussions rest on a shared description of the work. Buyers who prefer email can write to teamzecadd@gmail.com with the same details. Proposals reference the specific systems and constraints discussed on the call. For example, a team evaluating search work can bring a query from Google and compare it with the captured result in a case study.",
      ],
    },
  ] as Block[],
};

export const ABOUT = {
  title: "About Zecadd: Software, AI & Search Engineering Team",
  description:
    "Who Zecadd is: the entity behind zecadd.com, its engineering principles, technology stack and GxP experience. Contact teamzecadd@gmail.com or book a call.",
  h1: "About Zecadd",
  blocks: [
    {
      id: "who-is-zecadd",
      q: "Who is Zecadd?",
      answer:
        "Zecadd is a software engineering firm building custom software, private AI systems, AI voice agents, 21 CFR Part 11 SOP software, and SEO, AEO and GEO programs. Zecadd's flagship site is zecadd.com, and solutions.zecadd.com is Zecadd's technical knowledge hub for buyers comparing services, regulations and markets.",
      body: [
        "Both sites describe one organisation, and the structured data on each page points to the same entity identifier at zecadd.com. The flagship site carries Zecadd's visual and interactive 3D work, while this hub carries the detailed, text-first answers that engineering, quality and procurement teams need before a call. Zecadd's own product, the Pharma & CRO SOP Lifecycle Platform, sits alongside client engagements in software, AI and search. Zecadd is based in Chennai, Tamil Nadu, and works with clients remotely. Enquiries through the discovery-call booking link, teamzecadd@gmail.com or +91 94444 20367 reach the engineers who would do the work.",
      ],
    },
    {
      id: "engineering-principles",
      q: "Which engineering principles guide Zecadd's work?",
      answer:
        "Five principles guide Zecadd's engineering: scope in writing before code, client ownership from the first commit, controls enforced on the server rather than the interface, evidence before claims, and the smallest stack that solves the problem. Each principle exists because its absence is a common reason software projects fail or stall.",
      body: [
        "Written scope turns early disagreement into an edited document instead of rewritten code. Client ownership of repositories and cloud accounts removes vendor lock-in as a risk. Server-side enforcement means permissions, sequencing and validation hold even if someone bypasses the interface. Evidence before claims means Zecadd publishes results only as a search or AI surface displayed them, labels data as measured, observed or unknown, and invents no statistics, clients or testimonials. A small, mainstream stack keeps systems maintainable by the client's future hires. Together, these principles shape how Zecadd estimates, builds, hands over and reports on every engagement.",
      ],
    },
    {
      id: "gxp-experience",
      q: "What experience does Zecadd bring to GxP and regulated software?",
      answer:
        "Zecadd brings direct product experience in GxP software through its own Pharma & CRO SOP Lifecycle Platform, built for the electronic record and signature controls of 21 CFR Part 11 and EU GMP Annex 11. That work covers sequential signatures, hash-chained audit trails, version-bound training and air-gapped AI.",
      body: [
        "Building a regulated product teaches distinctions that general software teams often miss. A validated state belongs to the customer, not the vendor. Audit trails must never obscure earlier entries. Signature meaning matters as much as signer identity. Generative AI belongs in a reference role, away from GMP decisions, a direction the European Commission's July 2025 draft Annex 22 also takes. Zecadd applies the same discipline to non-pharma clients that handle sensitive records, such as finance and healthcare teams: explicit role matrices, tamper-evident logs and deployment models chosen around where data is allowed to live.",
      ],
    },
    {
      id: "solutions-methodology",
      q: "How does Zecadd use its search engineering framework on its own site?",
      answer:
        "Zecadd Solutions is a live implementation of Zecadd’s SEO, AEO and GEO engineering framework for global discovery. The site gives buyers direct answers about services and regulations in crawlable HTML. A shared Organization identifier connects the hub to the flagship Zecadd Studio.",
      body: [
        "Zecadd publishes dedicated service guides, regional buying context and case studies on solutions.zecadd.com. Each sitemap entry identifies a canonical page. A crawler can read the headings, prose, links and structured data from the initial HTML without running a client application. The regional guides explain different regulatory and deployment considerations rather than repeating the same page with a different place name. Case studies distinguish what a captured result showed from what the capture cannot establish. Buyers can inspect these choices on the live site before discussing how the same engineering framework applies to their own site.",
      ],
      links: [{ href: "/services/seo-aeo-geo-agency/", label: "Read the search engineering service guide" }],
    },
  ] as Block[],
  stack: [
    ["Web applications", "Next.js, TypeScript, server rendering"],
    ["Services and APIs", "Python, FastAPI, OpenAPI"],
    ["Data", "PostgreSQL with role-based and row-level access"],
    ["Desktop software", "Electron, including screen-capture protection"],
    ["Private AI", "Open-weight models served with Ollama; retrieval-augmented generation (RAG)"],
    ["Regulated workflows", "21 CFR Part 11 and EU GMP Annex 11 electronic records and signatures"],
  ],
};

export const CASES = {
  title: "Zecadd Case Studies: Verified SEO, GEO & Software Work",
  description:
    "Verified Zecadd client work: local pack and AI Overview visibility, a custom 3D web platform and an air-gapped SOP platform, as shown. Book a call.",
  h1: "Case studies: verified client work, described as shown",
  intro:
    "Zecadd publishes only work that can be shown. Search and AI results below are described exactly as the captured screenshot displays them, figures visible in a screenshot belong to the client's own profile, and no traffic, revenue or ranking numbers are claimed unless they have been measured and approved for publication.",
};
