import type { ComparisonGuide } from "../types";

const PART11 = { label: "21 CFR Part 11, eCFR (current text)", url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" };
const ANNEX11 = { label: "EudraLex Vol. 4, Annex 11: Computerised Systems (2011)", url: "https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf" };
const EC_2025 = { label: "European Commission consultation on revised Annex 11 (July 2025)", url: "https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en" };

export const part11VsAnnex11: ComparisonGuide = {
  slug: "21-cfr-part-11-vs-eu-annex-11-sop-software",
  path: "/compare/21-cfr-part-11-vs-eu-annex-11-sop-software/",
  crumb: "21 CFR Part 11 vs EU Annex 11",
  kind: "compare",
  pillar: "/services/pharma-sop-software-21-cfr-part-11/",
  title: "21 CFR Part 11 vs EU Annex 11 for SOP Software | Zecadd",
  description:
    "Part 11 vs Annex 11 for SOP systems: signatures, audit trails, supplier assessment, periodic review and continuity, clause by clause. Book a walkthrough.",
  h1: "21 CFR Part 11 vs EU Annex 11: what SOP software must satisfy under each",
  lead:
    "21 CFR Part 11 is a US FDA regulation that prescribes specific controls for electronic records and signatures, while EU GMP Annex 11 is a European guideline that governs computerised systems through lifecycle risk management. SOP software sold into both markets must meet Part 11's signature mechanics and Annex 11's supplier, review and continuity expectations.",
  decisions: [
    {
      option: "Part 11 leads the design when",
      when: [
        "Products are marketed in the US or records support FDA submissions",
        "Inspection history shows Form 483 observations on audit trails or signatures",
        "Electronic signatures replace handwritten ones on GMP records",
      ],
    },
    {
      option: "Annex 11 leads the design when",
      when: [
        "Manufacturing or batch release happens in the EU/EEA or a PIC/S country",
        "Supplier qualification and periodic evaluation are inspection focus areas",
        "Business continuity and archiving must be demonstrated",
      ],
    },
    {
      option: "Design for both when",
      when: [
        "One SOP system serves US and European sites",
        "A CRO supports sponsors in both markets",
        "Re-validating for a second market would cost more than designing once",
      ],
    },
  ],
  blocks: [
    {
      id: "legal-status",
      q: "What is the legal status of 21 CFR Part 11 compared with EU GMP Annex 11?",
      answer:
        "21 CFR Part 11 is binding US federal regulation, codified in the Code of Federal Regulations and in effect since 20 August 1997. EU GMP Annex 11 belongs to EudraLex Volume 4, the European Commission's GMP guidelines, and binds manufacturers through EU GMP law and national inspectorates.",
      body: [
        "The difference shapes inspections. An FDA investigator cites Part 11 sections directly on a Form 483, whereas an EU inspector assesses Annex 11 inside a wider GMP inspection, often alongside Chapter 4 on documentation. Annex 11 in its current form applies from 30 June 2011, and PIC/S member authorities in markets such as Singapore, Malaysia and Australia apply an equivalent annex through their own GMP guides. The FDA's August 2003 Scope and Application guidance announced enforcement discretion for some Part 11 requirements, yet validation, audit trails and record copies remain areas investigators examine closely. A dual-market SOP system therefore answers to a prescriptive regulation and a principle-based guideline at once.",
      ],
      sources: [PART11, ANNEX11],
    },
    {
      id: "signatures",
      q: "How do electronic signature requirements differ between Part 11 and Annex 11?",
      answer:
        "Part 11 prescribes signature mechanics in detail: printed name, date, time and meaning on the signed record under §11.50, permanent record linking under §11.70, and two distinct identification components under §11.200. Annex 11 clause 14 states outcomes instead: equal impact to handwritten signatures, permanent linking, and recorded time and date.",
      body: [
        "Annex 11 leaves the mechanism to the regulated company's risk assessment, so an EU inspector asks why a design is adequate rather than checking for a listed component. Part 11 also requires a written certification to the FDA that electronic signatures are legally binding, a step with no Annex 11 equivalent. Software meeting Part 11's mechanics usually meets clause 14 too, although the reverse is not guaranteed. Zecadd's SOP platform records signer, timestamp and meaning against an exact SOP version and enforces signing order, which addresses both texts.",
      ],
      table: {
        caption: "Electronic signatures: Part 11 versus Annex 11",
        head: ["Topic", "21 CFR Part 11", "EU GMP Annex 11"],
        rows: [
          ["Manifestation", "§11.50: printed name, date and time, meaning", "Clause 14: time and date of signing"],
          ["Linking", "§11.70: cannot be excised, copied or transferred", "Clause 14: permanently linked to the record"],
          ["Components", "§11.200: two distinct components if non-biometric", "Not prescribed; set by risk assessment"],
          ["Legal equivalence", "§11.100(c): written certification to FDA", "Same impact as handwritten signatures within the company"],
        ],
      },
    },
    {
      id: "audit-trails",
      q: "How do audit trail rules compare under §11.10(e) and Annex 11 clause 9?",
      answer:
        "Both texts require audit trails, with different triggers. Section 11.10(e) requires secure, computer-generated, time-stamped audit trails for operator actions that create, modify or delete electronic records. Annex 11 clause 9 asks for audit trails chosen by risk assessment, covering GMP-relevant changes and deletions with the reason documented.",
      body: [
        "The documented reason is the practical difference: Annex 11 asks why a GMP-relevant record changed, while Part 11's text centres on who, what and when. Annex 11 also expects audit trails to be convertible to a readable form and regularly reviewed. Designing for both means capturing user, timestamp, old value, new value and reason on every change to controlled content, then giving quality reviewers a readable view. Zecadd's hash-chained trail adds tamper evidence, since each entry carries the previous entry's hash. Retention follows the record it covers under Part 11 and the archive period set under Annex 11 clause 17.",
      ],
      sources: [PART11, ANNEX11],
    },
    {
      id: "supplier-assessment",
      q: "What does Annex 11 clause 3 require from SOP software suppliers, and does Part 11 have an equivalent?",
      answer:
        "Annex 11 clause 3 requires regulated companies to assess the suppliers and service providers of computerised systems, to put formal agreements in place that define responsibilities, and to make supplier documentation available to inspectors. Part 11 contains no dedicated supplier clause; the FDA reaches suppliers indirectly through the manufacturer's validation and purchasing controls.",
      body: [
        "An EU buyer of SOP software therefore runs a documented supplier assessment covering the vendor's quality system, development practices, testing evidence and support model, and files the outcome with the system's validation records. Many US buyers do the same under internal procedures, but only Annex 11 writes the expectation down. Zecadd supports clause 3 by supplying information for that assessment, including architecture descriptions, the testing approach and the split of responsibilities between platform and customer. Because the platform installs on-premise, hosting-provider questions that cloud vendors must answer under clause 3 shift largely to the customer's own IT function.",
      ],
    },
    {
      id: "periodic-review-continuity",
      q: "How do periodic review and business continuity differ between the two frameworks?",
      answer:
        "Annex 11 clause 11 requires periodic evaluation to confirm a computerised system remains valid and compliant, and clause 16 requires provisions that keep critical processes running during a system breakdown. Part 11 states neither duty explicitly; US companies usually cover both through general CGMP expectations and internal procedures.",
      body: [
        "Periodic evaluation reviews changes, deviations, incidents, upgrades and security since the previous review, then decides whether re-validation is needed. Business continuity asks what happens to controlled SOPs during an outage: whether staff can still read approved procedures, how pending signatures are handled, and how records are reconciled afterwards. An on-premise platform makes both questions concrete, because the customer controls servers, backups and upgrade timing. Zecadd documents the configuration and change history a review needs, while the customer defines and tests the fallback, such as controlled printed copies of approved SOPs. Clause 17 adds that archived data must stay readable for the full retention period.",
      ],
      table: {
        caption: "Lifecycle duties: where each framework states them",
        head: ["Duty", "21 CFR Part 11", "EU GMP Annex 11"],
        rows: [
          ["Risk management", "Implicit in validation scope", "Clause 1, applied across the lifecycle"],
          ["Supplier assessment", "No dedicated clause", "Clause 3"],
          ["Periodic evaluation", "No dedicated clause", "Clause 11"],
          ["Incident management", "No dedicated clause", "Clause 13"],
          ["Business continuity", "No dedicated clause", "Clause 16"],
          ["Archiving", "§11.10(c) record protection and retrieval", "Clause 17"],
        ],
      },
    },
    {
      id: "dual-market-platform",
      q: "How can one SOP platform satisfy both Part 11 and Annex 11 for a dual-market pharma or CRO team?",
      answer:
        "One SOP platform satisfies both frameworks when its configuration implements Part 11's prescriptive controls and supports Annex 11's lifecycle duties together. The practical recipe is to adopt the stricter requirement on each topic, then validate once with traceability to both texts instead of running two validation efforts.",
      body: [
        "Signatures follow Part 11's component and manifestation rules, which also meet Annex 11 clause 14. Audit trails capture the reason for change that Annex 11 expects alongside Part 11's who, what and when. Supplier assessment, periodic evaluation, continuity and archiving run through the customer's procedures, backed by vendor documentation. The validation package carries a traceability matrix with a column per regulation, so an FDA investigator and an EU inspector can each follow their own text. Zecadd designs its platform around that combined baseline and tracks the July 2025 Annex 11 draft so changes can be assessed before any revision becomes final.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "Map clauses", text: "List every Part 11 section and Annex 11 clause in scope." },
          { term: "Adopt the stricter rule", text: "Per topic, take the more demanding requirement." },
          { term: "Configure once", text: "One signature, audit-trail and access configuration." },
          { term: "Validate with dual traceability", text: "One matrix, one column per regulation." },
          { term: "Review periodically", text: "Annex 11 clause 11 cadence covers both markets." },
        ],
      },
      sources: [EC_2025],
    },
  ],
  related: [
    { href: "/services/pharma-sop-software-21-cfr-part-11/", label: "Pharma SOP software", note: "The platform built for both frameworks." },
    { href: "/guides/21-cfr-part-11-and-eu-annex-11-sop-checklist/", label: "Part 11 & Annex 11 SOP checklist", note: "Turn the comparison into inspection-ready steps." },
    { href: "/compare/cloud-eqms-vs-on-premise-air-gapped-sop/", label: "Cloud eQMS vs on-premise SOP", note: "How deployment affects these duties." },
    { href: "/regions/europe/", label: "Europe hub", note: "Annex 11, GDPR and the EU AI Act in practice." },
  ],
};
