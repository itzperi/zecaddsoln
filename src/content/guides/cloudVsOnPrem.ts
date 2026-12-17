import type { ComparisonGuide } from "../types";

export const cloudVsOnPrem: ComparisonGuide = {
  slug: "cloud-eqms-vs-on-premise-air-gapped-sop",
  path: "/compare/cloud-eqms-vs-on-premise-air-gapped-sop/",
  crumb: "Cloud eQMS vs on-premise SOP",
  kind: "compare",
  pillar: "/services/pharma-sop-software-21-cfr-part-11/",
  title: "Cloud eQMS vs On-Premise Air-Gapped SOP Software | Zecadd",
  description:
    "Cloud eQMS or air-gapped on-premise SOP software? Compare data residency, validation stability, offline AI and per-seat cost. Book an SOP architecture call.",
  h1: "Cloud eQMS vs on-premise, air-gapped SOP software",
  lead:
    "A multi-tenant cloud eQMS is a vendor-hosted quality system rented per user, while an on-premise, air-gapped SOP platform runs on servers the regulated company owns with no internet connection. Cloud wins on speed to start and vendor-run operations; on-premise wins on data control, validation stability and offline AI.",
  decisions: [
    {
      option: "Choose a cloud eQMS when",
      when: [
        "The QA team has no appetite for running servers",
        "Scope covers CAPA, deviations, audits and suppliers, not only SOPs",
        "Policy allows controlled documents to sit in a vendor's cloud region",
      ],
    },
    {
      option: "Choose on-premise, air-gapped SOP software when",
      when: [
        "SOP text and AI queries must never leave the site",
        "The validated state must not change on a vendor's release calendar",
        "Per-seat fees would scale with a large shop-floor workforce",
      ],
    },
  ],
  blocks: [
    {
      id: "definitions",
      q: "What separates a multi-tenant cloud eQMS from an on-premise, air-gapped SOP platform?",
      answer:
        "A multi-tenant cloud eQMS is quality-management software that a vendor hosts and runs for many customers on shared infrastructure, billed as a subscription. An on-premise, air-gapped SOP platform is installed on the regulated company's own servers inside a network with no route to the internet, operated by its own IT.",
      body: [
        "Scope usually differs as well. Cloud eQMS suites bundle document control with CAPA, deviations, change control, audits and supplier management. An SOP lifecycle platform concentrates on procedures: drafting, review, signature, training and retrieval, done deeply. Zecadd's platform belongs to the second group, built as a desktop application over a PostgreSQL database with an optional local AI assistant served through Ollama. Neither model is compliant by default; each is a set of controls that a validated deployment relies on. The right choice depends on where data may live, who should run the system, and how often the validated configuration can tolerate change.",
      ],
    },
    {
      id: "data-residency",
      q: "Where does SOP data live in each model, and why does data residency matter?",
      answer:
        "In a cloud eQMS, SOP content, signatures and audit trails live in the vendor's data centres, typically in a region the customer selects. In an air-gapped platform, every record stays on servers inside the customer's own facility, and nothing can be transmitted outward because no network path exists.",
      body: [
        "Residency matters for three reasons. Health and pharmaceutical data rules in some jurisdictions, such as the UAE's health-data law, restrict where certain records may be stored. Corporate security policies at many manufacturers forbid controlled manufacturing procedures from leaving the site. AI features raise the stakes further, because a cloud assistant sends questions and document passages to a model the company does not host. A vendor's regional hosting answers the first concern for many buyers. The second and third concerns are answered fully only by keeping the data, the index and the model inside the building, which is the design Zecadd's platform follows.",
      ],
    },
    {
      id: "validation-stability",
      q: "How do vendor release cycles affect the validated state of a cloud eQMS?",
      answer:
        "Vendor release cycles affect the validated state because a multi-tenant cloud eQMS upgrades every customer on the vendor's schedule. Each release must be assessed, and often partly re-tested, by every regulated customer, within a window the vendor controls rather than one the quality unit chooses.",
      body: [
        "Mature SaaS vendors reduce the burden with release notes, validation packs and preview environments, and many customers manage the cadence well. The cost is continuous: assessment work recurs with every release for the life of the subscription. An on-premise platform inverts the control. The customer decides when an upgrade happens, raises it through its own change control, tests it in a staging environment and releases it when the quality unit approves. That stability is the main reason air-gapped deployments appeal to sites with tightly scheduled production and inspection calendars. The trade-off is that security patching also becomes the customer's responsibility, so the change process must move quickly when a vulnerability requires it.",
      ],
    },
    {
      id: "total-cost",
      q: "How does per-seat subscription cost compare with on-premise ownership over time?",
      answer:
        "Per-seat subscription cost grows with every user who needs access, while on-premise ownership front-loads cost into licensing or build, hardware and setup, then runs mostly on internal IT effort. The crossover point depends on headcount: large shop-floor populations that only read SOPs make per-seat models expensive.",
      body: [
        "A fair comparison counts more than licence lines. Cloud costs include subscriptions for every reader and signer, per-release assessment effort, and integration fees. On-premise costs include servers, backups, IT operations time, security patching and validation at each upgrade the customer schedules. Zecadd recommends modelling five years of both, using the company's real user counts split into authors, approvers and read-only staff, because read-only users drive the difference most. The table lists the cost components to include. Zecadd publishes no list prices on this page; a scoped comparison uses the buyer's own numbers.",
      ],
      table: {
        caption: "Cost components to model over five years",
        head: ["Component", "Multi-tenant cloud eQMS", "On-premise, air-gapped SOP platform"],
        rows: [
          ["Licensing", "Per-seat subscription, every year", "Licence or build cost, upfront"],
          ["Infrastructure", "Included in subscription", "Customer servers, storage and backups"],
          ["Operations", "Vendor-run", "Customer IT time, patching and monitoring"],
          ["Validation", "Assessment at every vendor release", "Validation at customer-scheduled upgrades"],
          ["Read-only users", "Usually billed per seat", "No per-seat fee"],
        ],
      },
    },
    {
      id: "offline-ai",
      q: "Can an AI SOP assistant work inside a cloud eQMS the same way it works air-gapped?",
      answer:
        "An AI SOP assistant inside a cloud eQMS usually calls a hosted language model, so questions and document passages travel to infrastructure outside the regulated company. An air-gapped assistant runs an open-weight model locally, so retrieval, generation and logs remain on the customer's own servers with no external calls at all.",
      body: [
        "Zecadd's air-gapped assistant combines a local PostgreSQL-backed SOP index with a model served through Ollama on customer hardware. Retrieval includes only approved SOP versions and applies the user's role before any passage reaches the model. Cloud assistants can offer stronger models and zero hardware work, which suits companies comfortable with the vendor's data terms. Air-gapped assistants trade some model capability for complete containment, and the customer sizes hardware against expected users and response times. Either way, the European Commission's July 2025 draft Annex 22 points toward keeping generative AI in a reference role rather than inside critical GMP decisions.",
      ],
    },
    {
      id: "shared-responsibility",
      q: "Which security and operations duties fall on the customer in each model?",
      answer:
        "Security and operations duties shift toward the vendor in a cloud eQMS and toward the customer in an air-gapped deployment. In the cloud, the vendor runs infrastructure, patching and availability; on-premise, the customer's IT team owns servers, backups, patching, physical security and disaster recovery for the platform.",
      body: [
        "Some duties never move. User access reviews, role assignments, audit-trail review, training and validation stay with the regulated company in both models. A cloud buyer gains a vendor's operations team but must assess that vendor and its subprocessors under Annex 11 clause 3. An air-gapped buyer avoids subprocessors entirely but must staff the operational work and keep offline update media under control. Zecadd agrees runbooks, backup and restore procedures and configuration records in each deployment scope, so the customer's IT team starts with documented operations rather than tribal knowledge. Buyers should map each duty to a named owner before signing either contract.",
      ],
    },
  ],
  related: [
    { href: "/services/pharma-sop-software-21-cfr-part-11/", label: "Pharma SOP software", note: "The on-premise platform in detail." },
    { href: "/services/ai-systems-private-rag/", label: "AI systems & private RAG", note: "How air-gapped AI is engineered." },
    { href: "/compare/21-cfr-part-11-vs-eu-annex-11-sop-software/", label: "Part 11 vs Annex 11", note: "The regulations both models must serve." },
    { href: "/regions/uae/", label: "UAE hub", note: "Health-data residency in practice." },
  ],
};
