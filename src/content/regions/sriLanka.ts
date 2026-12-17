import type { RegionHub } from "../types";

export const sriLanka: RegionHub = {
  slug: "sri-lanka",
  path: "/regions/sri-lanka/",
  name: "Sri Lanka",
  countries: ["Sri Lanka"],
  title: "Sri Lanka Software & AI Agency for Exporters | Zecadd",
  description:
    "Custom software, private AI under Sri Lanka's PDPA, WHO-GMP SOP software for NMRA-licensed plants and GEO for exporters. Book a call in the same time zone.",
  h1: "Software, AI and global search visibility for Sri Lankan exporters and manufacturers",
  lead:
    "Zecadd engineers custom software, private AI, AI voice agents, SOP software for NMRA-licensed manufacturers, and SEO, AEO and GEO that help Colombo companies win overseas buyers. Sri Lanka Standard Time and India Standard Time are both UTC+5:30, so Zecadd and Sri Lankan teams share an identical working day.",
  blocks: [
    {
      id: "sri-lanka-custom-software",
      q: "How does Zecadd build custom software for Sri Lankan export and enterprise companies?",
      answer:
        "Zecadd builds custom software for Sri Lankan export and enterprise companies around the processes that connect Colombo offices to overseas customers: order tracking, compliance documentation, supplier portals and shipment records that buyers in Europe, the United States or the Gulf can inspect. English-first interfaces suit those international audiences.",
      body: [
        "Apparel, tea, rubber and IT-services exporters often answer buyer audits from email chains and spreadsheets, so Zecadd replaces them with portals where each order, certificate and approval has an owner and a history. Integrations connect those portals to existing accounting and ERP systems instead of replacing them outright. Where Sinhala or Tamil screens help shop-floor staff, Zecadd designs multilingual views while keeping buyer-facing pages in English. Hosting is planned around the client's duties under Sri Lanka's Personal Data Protection Act and the data rules in each buyer's own country. The Sri Lankan company owns the repository, the cloud account and the documentation from the start.",
      ],
    },
    {
      id: "sri-lanka-pdpa-ai-voice",
      q: "How does Sri Lanka's Personal Data Protection Act affect private AI and AI voice agents?",
      answer:
        "Sri Lanka's Personal Data Protection Act No. 9 of 2022, amended by Act No. 22 of 2025 and overseen by the Data Protection Authority of Sri Lanka, governs the personal data that private AI assistants and AI voice agents process. Zecadd designs these systems so lawful purpose, retention and data-subject rights are traceable.",
      body: [
        "Provisions of the Act are being brought into operation in stages, so Zecadd confirms with each client which obligations already apply on the planned launch date rather than assuming a fixed timeline. Voice agents for Colombo contact centres disclose automation at the start of every call, record only what the agreed purpose requires, and route access or erasure requests into the client's ticketing system. Private RAG assistants index only documents the client approves and filter retrieval by staff role. Sri Lankan exporters serving European customers often carry GDPR duties as processors at the same time, so Zecadd documents each data flow once, in a form that supports both regimes.",
      ],
      sources: [{ label: "Data Protection Authority of Sri Lanka", url: "https://dpa.gov.lk/" }],
    },
    {
      id: "sri-lanka-nmra-sop",
      q: "How does Zecadd's SOP platform support NMRA-licensed manufacturers in Sri Lanka?",
      answer:
        "Sri Lanka's National Medicines Regulatory Authority, established under the NMRA Act No. 5 of 2015, licenses local pharmaceutical manufacturers, and the Act defines good manufacturing practice by reference to World Health Organization GMP guidelines. Zecadd's SOP platform helps NMRA-licensed plants keep controlled procedures, signatures and training records in electronic form.",
      body: [
        "WHO guidance on documentation and data integrity expects records that are attributable, legible, contemporaneous, original and accurate, which matches the platform's design: each SOP version carries its signers, timestamps and signature meanings, and every action enters a hash-chained audit trail. Sri Lankan manufacturers that supply regional tenders or pursue export registrations frequently face audits applying PIC/S or EU GMP expectations, so electronic records built to Annex 11 principles reduce later remediation. Daily training gates confirm that operators are trained on the approved procedure version before working under it. Validation and change control stay with the manufacturer's quality unit, supported by Zecadd's configuration documentation.",
      ],
      sources: [{ label: "NMRA: Legislation (NMRA Act No. 5 of 2015 and regulations)", url: "https://www.nmra.gov.lk/pages/legislation" }],
    },
    {
      id: "sri-lanka-seo-aeo-geo",
      q: "How does Zecadd use SEO, AEO and GEO to grow Sri Lankan companies internationally?",
      answer:
        "Zecadd uses SEO, AEO and GEO to make Sri Lankan companies visible where overseas buyers research suppliers: Google results in target export markets, B2B directories, and AI assistants that compile vendor shortlists. International growth from Colombo depends on being findable in Germany, the United Kingdom or Australia, not only on google.lk.",
      body: [
        "Programmes begin with the target buyer's language and market, so an apparel manufacturer courting European brands receives content and structured data addressed to sourcing managers in those countries. Entity work makes the company unambiguous to AI systems: one consistent English name, the registered Sri Lankan address, export capabilities and verifiable certifications listed identically across trade directories and the company website. Answer-first pages cover the capacity, compliance and lead-time questions buyers put to ChatGPT or Perplexity during sourcing. Zecadd measures progress through Search Console data segmented by country and repeated AI prompt sampling from each export market, rather than domestic rankings alone.",
      ],
    },
    {
      id: "sri-lanka-shared-time-zone",
      q: "What does a shared UTC+5:30 time zone mean for Zecadd's delivery in Sri Lanka?",
      answer:
        "Sri Lanka Standard Time and India Standard Time are both UTC+5:30, so Zecadd's IST-based engineering day runs at exactly the same clock time as a working day in Colombo, Kandy or Galle. Every working hour is shared, which removes the scheduling compromises that Australian, European or American projects require.",
      body: [
        "Sri Lankan teams can join daily stand-ups at 09:30, run joint debugging sessions in the afternoon and receive same-day fixes without overnight hand-offs. Workshops with operations staff, QA managers or marketing teams can run as half-day sessions instead of short calls squeezed into a narrow overlap. Public holidays differ between the two countries, including Sri Lanka's monthly Poya days, so Zecadd and the client agree a shared calendar at kickoff and plan releases around both. Proposals, contracts and documentation are written in English to suit Sri Lankan companies that report to overseas buyers or investors.",
      ],
    },
  ],
  matrix: {
    caption: "Sri Lanka: regulators, data rules, working hours and how Zecadd delivers",
    head: ["Dimension", "Sri Lanka requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "National Medicines Regulatory Authority (NMRA), NMRA Act No. 5 of 2015", "SOP platform controls supporting NMRA manufacturing-licence inspections"],
      ["GMP / e-records rule", "WHO GMP guidelines, referenced in the NMRA Act", "Attributable, time-stamped records, e-signatures and audit trail; manufacturer validates"],
      ["Privacy law", "Personal Data Protection Act No. 9 of 2022, amended by Act No. 22 of 2025", "Purpose-limited capture, retention rules and rights-request routing"],
      ["Data-residency position", "Provisions brought into operation in phases; status confirmed at each launch", "Hosting region agreed per project; on-premise option"],
      ["AI-specific rule", "Personal data in AI systems falls under the PDPA and Data Protection Authority guidance", "Automation disclosure, role-filtered retrieval and logged queries"],
      ["Working-hours overlap", "Sri Lanka Standard Time (UTC+5:30), identical to IST", "Full working-day overlap with Zecadd's engineering day"],
      ["Deployment architecture", "Export manufacturers whose systems face overseas buyer audits", "Private cloud or on-premise, documented for buyer audits"],
    ],
  },
  faqs: [
    {
      id: "sri-lanka-faq-pdpa-status",
      q: "Is Sri Lanka's Personal Data Protection Act fully in force?",
      a: "Sri Lanka's Personal Data Protection Act No. 9 of 2022 is being brought into operation in phases, and Parliament amended it through Act No. 22 of 2025, which revised the commencement arrangements. The Data Protection Authority of Sri Lanka, established in 2023, issues the notices and guidance that clarify which provisions apply and when. Because dates have shifted more than once, Zecadd checks the Authority's latest notices with each client during scoping instead of relying on an earlier timeline. Systems are designed to meet the Act's core obligations, such as lawful purpose, data minimisation, security and data-subject rights, from the first release, so a client avoids rework when a later phase takes effect.",
    },
    {
      id: "sri-lanka-faq-who-gmp",
      q: "Does the NMRA apply WHO GMP or PIC/S GMP?",
      a: "The NMRA Act No. 5 of 2015 defines good manufacturing practice guidelines as those issued by the World Health Organization, so WHO GMP is the domestic reference for Sri Lankan manufacturers, and Sri Lanka is not a PIC/S participating authority. Manufacturers that export, or supply buyers audited by PIC/S or EU inspectors, often adopt the stricter computerised-system practices of EU GMP Annex 11 as well. Zecadd's SOP platform supports both paths: the controls that WHO data-integrity guidance expects and the lifecycle features an Annex 11 auditor reviews. A Colombo manufacturer can therefore keep one electronic document system that serves an NMRA inspection today and an export audit later, with validation managed under its own quality system.",
    },
    {
      id: "sri-lanka-faq-in-house",
      q: "Can Zecadd work alongside a Sri Lankan in-house IT team?",
      a: "Zecadd works alongside Sri Lankan in-house IT teams by taking defined workstreams, such as a private AI assistant, a buyer portal or a search programme, while the internal team keeps ownership of core systems. Because Colombo and Zecadd share the UTC+5:30 time zone, joint planning, code reviews and pairing sessions fit inside normal hours for both sides. Repositories live in the Sri Lankan company's accounts, so internal developers review every change and can take over maintenance after handover. Architecture decisions and runbooks are documented in English for consistency with the company's existing records. The arrangement suits companies with capable developers who need specialist depth in regulated document control, retrieval-augmented generation or AI search visibility.",
    },
    {
      id: "sri-lanka-faq-export-geo",
      q: "Which overseas markets can a Sri Lankan exporter's GEO programme target?",
      a: "A Zecadd GEO programme can target any export market a Sri Lankan company sells into, and most focus on the United Kingdom, the European Union, the United States, Australia and the Gulf states. Each market receives its own query research, because sourcing managers in Germany and procurement teams in Dubai describe the same product differently. Where a market searches mainly in another language, Zecadd plans content with qualified translators the client approves rather than publishing machine translation. Measurement samples AI assistant answers with location context for each market, showing whether ChatGPT, Gemini or Perplexity names the exporter when a local buyer asks for suppliers. Results are reported per market, so budget can shift toward the buyers responding best.",
    },
  ],
  sources: [
    { label: "NMRA: Legislation", url: "https://www.nmra.gov.lk/pages/legislation" },
    { label: "Data Protection Authority of Sri Lanka", url: "https://dpa.gov.lk/" },
  ],
};
