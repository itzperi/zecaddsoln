import type { ComparisonGuide } from "../types";

const PART11 = { label: "21 CFR Part 11, eCFR (current text)", url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" };
const ANNEX11 = { label: "EudraLex Vol. 4, Annex 11: Computerised Systems (2011)", url: "https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf" };
const EMA_CT = {
  label: "EMA Guideline on computerised systems and electronic data in clinical trials (2023)",
  url: "https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf",
};
const GAMP5 = { label: "ISPE GAMP 5 Guide, Second Edition (2022)", url: "https://ispe.org/publications/guidance-documents/gamp-5-guide-2nd-edition" };

export const sopChecklist: ComparisonGuide = {
  slug: "21-cfr-part-11-and-eu-annex-11-sop-checklist",
  path: "/guides/21-cfr-part-11-and-eu-annex-11-sop-checklist/",
  crumb: "Part 11 & Annex 11 SOP checklist",
  kind: "guide",
  pillar: "/services/pharma-sop-software-21-cfr-part-11/",
  title: "21 CFR Part 11 & Annex 11 SOP Validation Checklist | Zecadd",
  description:
    "An inspection-ready checklist for SOP systems: Subpart B, Subpart C, ALCOA++, IQ/OQ/PQ records and Annex 11 lifecycle duties. Book an SOP walkthrough call.",
  h1: "21 CFR Part 11 and EU Annex 11 checklist for electronic SOP systems",
  lead:
    "This checklist lists what engineering, IT and quality teams should be able to show an inspector for an electronic SOP system under 21 CFR Part 11 and EU GMP Annex 11. Each section groups the controls by regulation, states the evidence to keep, and separates system features from procedures the regulated company owns.",
  decisions: [
    {
      option: "Use this checklist when",
      when: [
        "Selecting or replacing an electronic SOP system",
        "Preparing validation documentation before go-live",
        "Running a mock inspection or periodic evaluation",
      ],
    },
    {
      option: "Book a walkthrough when",
      when: [
        "You want to see each control in Zecadd's SOP platform",
        "Your sites span both FDA and EU or PIC/S inspections",
        "An air-gapped AI assistant is part of the requirement",
      ],
    },
  ],
  blocks: [
    {
      id: "how-to-use",
      q: "How should a pharma or CRO team use a Part 11 and Annex 11 SOP checklist?",
      answer:
        "A pharma or CRO team should use this checklist as a gap assessment: mark each item as met by the system, met by procedure, or open, and attach the evidence an inspector would request. Items met by neither the software nor a procedure become actions with an owner and a date.",
      body: [
        "Three roles should complete it together. Engineering or the vendor confirms what the system does, IT confirms how it is hosted, secured and backed up, and quality assurance confirms the procedures and validation records that make the controls effective. The checklist covers Subpart B record controls, Subpart C signature controls, ALCOA++ data-integrity attributes, validation documentation and Annex 11 lifecycle duties. Scope matters: Part 11 applies to records required by FDA predicate rules, while Annex 11 applies to computerised systems used in GMP activity. Recording the scope decision at the top of the assessment prevents debate during an inspection about which records the controls cover.",
      ],
    },
    {
      id: "subpart-b",
      q: "Which Subpart B electronic record controls belong on the checklist?",
      answer:
        "The Subpart B items come from §11.10 for closed systems, plus §11.50 and §11.70 for signed records. Each item should name the system behaviour that meets it and the record proving it works, such as a validation test, an access list or an audit-trail extract.",
      body: [
        "Inspectors commonly test these controls live, asking a user to change a record and then show the audit trail entry, or asking for a complete copy of a record with its signatures. Preparing those demonstrations in advance shortens inspections and avoids improvised answers. Items marked as procedure-owned, such as accountability policies under §11.10(j), still need the controlled procedure number recorded on the checklist. Where the SOP system is a closed system on the company's own network, §11.30's open-system controls usually fall outside scope, and the checklist should state that conclusion with its reasoning.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "§11.10(a) Validation", text: "Validation plan, executed tests and summary report on file." },
          { term: "§11.10(b) Copies", text: "Complete human-readable and electronic copies can be produced." },
          { term: "§11.10(c) Protection", text: "Records retrievable for the full retention period; backups tested." },
          { term: "§11.10(d) Access", text: "Current user list matches approved roles." },
          { term: "§11.10(e) Audit trail", text: "Secure, time-stamped, never obscures earlier values; retained with the record." },
          { term: "§11.10(f)–(g) Sequencing and authority", text: "Signing order enforced; only authorised roles sign." },
          { term: "§11.10(i) Training", text: "Training records for developers, administrators and users." },
          { term: "§11.10(j)–(k) Policy and documentation", text: "Accountability policy and controlled system documentation." },
          { term: "§11.50 and §11.70", text: "Name, date, time and meaning shown; signatures linked to records." },
        ],
      },
    },
    {
      id: "subpart-c",
      q: "Which Subpart C electronic signature checks should be verified?",
      answer:
        "Subpart C checks confirm that every electronic signature belongs to one verified person, uses the required components, and is protected by credential controls. The evidence comes from user administration records, system configuration and the company's certification letter to the FDA under §11.100(c).",
      body: [
        "Identity verification before issuing signing rights is a procedural step that inspectors expect to see documented per user. Component rules deserve a configuration screenshot or test record, because inspectors often ask how a second signature in the same session is handled. Credential controls under §11.300 include periodic password changes or equivalent checks, procedures for lost or compromised credentials, and monitoring of failed attempts with escalation to security staff. The certification letter is easy to forget when a company first adopts electronic signatures, and a copy should sit with the system's validation records.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "§11.100(a)–(b)", text: "Signatures unique to one person, never reassigned; identity verified first." },
          { term: "§11.100(c)", text: "Certification letter to FDA on file." },
          { term: "§11.200", text: "Two distinct components for non-biometric signatures; session rules documented." },
          { term: "§11.300", text: "Unique credentials, periodic review, loss management, attempt monitoring." },
        ],
      },
    },
    {
      id: "alcoa-plus-plus",
      q: "How does ALCOA++ translate into checks for an electronic SOP system?",
      answer:
        "ALCOA++ is a set of data-integrity attributes: attributable, legible, contemporaneous, original and accurate, extended with complete, consistent, enduring, available and traceable. The European Medicines Agency's 2023 guideline on computerised systems in clinical trials lists traceability as the attribute that ALCOA++ adds to ALCOA+.",
      body: [
        "Each attribute becomes a testable question for an SOP system. Attributable asks whether every edit and signature names a unique user. Contemporaneous asks whether timestamps come from a controlled system clock rather than a user's device. Original and accurate ask whether the approved version is preserved exactly, with redlines showing every change. Complete and consistent ask whether deletions are impossible or fully logged and whether sequences follow the defined workflow. Enduring and available ask whether records survive the retention period and can be retrieved for inspection. Traceable asks whether any SOP version can be followed back through its reviews, approvals and training records without gaps.",
      ],
      sources: [EMA_CT],
    },
    {
      id: "validation-documents",
      q: "Which IQ, OQ and PQ validation documents should an inspector be able to see?",
      answer:
        "An inspector should be able to see a traceable chain from requirements to tested evidence: user requirements, a risk assessment, a validation plan, installation qualification (IQ), operational qualification (OQ), performance qualification (PQ), a traceability matrix and a validation summary report approved by quality assurance.",
      body: [
        "IQ shows the system was installed as specified on the documented hardware and software. OQ shows each function, including signature sequencing, audit trails and access control, works across its intended range. PQ shows the configured system supports the real SOP workflow with trained users and representative documents. Many companies follow a risk-based approach such as ISPE GAMP 5, Second Edition, which scales testing effort to risk rather than testing every function equally. The traceability matrix is what an inspector reads first, so each requirement should point to the test that proves it and to any deviation raised during execution.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "User requirements specification", text: "Including Part 11 and Annex 11 requirements in scope." },
          { term: "Risk assessment", text: "Drives test depth and audit-trail scope." },
          { term: "Supplier assessment", text: "Annex 11 clause 3 outcome." },
          { term: "Validation plan", text: "Approach, roles, acceptance criteria." },
          { term: "IQ, OQ, PQ protocols and reports", text: "Executed, signed, deviations closed." },
          { term: "Traceability matrix", text: "Requirement → test → result." },
          { term: "Validation summary report", text: "QA approval of the validated state." },
        ],
      },
      sources: [GAMP5],
    },
    {
      id: "annex-11-lifecycle",
      q: "Which Annex 11 lifecycle duties must stay current after go-live?",
      answer:
        "After go-live, Annex 11 expects the validated state to be maintained through change and configuration management, periodic evaluation, incident management, security reviews, business continuity and archiving. These duties produce records continuously, and inspectors read them to judge whether validation is still true today rather than only at release.",
      body: [
        "Change control under clause 10 should show every configuration change, its impact assessment, testing and approval. Periodic evaluation under clause 11 should summarise changes, deviations, incidents and access reviews since the previous cycle. Incident management under clause 13 should capture system failures and data errors with root cause and corrective action. Business continuity under clause 16 needs a tested fallback for reading approved SOPs during an outage. Archiving under clause 17 needs proof that archived records remain readable. Zecadd can walk a team through how its SOP platform supports each of these records during a technical session before purchase.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "Clause 10", text: "Change and configuration management records." },
          { term: "Clause 11", text: "Periodic evaluation report on a defined cycle." },
          { term: "Clause 12", text: "Access reviews and security controls." },
          { term: "Clause 13", text: "Incident log with root cause and actions." },
          { term: "Clause 16", text: "Tested business continuity arrangement." },
          { term: "Clause 17", text: "Archive readability checks." },
        ],
      },
      sources: [ANNEX11, PART11],
    },
  ],
  related: [
    { href: "/services/pharma-sop-software-21-cfr-part-11/", label: "Pharma SOP software", note: "See how the platform supplies these controls." },
    { href: "/compare/21-cfr-part-11-vs-eu-annex-11-sop-software/", label: "Part 11 vs Annex 11", note: "The clause-by-clause differences." },
    { href: "/compare/cloud-eqms-vs-on-premise-air-gapped-sop/", label: "Cloud eQMS vs on-premise SOP", note: "How hosting changes the duties." },
    { href: "/regions/india/", label: "India hub", note: "Revised Schedule M and export-plant SOPs." },
  ],
};
