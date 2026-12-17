import type { RegionHub } from "../types";

export const malaysia: RegionHub = {
  slug: "malaysia",
  path: "/regions/malaysia/",
  name: "Malaysia",
  countries: ["Malaysia"],
  title: "Malaysia Software & AI Agency for NPRA and PDPA | Zecadd",
  description:
    "Custom software, private AI under Malaysia's amended PDPA, NPRA-aligned SOP software and SEO/GEO for KL and Penang firms. Book a call in your MYT working day.",
  h1: "Software, AI and search engineering for Malaysian companies under NPRA and PDPA rules",
  lead:
    "Zecadd engineers custom software, private AI systems, AI voice agents, NPRA-aligned SOP software and SEO, AEO and GEO programmes for Malaysian companies in Kuala Lumpur, Penang and beyond. Builds follow the Personal Data Protection Act 2010 as amended in 2024, and calls run in the shared MYT and IST working window.",
  blocks: [
    {
      id: "malaysia-custom-software",
      q: "How does Zecadd build custom software for Malaysian enterprises in Kuala Lumpur and Penang?",
      answer:
        "Zecadd builds custom software for Malaysian enterprises by modernising the spreadsheet, legacy ERP and paper workflows that still run many Kuala Lumpur head offices and Penang manufacturing plants. Each system reflects Malaysian operating realities, including English and Bahasa Malaysia interfaces where staff need them, ringgit pricing logic and SST-aware invoicing integrations.",
      body: [
        "Penang's electronics and medical-device exporters often need shop-floor tools that record lot genealogy and operator sign-offs, then feed customer portals used by buyers in Singapore, Europe or the United States. Kuala Lumpur service firms more often ask Zecadd for client portals, approval workflows and integrations with accounting packages already licensed locally. Since Malaysia's 2024 PDPA amendments placed direct security duties on data processors, Zecadd documents how each system protects the personal data it hosts for a client, covering access roles, encryption and tested backups. Source code, the cloud tenancy and the domain registration stay in the Malaysian company's name throughout the project.",
      ],
    },
    {
      id: "malaysia-pdpa-ai-voice",
      q: "What do Malaysia's PDPA amendments mean for private AI assistants and AI voice agents?",
      answer:
        "Malaysia's Personal Data Protection (Amendment) Act 2024 changes how private AI assistants and AI voice agents must be engineered. Since the June 2025 phase, data controllers must appoint a data protection officer, notify the Commissioner of significant breaches and honour data portability requests, so Zecadd builds those duties into the system design.",
      body: [
        "Call recordings and transcripts captured by a Malaysian voice agent are personal data, so Zecadd stores them in a hosting region the client approves, applies retention limits and keeps an export path ready for portability requests. Retrieval indexes behind private RAG assistants exclude documents a data protection officer has classified as restricted, and every query is logged for breach investigation. Cross-border transfer rules were also revised in 2025, replacing the earlier whitelist approach, so Zecadd records where models, indexes and logs physically run before deployment. Malaysia's 2024 National Guidelines on AI Governance and Ethics are voluntary, yet Zecadd follows their transparency principle by scripting a clear automated-agent disclosure.",
      ],
    },
    {
      id: "malaysia-npra-sop",
      q: "How does Zecadd's SOP platform fit NPRA and PIC/S GMP inspections in Malaysia?",
      answer:
        "Malaysia's National Pharmaceutical Regulatory Agency, part of the Ministry of Health, inspects manufacturers against the PIC/S Guide to GMP and its annexes, including Annex 11 on computerised systems. Malaysia has been a PIC/S participating authority since 1 January 2002, so NPRA inspectors expect electronic SOP systems that are validated and lifecycle-managed.",
      body: [
        "Zecadd's Pharma & CRO SOP Lifecycle Platform supplies the controls an NPRA inspector examines in a computerised document system: sequential electronic signatures, a tamper-evident audit trail, role-based access and training records tied to the approved SOP version. Malaysian generic manufacturers exporting to other PIC/S markets benefit, because one PIC/S-aligned system serves NPRA inspections and partner-authority audits that rely on the same guide. Validation remains the manufacturer's responsibility under its own quality system, and Zecadd supplies configuration documentation to support the protocols. Plants in Penang, Selangor or Negeri Sembilan with strict network segregation can run the platform and its AI SOP assistant on site with no internet connection.",
      ],
      sources: [{ label: "NPRA: PIC/S membership", url: "https://www.npra.gov.my/index.php/en/about/recognition-international-membership/pic-s" }],
    },
    {
      id: "malaysia-seo-aeo-geo",
      q: "How does Zecadd run SEO, AEO and GEO for companies selling into Malaysia?",
      answer:
        "Zecadd runs SEO, AEO and GEO for Malaysian companies by optimising for how buyers in Malaysia actually search: Google in English and Bahasa Malaysia, Google Maps for local services, and AI assistants such as ChatGPT, Gemini and Perplexity for vendor shortlists. Programmes target Malaysian queries, entities and directories rather than generic global keywords.",
      body: [
        "Bilingual sites receive separate, linked language versions with ms-MY and en-MY hreflang annotations instead of machine-translated duplicates. Local service businesses in Kuala Lumpur, Petaling Jaya and Penang get Google Business Profile work, consistent addresses across Malaysian directories, and LocalBusiness schema that matches the profile exactly. B2B exporters get entity work, so AI assistants connect the brand with its industry, its Malaysian location and certifications the company can evidence. Zecadd reports Malaysian results from Search Console, analytics and repeated AI prompt sampling in Malaysian English, never from estimated search volumes.",
      ],
    },
    {
      id: "malaysia-myt-delivery",
      q: "How does Zecadd schedule delivery across Malaysia Time and India Standard Time?",
      answer:
        "Malaysia Time (MYT, UTC+8) runs two and a half hours ahead of India Standard Time (UTC+5:30), where Zecadd's engineering day is based. A Zecadd day of 09:00 to 18:00 IST equals 11:30 to 20:30 MYT, giving Malaysian teams about six and a half shared office hours each weekday.",
      body: [
        "Stand-ups and reviews fall in the 11:30 to 18:00 MYT window, which is late morning and afternoon in Kuala Lumpur and Penang and the full working morning in India. Malaysian teams therefore get same-day answers to most questions, and engineering work finished in the Indian afternoon is ready for review the next Malaysian morning. Milestone demos, user acceptance sessions with plant QA and go-live weekends are agreed in advance, and Zecadd avoids scheduling releases during Hari Raya, Chinese New Year and Deepavali shutdowns unless the client asks for them. Discovery calls are booked through Zecadd's calendar link, which shows available slots in the visitor's own time zone.",
      ],
    },
  ],
  matrix: {
    caption: "Malaysia: regulators, data rules, working hours and how Zecadd delivers",
    head: ["Dimension", "Malaysia requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "National Pharmaceutical Regulatory Agency (NPRA), Ministry of Health; PIC/S participating authority since 1 January 2002", "SOP platform controls mapped to the PIC/S Guide used in NPRA inspections"],
      ["GMP / e-records rule", "PIC/S Guide to GMP and its annexes, including Annex 11 on computerised systems", "Sequential e-signatures, hash-chained audit trail, role-based access; manufacturer validates"],
      ["Privacy law", "Personal Data Protection Act 2010, amended by the Personal Data Protection (Amendment) Act 2024", "DPO-ready logs, breach evidence trail and data portability exports"],
      ["Data-residency position", "No general localisation rule; cross-border transfer conditions revised in 2025", "Hosting region chosen and recorded per deployment; on-premise option"],
      ["AI-specific rule", "National Guidelines on AI Governance and Ethics (2024), voluntary", "Automated-agent disclosure, human handoff and logged prompts"],
      ["Working-hours overlap", "MYT (UTC+8), 2.5 hours ahead of IST", "About 6.5 shared hours: 11:30 to 18:00 MYT"],
      ["Deployment architecture", "Plant and hospital networks often segregated from the internet", "Air-gapped on-premise, or a Malaysian cloud region in the client's account"],
    ],
  },
  faqs: [
    {
      id: "malaysia-faq-pics",
      q: "Is Malaysia a PIC/S member, and why does that matter for SOP software?",
      a: "Malaysia joined the Pharmaceutical Inspection Co-operation Scheme on 1 January 2002, and NPRA uses the PIC/S Guide to GMP and its annexes when it inspects manufacturers. For SOP software, membership means Malaysian plants are judged against the same computerised-system expectations as plants in other PIC/S countries, including validation before use and maintenance of a validated state. Zecadd's SOP platform is designed around those expectations, so a Malaysian manufacturer that exports, or plans to, can run one document system for domestic inspections and partner-authority audits. The manufacturer still owns validation and change control. Zecadd provides the configuration records, role mapping and audit-trail descriptions a validation team needs to write its protocols.",
    },
    {
      id: "malaysia-faq-dpo",
      q: "Do Malaysian companies need a data protection officer before launching an AI voice agent?",
      a: "Malaysian data controllers and processors have had to appoint a data protection officer since the June 2025 phase of the PDPA amendments, whether or not they run AI. A voice agent that records callers adds personal data to the systems that officer oversees, so Zecadd involves the DPO before launch. The review usually covers the disclosure script, recording retention, transcript redaction, the hosting region and how a caller's access or portability request will be fulfilled. Zecadd provides a data-flow description of every component, from the telephony provider to the CRM, so the officer can assess breach risk. Involving the DPO early avoids reworking call flows after go-live, which costs far more than designing them correctly once.",
    },
    {
      id: "malaysia-faq-hosting",
      q: "Can Zecadd host a private RAG system inside Malaysia?",
      a: "Zecadd can host a private RAG system inside Malaysia on the client's own servers or in a Malaysian cloud region offered by the client's chosen provider. Malaysian law sets no general data-localisation rule, but many banks, government-linked companies and healthcare groups keep internal policies that hold confidential documents in the country. Zecadd records the hosting location of the model, the document index and the conversation logs in the deployment plan, so compliance teams can confirm each one. Where policy forbids any external network connection, the assistant runs fully air-gapped, with model updates arriving through approved offline transfer. Capacity planning accounts for the hardware the client provides, since local hosting moves sizing decisions to the client.",
    },
    {
      id: "malaysia-faq-bilingual",
      q: "How does Zecadd handle bilingual SEO in English and Bahasa Malaysia?",
      a: "Zecadd handles bilingual SEO in Malaysia by publishing separate English and Bahasa Malaysia pages for each audience, linked with hreflang annotations so Google shows each searcher the right language. Bahasa Malaysia copy is reviewed by a fluent speaker the client approves, because machine translation often misses the terms Malaysian buyers type. Keyword research runs separately for each language, using Search Console data where it exists. AI assistants answer Malaysian questions in either language, so entity facts such as the company name, address, services and contact details must match exactly across both versions. Zecadd's reports split performance by language, letting a company see which audience each investment reaches.",
    },
  ],
  sources: [
    { label: "NPRA: Recognition and international membership (PIC/S)", url: "https://www.npra.gov.my/index.php/en/about/recognition-international-membership/pic-s" },
    { label: "PIC/S: Participating authorities", url: "https://picscheme.org/en/members" },
    { label: "Personal Data Protection Department Malaysia (JPDP)", url: "https://www.pdp.gov.my/ppdpv1/en/" },
  ],
};
