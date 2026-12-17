import { SITE } from "../site";
import type { ServicePillar } from "../types";

const PART11 = { label: "21 CFR Part 11, eCFR (current text)", url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" };
const ANNEX11 = { label: "EudraLex Vol. 4, Annex 11: Computerised Systems (2011), European Commission", url: "https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf" };
const FDA_2003 = { label: "FDA Guidance: Part 11, Scope and Application (August 2003)", url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application" };
const EC_2025 = { label: "European Commission consultation on Chapter 4, Annex 11 and Annex 22 (July 2025)", url: "https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en" };

export const pharmaSop: ServicePillar = {
  slug: "pharma-sop-software-21-cfr-part-11",
  path: "/services/pharma-sop-software-21-cfr-part-11/",
  crumb: "Pharma SOP Software",
  title: "21 CFR Part 11 SOP Management Software for Pharma | Zecadd",
  description:
    "On-premise SOP lifecycle software for pharma and CROs: sequential e-signatures, hash-chained audit trail and training gates, built for Part 11 and Annex 11.",
  h1: "Pharma SOP management software built for 21 CFR Part 11 and EU Annex 11",
  lead:
    "Zecadd's Pharma & CRO SOP Lifecycle Platform is on-premise desktop software that replaces paper SOPs with controlled drafting, sequential electronic signatures, a hash-chained audit trail, version-bound training and an air-gapped AI assistant. The platform provides controls designed for 21 CFR Part 11 and EU GMP Annex 11. Each regulated company validates its deployed system.",
  serviceType: "Pharmaceutical SOP lifecycle management software",
  keywords: ["21 CFR Part 11", "EU GMP Annex 11", "SOP lifecycle management", "Electronic signatures", "Audit trails", "Computer system validation", "Air-gapped AI"],
  blocks: [
    {
      id: "part-11-subpart-b",
      q: "What does 21 CFR Part 11 Subpart B require from SOP management software?",
      answer:
        "21 CFR Part 11 Subpart B, sections 11.10 to 11.70, sets the controls for electronic records. For closed systems, section 11.10 lists eleven controls, (a) to (k), covering validation, record copies, record protection, access limits, audit trails, sequencing checks, authority checks, device checks, training, accountability policies and documentation control.",
      body: [
        "The FDA published Part 11 on 20 March 1997, and the agency's August 2003 Scope and Application guidance still frames how it is enforced, with emphasis on validation, audit trails and record copies. Zecadd's SOP platform maps several of those controls directly into software behaviour, as the table shows. Other controls, including written accountability policies and documentation control, remain procedures the regulated company owns. A buyer should therefore read every vendor's compliance claim as a statement about technical controls, never as a certificate. Zecadd's platform is a closed system deployed on-premise, which means section 11.30's additional open-system controls, such as document encryption across public networks, are not the primary design case.",
      ],
      table: {
        caption: "21 CFR 11.10 controls and how responsibility divides between the platform and the regulated company",
        head: ["Clause", "Requirement (summary)", "Platform control", "Regulated company"],
        rows: [
          ["§11.10(a)", "System validation", "Supplies the controls a validated system relies on", "Plans, executes and approves validation"],
          ["§11.10(d)", "Limit access to authorised individuals", "Role-based access to draft, review, approve and read", "Assigns roles and reviews access"],
          ["§11.10(e)", "Secure, time-stamped audit trail", "Hash-chained audit trail of every action", "Reviews audit trails under its SOPs"],
          ["§11.10(f)", "Operational checks on step sequencing", "Sequential signatures; no stage can be skipped", "Defines the approval workflow"],
          ["§11.10(g)", "Authority checks", "Only permitted roles can sign or approve", "Authorises signers"],
          ["§11.10(i)", "Trained, qualified users", "Version-bound training gates and MCQ records", "Owns the training programme"],
          ["§11.10(j)", "Written accountability policies", "Not a software control", "Writes and enforces the policy"],
        ],
      },
      sources: [PART11, FDA_2003],
    },
    {
      id: "signature-manifestation",
      q: "How does the platform meet §11.50 signature manifestation and §11.70 signature linking?",
      answer:
        "Section 11.50 requires every signed electronic record to show the signer's printed name, the date and time of signing, and the meaning of the signature, such as review, approval, responsibility or authorship. Section 11.70 requires each signature to be linked to its record so it cannot be copied or transferred to falsify another record.",
      body: [
        "Zecadd's SOP platform binds each electronic signature to the exact SOP version it approves, together with the signer's identity, the timestamp and the signature meaning chosen at signing. The manifestation appears on the record whenever the SOP is displayed, so a reader sees who authored, reviewed and approved that version and when. Signatures move in a fixed order of author, reviewer and QA approver, and a later signature cannot occur before an earlier one. Because each signature event is also written into the hash-chained audit trail, an attempt to detach a signature from its record or attach it to a different version breaks the chain and becomes detectable during verification.",
      ],
      sources: [PART11],
    },
    {
      id: "part-11-subpart-c",
      q: "What do Subpart C, §11.100 to §11.300, require for electronic signatures?",
      answer:
        "Under 21 CFR Part 11, an electronic signature is the legally binding equivalent of a handwritten signature. Section 11.100 requires each signature to be unique to one person and never reassigned, with identity verified first. Section 11.200 requires non-biometric signatures to use at least two distinct components, such as an ID code and password.",
      body: [
        "Section 11.300 adds credential controls: unique ID and password combinations, periodic checks and revision of passwords, loss management for tokens, and safeguards that detect and report unauthorised use attempts. Section 11.100(c) also requires the regulated company to certify to the FDA that its electronic signatures are the legally binding equivalent of handwritten signatures, which is a company obligation rather than a software feature. Zecadd ties signing to an authenticated session and a unique user account. The exact component and session rules for signing are documented in the deployment scope and tested in the customer's validation, so the configuration that inspectors see matches the configuration that was qualified.",
      ],
      sources: [PART11],
    },
    {
      id: "hash-chained-audit-trail",
      q: "How does a hash-chained audit trail satisfy §11.10(e) and Annex 11 clause 9?",
      answer:
        "A hash-chained audit trail is a log in which every entry stores a cryptographic hash of the entry before it. Section 11.10(e) requires secure, computer-generated, time-stamped audit trails that never obscure earlier information, and Annex 11 clause 9 asks for audit trails of GMP-relevant changes and deletions based on risk.",
      body: [
        "Zecadd's platform writes every draft, edit, signature, approval and training event as one chained entry. If anyone alters, deletes or reorders a past entry, the stored hash no longer matches its successor, and chain verification exposes the break. The record becomes tamper-evident rather than dependent on trust in whoever administers the database. Edits to SOP text are also kept as tracked redlines between versions, so reviewers see exactly what changed instead of comparing printed copies. Section 11.10(e) further requires retaining audit trails at least as long as the records they cover, which the customer sets in its retention procedure and the on-premise storage plan agreed during deployment.",
      ],
      sources: [PART11, ANNEX11],
    },
    {
      id: "eu-annex-11-alignment",
      q: "How does the SOP platform align with EU GMP Annex 11 for computerised systems?",
      answer:
        "EU GMP Annex 11, in force in its current form since 30 June 2011, applies to every computerised system used in GMP-regulated activity. Its seventeen clauses span risk management, suppliers, validation, data, audit trails, security, electronic signatures, business continuity and archiving, with risk management applied throughout the system lifecycle.",
      body: [
        "Annex 11 differs from Part 11 in emphasis: Annex 11 places more weight on lifecycle risk management, supplier oversight and periodic evaluation, while Part 11 is more prescriptive about signature components. Zecadd's platform contributes technical controls for audit trails, security and electronic signatures, and supports the customer's supplier assessment under clause 3. Business continuity, periodic evaluation and archiving remain within the customer's quality system. In July 2025 the European Commission and PIC/S released a draft revision of Annex 11 for consultation, closing on 7 October 2025; the 2011 text stays the binding version until a final revision is adopted, and Zecadd tracks both texts.",
      ],
      table: {
        caption: "EU GMP Annex 11 clauses: platform contribution and customer responsibility",
        head: ["Annex 11 clause", "Platform contribution", "Customer responsibility"],
        rows: [
          ["1. Risk management", "Configuration documented for risk assessment", "Owns the risk assessment"],
          ["3. Suppliers and service providers", "Supplier information for assessment", "Assesses and qualifies the supplier"],
          ["4. Validation", "Technical controls under test", "Validation plan, execution and approval"],
          ["9. Audit trails", "Hash-chained, tamper-evident trail", "Audit trail review"],
          ["12. Security", "Role-based access; screen-capture protection", "Account management and physical security"],
          ["14. Electronic signature", "Bound signer, time and meaning; fixed sequence", "Signature policy"],
          ["16. Business continuity", "On-premise deployment under customer control", "Continuity and recovery plan"],
        ],
      },
      sources: [ANNEX11, EC_2025],
    },
    {
      id: "training-gates",
      q: "How do version-bound training gates and MCQ certification support §11.10(i)?",
      answer:
        "Section 11.10(i) requires that people who develop, maintain or use an electronic record system have the education, training and experience to perform their tasks. Zecadd's platform uses a version-bound training gate. A version-bound gate is a check that ties a user's training record to the approved SOP version in use.",
      body: [
        "When a new SOP version is approved, people assigned to that procedure must complete training on the new version. Training is confirmed by MCQ certification: a short multiple-choice assessment on the content of that approved version, recorded against the person and the exact version number. Each certification is written into the same hash-chained audit trail as signatures and edits. Because the gate runs every day rather than in an annual campaign, a gap appears as soon as a procedure changes. After a cleaning SOP changes its contact time, for instance, the record shows who passed the assessment on the new version and when, which is the evidence an inspector asks to see.",
      ],
      sources: [PART11],
    },
    {
      id: "ai-sop-assistant",
      q: "Can an AI SOP assistant be used inside a GMP-regulated environment?",
      answer:
        "Zecadd’s AI SOP assistant is a reference aid for staff who need to find approved procedures. Answers cite their source. GMP decisions stay with qualified staff. Zecadd's air-gapped SOP assistant follows that design: it reads only approved SOP versions the user's role may open, on the customer's own servers.",
      body: [
        "Drafts, documents under review and superseded versions never enter the assistant's index. The role filter runs before retrieval, so a production operator cannot extract text from a procedure restricted to quality assurance. No prompt, document or answer leaves the site, because the model has no connection to the internet or external AI APIs. The European Commission's July 2025 draft of a new GMP Annex 22 on artificial intelligence proposes keeping generative AI and large language models out of critical GMP applications. Zecadd's design matches that direction: the assistant helps staff find the right approved procedure quickly, while approvals, deviations and batch decisions stay with qualified people working in the validated system.",
      ],
      sources: [EC_2025],
    },
    {
      id: "validation-and-deployment",
      q: "Does SOP software make a pharma company or CRO compliant on its own?",
      answer:
        "Computer system validation is the regulated company’s documented process for demonstrating that software works as intended in its operating environment. Part 11 and EU GMP Annex 11 apply to the regulated system, including the technical controls, procedures and trained people. The quality unit owns the validation decision.",
      body: [
        "Zecadd's platform supplies technical controls, and the company's quality unit plans, executes and approves validation under its quality system, commonly following a risk-based approach such as ISPE GAMP 5, Second Edition. Deployment starts with a technical discovery call involving QA, IT and process owners. The team agrees where the desktop application, the assistant's model and the SOP index will run, maps approval roles into sequential signatures, and defines the storage and retention plan. Validation then proceeds under the customer's procedures, and later changes follow the customer's change control. That division keeps regulated records and validation decisions under the customer's authority from the first day of use.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "Discovery call", text: "QA, IT and process owners with Zecadd's engineers." },
          { term: "Deployment scope", text: "Servers, air-gap design, roles, signature sequence, retention." },
          { term: "Installation", text: "On customer-controlled infrastructure." },
          { term: "Validation", text: "Planned, executed and approved by the customer's quality unit." },
          { term: "Change control", text: "Ongoing changes under the customer's own procedures." },
        ],
      },
    },
  ],
  related: [
    { href: "/compare/21-cfr-part-11-vs-eu-annex-11-sop-software/", label: "21 CFR Part 11 vs EU Annex 11", note: "Clause-by-clause differences for SOP systems." },
    { href: "/compare/cloud-eqms-vs-on-premise-air-gapped-sop/", label: "Cloud eQMS vs on-premise SOP", note: "Choosing the deployment model." },
    { href: "/guides/21-cfr-part-11-and-eu-annex-11-sop-checklist/", label: "Part 11 & Annex 11 SOP checklist", note: "A step-by-step requirement checklist." },
    { href: "/services/ai-systems-private-rag/", label: "AI systems & private RAG", note: "How the air-gapped assistant is engineered." },
  ],
  extraNode: {
    "@type": "SoftwareApplication",
    "@id": `${SITE.url}/services/pharma-sop-software-21-cfr-part-11/#software`,
    name: "Pharma & CRO SOP Lifecycle Platform",
    url: `${SITE.url}/services/pharma-sop-software-21-cfr-part-11/`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "SOP lifecycle and regulatory compliance management",
    operatingSystem: "Desktop (on-premise deployment)",
    description:
      "On-premise desktop SOP lifecycle software built for 21 CFR Part 11 and EU GMP Annex 11 electronic records and signatures. Formal compliance is confirmed by the customer's own computer system validation.",
    audience: { "@type": "BusinessAudience", audienceType: "Pharmaceutical companies and contract research organizations (CROs)" },
    featureList: [
      "Sequential multi-stage electronic signatures",
      "Signature manifestation: signer, date and time, meaning",
      "Redline change tracking between SOP versions",
      "Tamper-evident, hash-chained audit trail",
      "OS-level screen-capture protection",
      "Daily version-bound SOP training gates with MCQ certification",
      "Air-gapped, role-filtered AI SOP assistant",
    ],
    author: { "@id": SITE.orgId },
    publisher: { "@id": SITE.orgId },
  },
};
