import type { ServicePillar } from "../types";

export const customSoftware: ServicePillar = {
  slug: "custom-software-engineering",
  path: "/services/custom-software-engineering/",
  crumb: "Custom Software Engineering",
  title: "Custom Software Development Agency for B2B Teams | Zecadd",
  description:
    "Bespoke enterprise software, SaaS products and internal tools built around your workflow, with a written scope before any code. Book a technical discovery call.",
  h1: "Custom software development for B2B and enterprise teams",
  lead:
    "Zecadd is a custom software development agency that engineers bespoke web applications, desktop software, SaaS products and enterprise backends from an empty repository. Each build starts with a technical discovery call and a written scope, ships in reviewable milestones, and is handed over with documentation the client's own team can run.",
  serviceType: "Custom software development",
  keywords: ["Custom software development", "Bespoke enterprise software", "SaaS product engineering", "Enterprise backend engineering", "Internal tools"],
  blocks: [
    {
      id: "what-we-build",
      q: "What does a custom software development agency build for B2B companies?",
      answer:
        "A custom software development agency designs and builds software around one company's own workflow, data and rules instead of configuring a generic product. Zecadd builds four kinds of system for B2B and enterprise teams: internal tools, customer and partner portals, multi-tenant SaaS products, and offline-capable desktop applications.",
      body: [
        "Behind each interface sits an enterprise backend with typed APIs, role-based access control, a PostgreSQL database and integrations with the accounting, CRM or ERP systems already in use. Zecadd starts from an empty repository, so the data model reflects how the business actually operates rather than how a vendor assumed it would. A logistics team, for example, can replace a shared approval spreadsheet with a portal where each request carries its own status, owner and history. Zecadd's Panasuna Chit Funds project, a custom 3D website with a chit calculator calibrated against the company's Excel workings, is described on the case studies page.",
      ],
    },
    {
      id: "bespoke-vs-off-the-shelf",
      q: "When is bespoke enterprise software a better choice than an off-the-shelf product?",
      answer:
        "Bespoke enterprise software is the better choice when the workflow itself is a competitive advantage, when compliance rules exceed what a packaged product supports, or when per-seat licences and workarounds grow faster than the team. Off-the-shelf software wins when the process is standard, such as payroll, email or general ledger.",
      body: [
        "Zecadd recommends a hybrid in most engagements: buy the commodity systems, then build the layer that connects them and runs the process the company does differently. The decision table below lists the trade-offs Zecadd reviews with buyers during discovery. A common pattern is a manufacturer that keeps its accounting package but replaces three disconnected planning spreadsheets with one production-planning tool that reads from and writes back to that package. Zecadd says openly when a mature packaged product is the better answer, because a custom build that duplicates one rarely pays back its cost.",
      ],
      table: {
        caption: "Off-the-shelf product versus bespoke software: the factors reviewed in discovery",
        head: ["Factor", "Off-the-shelf product", "Bespoke software"],
        rows: [
          ["Fit to workflow", "The process adapts to the product", "The product follows the process"],
          ["Upfront cost", "Lower; licence-based", "Higher; a scoped build"],
          ["Ongoing cost", "Per-seat licences rise with headcount", "Hosting and maintenance; no per-seat fee"],
          ["Compliance controls", "Limited to vendor features", "Designed for the rules that apply, such as audit trails"],
          ["Data ownership", "Vendor-hosted; export limits vary", "Client-owned database and source code"],
          ["Time to first use", "Days to weeks", "Set by the written scope and milestones"],
        ],
      },
    },
    {
      id: "saas-product-engineering",
      q: "How does Zecadd engineer a SaaS product from first idea to first paying customer?",
      answer:
        "SaaS product engineering is the work of turning a validated idea into a secure, multi-tenant web application that customers pay to use. Zecadd engineers SaaS products in three stages: a narrow first release, an operational backbone, and growth surfaces that search engines and answer engines can read.",
      body: [
        "The first release covers the one workflow customers will pay for, with authentication, tenant isolation and billing hooks designed in from day one rather than retrofitted. The operational backbone adds background jobs, transactional email, audit logging, admin tooling and monitoring, so founders can support real customers without querying database tables by hand. Growth surfaces include public pages rendered as static HTML and usage analytics that show which features earn retention. Founders keep ownership of the repository, the infrastructure accounts and the domain from the first commit, so the product can move to an in-house team whenever the company is ready.",
      ],
    },
    {
      id: "technology-stack",
      q: "Which technology stack does Zecadd use for enterprise software?",
      answer:
        "Zecadd uses a deliberately small, mainstream stack so that any competent engineering team can maintain the result after handover: Next.js and TypeScript for web interfaces, Python with FastAPI for services, PostgreSQL for data, Electron for desktop software, and Ollama-served open-weight models for private AI features.",
      body: [
        "Next.js renders pages on the server, so interfaces load quickly and stay readable by crawlers. FastAPI provides typed request validation and generated OpenAPI documentation, which makes integrations easier for partner teams to build against. PostgreSQL row-level security separates tenants or roles where the data model needs it. Electron is chosen when an application must run offline or control the screen, such as a regulated document viewer that blocks screen capture. Zecadd avoids proprietary low-code platforms for core systems, because they lock the workflow, the data and the licence cost to one vendor. The written scope records every stack choice and the reason for it.",
      ],
    },
    {
      id: "engagement-process",
      q: "How does a custom software project with Zecadd run from discovery to handover?",
      answer:
        "A custom software project with Zecadd runs in five stages, and each stage ends with a deliverable the client inspects before the next one begins. The structure exists to surface disagreement early, when changing direction costs a conversation instead of a rewrite.",
      body: [
        "Discovery is a technical call with an engineer covering the workflow, the existing systems and any compliance or data-residency constraint. Scoping produces a written document with the data model, services, access roles, integrations and milestone plan. Building happens in milestones, and each milestone delivers working software the client tests against the scope. Hardening adds an access-control review, audit logging, error handling and automated tests before go-live. Handover deploys the system to the client's cloud account or servers and transfers the repository, credentials and runbooks. Zecadd publishes no fixed timelines or prices on this page, because both depend on the scope agreed in stage two.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "Discovery call", text: "Workflow, existing stack, compliance and data-residency constraints." },
          { term: "Written scope", text: "Data model, services, roles, integrations, milestones." },
          { term: "Milestone builds", text: "Working software reviewed against the scope at each step." },
          { term: "Hardening", text: "Access review, audit logging, error handling, automated tests." },
          { term: "Deployment and handover", text: "Client infrastructure, repository, credentials and runbooks." },
        ],
      },
    },
    {
      id: "security-and-audit",
      q: "How does Zecadd build security, access control and audit logging into custom software?",
      answer:
        "Zecadd builds security into custom software at the data-model level rather than as a late add-on. Every system starts with an explicit role matrix listing who can create, read, approve, export and delete each record type, and the API enforces that matrix on every request.",
      body: [
        "Hiding a button in the interface is never treated as access control. Sensitive actions such as approvals, exports and permission changes write an audit entry holding the user, timestamp, action and before-and-after values. For regulated clients, Zecadd extends the log into a hash-chained audit trail in which each entry stores the hash of the previous entry, so an edited or deleted entry becomes detectable. Secrets stay out of the repository, passwords are stored with a modern hashing algorithm, and backups are proven by restoring them. Zecadd designs against public references such as the OWASP Application Security Verification Standard; any formal certification remains a separate audit the client commissions.",
      ],
      sources: [{ label: "OWASP Application Security Verification Standard", url: "https://owasp.org/www-project-application-security-verification-standard/" }],
    },
    {
      id: "code-ownership",
      q: "Who owns the source code and infrastructure after a custom software build?",
      answer:
        "The client owns the source code, the database and the infrastructure accounts of every custom system Zecadd builds. Zecadd works inside repositories and cloud accounts created in the client's name from the first day, so the business never depends on access it does not control.",
      body: [
        "Handover includes architecture notes, environment setup instructions, a runbook for deployments and common incidents, and the automated test suite. An internal team can take over maintenance immediately, or Zecadd can continue under a support agreement scoped separately from the build. The licence of every open-source dependency is listed, so a legal team can review obligations before launch. A finance department that later hires its own developers inherits a documented Next.js, FastAPI and PostgreSQL codebase rather than a black box. Ownership terms are written into the scope document before work starts, which leaves nothing about intellectual property to later interpretation.",
      ],
    },
  ],
  related: [
    { href: "/services/ai-systems-private-rag/", label: "AI systems & private RAG", note: "Add a private assistant to the software you own." },
    { href: "/services/ai-voice-agents/", label: "AI voice agents", note: "Phone agents that write back to your backend." },
    { href: "/case-studies/", label: "Case studies", note: "Verified client work, described as shown." },
    { href: "/about/", label: "About Zecadd", note: "Stack, engineering principles and the flagship studio." },
  ],
};
