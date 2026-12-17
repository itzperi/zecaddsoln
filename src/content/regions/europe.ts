import type { RegionHub } from "../types";

export const europe: RegionHub = {
  slug: "europe",
  path: "/regions/europe/",
  name: "Europe",
  countries: ["Germany", "Netherlands", "Ireland", "Switzerland", "Denmark", "Sweden", "Norway", "Finland"],
  title: "Europe Software & AI Agency for EU Annex 11 | Zecadd",
  description:
    "Custom software, private AI and SOP software for European teams, built for EU GMP Annex 11, GDPR and the EU AI Act, with CET-morning calls. Book a call.",
  h1: "Software, AI and Annex 11 engineering for Germany, the Netherlands, Ireland, Switzerland and the Nordics",
  lead:
    "Zecadd engineers custom software, private AI, AI voice agents, Annex 11 SOP software and SEO, AEO and GEO programmes for organisations in Germany, the Netherlands, Ireland, Switzerland and the Nordic countries. Designs start from EU GMP Annex 11, the GDPR, the EU AI Act and Switzerland's revised data-protection act.",
  blocks: [
    {
      id: "eu-custom-software-gdpr",
      q: "How does Zecadd build custom software for European companies under the GDPR?",
      answer:
        "Zecadd builds custom software for European companies by keeping personal data inside the European Economic Area by default, documenting each processing purpose, and building data-subject rights such as access, rectification and erasure into the product. GDPR Article 25 calls this data protection by design and by default.",
      body: [
        "German buyers often involve a works council when new software could monitor employee behaviour or performance, because the Works Constitution Act gives the council co-determination rights over such technical systems; Zecadd designs role permissions and logging with that review in mind. Dutch and Nordic procurement teams typically ask for EU-hosted infrastructure and a complete subprocessor list before contracts move forward. Zecadd names every subprocessor, agrees processing terms under Article 28, and defaults to EU cloud regions in Frankfurt, Amsterdam, Dublin or Stockholm. Swiss clients follow the revised Federal Act on Data Protection, in force since 1 September 2023, which Zecadd handles as a separate legal frame because Switzerland sits outside the EU.",
      ],
    },
    {
      id: "eu-ai-act-assistants-voice",
      q: "How does the EU AI Act shape the private AI assistants and voice agents Zecadd builds for Europe?",
      answer:
        "The EU AI Act, Regulation (EU) 2024/1689, shapes Zecadd's European AI work through risk classification and transparency duties. The Act entered into force on 1 August 2024; its prohibited-practice rules have applied since 2 February 2025, and obligations for general-purpose AI models since 2 August 2025.",
      body: [
        "Most internal knowledge assistants and customer-service voice agents fall outside the Act's high-risk categories, yet Article 50 requires that people know when they are interacting with an AI system, so Zecadd's voice agents for European callers announce that they are automated at the start of each call. Dates for high-risk obligations are under revision through the European Commission's Digital Omnibus proposal of November 2025, and Zecadd checks the adopted text before committing a client to a timeline. The GDPR applies in parallel: recordings, transcripts and retrieved documents are personal data, and solely automated decisions with legal effects engage Article 22. Zecadd prefers EU-hosted or on-premise open-weight models, keeping prompts inside the EEA.",
      ],
    },
    {
      id: "eu-annex-11-suppliers-continuity",
      q: "How does Zecadd's SOP platform address Annex 11 clauses on risk, suppliers, periodic evaluation and continuity?",
      answer:
        "Zecadd's SOP platform supports EU GMP Annex 11 beyond signatures and audit trails. Clause 1 applies quality risk management across the lifecycle, clause 3 asks regulated companies to assess system suppliers, clause 11 requires periodic evaluation, and clause 16 requires continuity arrangements for systems supporting critical processes.",
      body: [
        "For clause 3, Zecadd supplies documentation the customer's quality unit can use in a supplier assessment or audit: architecture, development practice, change management and the support model. For clause 11, configuration and audit-trail exports give each periodic review real evidence rather than a signed form. For clause 16, the on-premise deployment lets a manufacturer define backup, restore and fallback procedures under its own control. Inspections are carried out by national competent authorities, such as the HPRA in Ireland and the Health and Youth Care Inspectorate in the Netherlands, while Swissmedic supervises Swiss sites outside the EU system. The July 2025 draft revision of Annex 11 stays a draft until the Commission adopts a final text.",
      ],
    },
    {
      id: "eu-seo-aeo-geo",
      q: "How does Zecadd approach SEO, AEO and GEO for English-language B2B search in Europe?",
      answer:
        "Zecadd approaches SEO, AEO and GEO in Europe by targeting English-language B2B queries from Germany, the Netherlands, Ireland, Switzerland and the Nordics, adding native-language pages when a client publishes genuine translations, and respecting consent rules that limit analytics before a visitor accepts cookies.",
      body: [
        "The ePrivacy Directive and its national implementations require consent before non-essential cookies, so Zecadd configures analytics with consent-aware or cookieless server-side measurement and reports the remaining gap openly. Hreflang annotations go live only when real German, Dutch or Nordic-language versions exist, because machine-translated duplicates add little and risk thin content. AI visibility is checked with prompts issued from European locations, since Google AI Overviews availability and ChatGPT recommendations differ by country. Entity work links registers that European buyers already trust, including the German Handelsregister, the Dutch KVK business register and the Swiss commercial register, wherever a client holds an entry. Irish pages use British spelling to match how Dublin buyers phrase questions.",
      ],
    },
    {
      id: "eu-time-zones",
      q: "How does Zecadd's IST engineering day overlap with Central European and Irish working hours?",
      answer:
        "Zecadd's IST engineering day overlaps strongly with Europe. India Standard Time (UTC+5:30) is 4 hours 30 minutes ahead of Central European Time and 3 hours 30 minutes ahead of Central European Summer Time, so a Frankfurt, Amsterdam, Zurich or Stockholm morning meets the Zecadd afternoon.",
      body: [
        "A 09:00–18:00 IST day covers 04:30–13:30 CET in winter and 05:30–14:30 CEST in summer, giving teams that start at 09:00 roughly four and a half shared hours in winter and five and a half in summer. Dublin follows the same clock as London, so Irish teams share three and a half hours in winter and four and a half in summer. Helsinki runs one hour ahead of Central Europe on Eastern European Time, adding an extra hour of overlap for Finnish teams. Zecadd schedules design reviews and validation walkthroughs in the European morning and leaves the afternoon for asynchronous follow-up. European clocks change on the last Sundays of March and October; India's never do.",
      ],
    },
  ],
  matrix: {
    caption: "Europe: compliance and delivery matrix",
    head: ["Dimension", "Europe requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "National competent authorities (e.g. HPRA Ireland, IGJ Netherlands) under EU coordination; Swissmedic in Switzerland", "SOP evidence prepared for national GMP inspections"],
      ["GMP / e-records rule", "EudraLex Volume 4, Annex 11 (2011); July 2025 draft revision not yet final", "Controls and documentation mapped to clauses 1, 3, 9, 11, 12, 14 and 16"],
      ["Privacy law", "GDPR (Regulation (EU) 2016/679); Swiss revised FADP in force since 1 September 2023", "Article 28 processing terms, rights tooling, Swiss frame handled separately"],
      ["Data residency", "Transfers outside the EEA need an adequacy decision or safeguards such as Standard Contractual Clauses", "EU cloud regions (Frankfurt, Amsterdam, Dublin, Stockholm) or on-premise"],
      ["AI-specific rule", "EU AI Act (Regulation (EU) 2024/1689): transparency duties; high-risk timing under revision", "AI disclosure in voice agents; risk classification recorded per project"],
      ["Working-hours overlap", "CET (UTC+1) / CEST (UTC+2); Ireland on GMT (UTC+1 in summer); Finland on EET (UTC+2)", "4.5–5.5 shared hours for CET teams; European-morning reviews"],
      ["Deployment architecture", "Works-council co-determination in Germany for monitoring-capable software", "Role and logging design documented for works-council review"],
    ],
  },
  faqs: [
    {
      id: "eu-faq-transfers-outside-eea",
      q: "How are GDPR transfer rules handled when Zecadd's engineers work outside the EEA?",
      a: "GDPR transfer rules apply whenever Zecadd's engineers, who work on India Standard Time outside the European Economic Area, can access personal data held by a European client. India has no EU adequacy decision, so any such access needs a safeguard such as Standard Contractual Clauses, supported by a transfer impact assessment. Zecadd's preferred route avoids the transfer altogether: development and testing run on synthetic or anonymised data, while production systems and their personal data stay in the client's EU environment, administered by the client's own staff. Where production support genuinely requires access, Zecadd agrees the safeguard, the scope and the logging before any login is created. The client's data protection officer approves the arrangement.",
    },
    {
      id: "eu-faq-switzerland",
      q: "Is Switzerland covered by the GDPR?",
      a: "Switzerland is not covered by the GDPR because it is not an EU or EEA member. Swiss organisations follow the revised Federal Act on Data Protection, in force since 1 September 2023, which shares many GDPR concepts, including privacy by design, breach notification and records of processing, but differs in details such as sanctions aimed at responsible individuals. The European Commission recognises Switzerland as providing adequate protection, so personal data can flow from the EU to Switzerland without extra safeguards. Zecadd treats Swiss projects as a separate legal frame: processing terms reference the revised FADP, hosting can stay in a Swiss cloud region when a client requires it, and Swissmedic rather than an EU authority is the GMP inspectorate for Swiss manufacturing sites.",
    },
    {
      id: "eu-faq-annex-11-risk",
      q: "What does Annex 11 clause 1 risk management mean for an SOP system rollout?",
      a: "Annex 11 clause 1 means a European manufacturer must apply risk management throughout the life of a computerised system, with the extent of validation and data-integrity controls based on a justified, documented risk assessment. For an SOP system rollout, the assessment asks what happens to product quality and patient safety if a procedure is wrong, unavailable or approved by the wrong person. Those answers decide how deeply signing sequences, audit-trail review and backup restoration are tested. Zecadd supports the assessment with a configuration description of Zecadd's SOP platform, a list of each control and its purpose, and test evidence from the deployment. The manufacturer's quality unit owns the conclusions, and periodic evaluation under clause 11 revisits them as the system and its use change.",
    },
    {
      id: "eu-faq-works-council",
      q: "Do German works councils need to approve new SOP or AI software?",
      a: "A German works council has co-determination rights when new software is objectively suitable for monitoring employee behaviour or performance, under Section 87(1) No. 6 of the Works Constitution Act, and German courts read that suitability broadly. SOP platforms record who signed, trained and read which procedure, and AI assistants can log questions, so both often fall within scope even when monitoring is not the purpose. Zecadd prepares a plain description of what each system logs, who can see the logs, and how long they are kept, which the employer can use in a works agreement. Role-based access can restrict log visibility to quality and compliance functions. Starting this conversation early keeps a German rollout on schedule.",
    },
  ],
  sources: [
    { label: "EudraLex Volume 4, Annex 11: Computerised Systems (2011)", url: "https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf" },
    { label: "European Commission consultation: Chapter 4, Annex 11 and Annex 22 (July 2025)", url: "https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en" },
    { label: "GDPR, Regulation (EU) 2016/679 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
    { label: "EU AI Act, Regulation (EU) 2024/1689 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" },
    { label: "Swiss Federal Act on Data Protection (Fedlex)", url: "https://www.fedlex.admin.ch/eli/cc/2022/491/en" },
    { label: "Health Products Regulatory Authority (Ireland)", url: "https://www.hpra.ie/" },
    { label: "Health and Youth Care Inspectorate (Netherlands)", url: "https://www.igj.nl/" },
    { label: "Swissmedic", url: "https://www.swissmedic.ch/" },
  ],
};
