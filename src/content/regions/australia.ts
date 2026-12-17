import type { RegionHub } from "../types";

export const australia: RegionHub = {
  slug: "australia",
  path: "/regions/australia/",
  name: "Australia",
  countries: ["Australia"],
  title: "Australia Software & AI Agency for TGA and APPs | Zecadd",
  description:
    "Custom software, private AI under the Privacy Act and APPs, TGA PIC/S-aligned SOP software and SEO/GEO for Australian firms. Book a call in the AEST afternoon.",
  h1: "Software, AI and search engineering for Australian organisations under TGA and APP rules",
  lead:
    "Zecadd engineers custom software, private AI, AI voice agents, SOP software aligned with the TGA's adopted PIC/S Guide to GMP, and SEO, AEO and GEO for Australian organisations in Sydney, Melbourne and Brisbane. Designs follow the Privacy Act 1988 and the Australian Privacy Principles, with calls held in the AEST afternoon overlap.",
  blocks: [
    {
      id: "australia-custom-software",
      q: "How does Zecadd build custom software for Australian businesses in Sydney, Melbourne and Brisbane?",
      answer:
        "Zecadd builds custom software for Australian businesses by replacing processes that packaged platforms handle poorly, such as field-service scheduling, multi-site approvals and integrations with Xero or MYOB. Each design starts from APP 11, the Australian Privacy Principle requiring reasonable steps to protect personal information from misuse, loss and unauthorised access.",
      body: [
        "Australian clients frequently ask where their data will physically live, because APP 8 keeps an organisation accountable for how overseas recipients handle personal information it discloses. Zecadd therefore defaults to Australian cloud regions in Sydney or Melbourne and documents any component that runs elsewhere, including monitoring and email services. Interfaces follow Australian conventions for dates, GST-inclusive pricing and ABN fields where relevant. Accessibility targets reference WCAG 2.2 AA, which public-sector and university buyers commonly specify in tenders. Source code, infrastructure accounts and documentation remain in the Australian entity's name from the first commit, so procurement and IT security reviewers can verify ownership at any stage.",
      ],
    },
    {
      id: "australia-privacy-ai-voice",
      q: "Which Australian privacy and telemarketing rules shape private AI and AI voice agents?",
      answer:
        "Private AI and AI voice agents in Australia are shaped by the Privacy Act 1988 and its Australian Privacy Principles, the Privacy and Other Legislation Amendment Act 2024, and telemarketing rules including the Do Not Call Register Act 2006. Zecadd designs each system so those obligations are visible in its architecture, not only in policy documents.",
      body: [
        "From 10 December 2026, amended APP 1 requires organisations to explain in their privacy policies when computer programs use personal information to make decisions that significantly affect individuals. Zecadd keeps an inventory of every automated decision a client's AI system makes, which makes that disclosure straightforward to write. Outbound voice agents wash numbers against the Do Not Call Register where the call type requires it, respect permitted calling hours under the telemarketing industry standard and identify the calling business at the start of each call. Inbound agents tell callers they are speaking with an automated system. Recordings and transcripts stay in an Australian region unless the client approves otherwise in writing.",
      ],
      sources: [{ label: "Privacy and Other Legislation Amendment Act 2024 (Cth)", url: "https://www.legislation.gov.au/C2024A00128" }],
    },
    {
      id: "australia-tga-sop",
      q: "How does Zecadd's SOP platform align with TGA GMP and the PIC/S Guide PE009-17?",
      answer:
        "The Therapeutic Goods Administration gives the PIC/S Guide to GMP legal force through the Therapeutic Goods Act 1989, and TGA inspectors have applied version PE009-17 since 1 September 2025. Annex 11 on computerised systems applies, so Australian manufacturers need electronic SOP systems that are validated and kept in a validated state.",
      body: [
        "Zecadd's Pharma & CRO SOP Lifecycle Platform supplies the document-control features an Annex 11 assessment examines: role-based access, sequential electronic signatures carrying signer, time and meaning, a hash-chained audit trail and version-bound training records. Australian biotech companies and contract research organisations running early-phase trials often hold documents that overseas sponsors will audit, so one PIC/S-aligned record set reduces duplicated effort. The TGA's manufacturing principles adopt the PIC/S Guide except Annexes 4, 5 and 14, none of which concerns computerised document control. Validation planning, execution and approval stay with the manufacturer's quality unit, while Zecadd provides configuration records and deployment documentation.",
      ],
      sources: [{ label: "TGA: GMP requirements for medicinal products, PIC/S Guide to GMP PE009-17", url: "https://www.tga.gov.au/node/459103" }],
    },
    {
      id: "australia-seo-aeo-geo",
      q: "How does Zecadd approach SEO, AEO and GEO for Australian B2B and service brands?",
      answer:
        "Zecadd approaches SEO, AEO and GEO in Australia by building visibility on google.com.au, in Google Maps for each metropolitan service area, and inside AI assistants that Australian buyers use to shortlist suppliers. Content uses Australian spelling and terminology, because answer engines quote passages verbatim and local phrasing signals relevance.",
      body: [
        "Service businesses covering Sydney, Melbourne or Brisbane receive suburb-level service-area configuration in Google Business Profile rather than thin pages repeated for every suburb, which Google treats as doorway content. B2B brands receive entity work: consistent ABN-registered names across directories, industry association listings and Organization schema pointing to the official website. Zecadd's technical audits check that AI search crawlers can reach the site through Australian CDN and firewall configurations, which sometimes block unfamiliar user agents by default. Reporting uses Search Console data filtered to Australia, analytics conversions and repeated prompt sampling with Australian location context.",
      ],
    },
    {
      id: "australia-aest-delivery",
      q: "How does Zecadd coordinate across AEST, AEDT and India Standard Time?",
      answer:
        "Australian Eastern Standard Time (UTC+10) runs four and a half hours ahead of India Standard Time, where Zecadd's engineering day is based. A 09:00 to 18:00 IST day maps to 13:30 to 22:30 AEST, so Zecadd and east-coast teams share about three and a half hours each afternoon until 17:00.",
      body: [
        "Daylight saving changes the picture from October to April: Sydney and Melbourne move to AEDT (UTC+11), shrinking the overlap to roughly two and a half hours, while Brisbane stays on AEST all year. Zecadd plans recurring meetings for the early Australian afternoon and confirms the revised schedule before each daylight-saving switch, so no session is missed. Australian mornings become a review window, because work completed during the Indian day is ready when teams in Sydney, Melbourne or Brisbane start. Go-live windows, cutover weekends and user acceptance sessions are fixed in the project plan, with Zecadd's support hours for each Australian release agreed in advance.",
      ],
    },
  ],
  matrix: {
    caption: "Australia: regulators, data rules, working hours and how Zecadd delivers",
    head: ["Dimension", "Australia requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "Therapeutic Goods Administration (TGA)", "SOP platform controls mapped to the TGA-adopted PIC/S Guide"],
      ["GMP / e-records rule", "PIC/S Guide to GMP PE009-17, applied from 1 September 2025; Annex 11 computerised systems", "E-signatures, audit trail, access control, training records; manufacturer validates"],
      ["Privacy law", "Privacy Act 1988 and the Australian Privacy Principles", "APP 11 security controls and an APP 8 overseas-recipient register"],
      ["Data-residency position", "No general localisation rule; APP 8 accountability for overseas disclosure", "Sydney or Melbourne cloud regions by default; on-premise option"],
      ["AI-specific rule", "APP 1 automated decision-making transparency, from 10 December 2026", "Automated-decision inventory that feeds the privacy policy"],
      ["Working-hours overlap", "AEST (UTC+10); AEDT (UTC+11) October to April outside Queensland", "About 3.5 hours (AEST) or 2.5 hours (AEDT) each Australian afternoon"],
      ["Deployment architecture", "Hospital, biotech and government networks with strict egress rules", "Private cloud in Australian regions, or air-gapped on-premise"],
    ],
  },
  faqs: [
    {
      id: "australia-faq-tga-software",
      q: "Does the TGA require or approve a specific SOP software product?",
      a: "The TGA does not require or approve any specific SOP software product. Australian manufacturers choose their own document-management system, and TGA inspectors assess whether it meets the computerised-system expectations in Annex 11 of the PIC/S Guide to GMP, including validation, data integrity, access control and audit trails. Zecadd's SOP platform is built to supply those technical controls, but no vendor can claim TGA approval for software, and Zecadd makes no such claim. The manufacturer demonstrates suitability through its own validation evidence, risk assessment and procedures. Zecadd supports that work with configuration documentation, a description of audit-trail behaviour and help mapping approval roles, so the quality unit can write and execute protocols with fewer assumptions.",
    },
    {
      id: "australia-faq-adm",
      q: "What does the December 2026 automated decision-making change mean for an AI assistant?",
      a: "The change taking effect on 10 December 2026 requires organisations covered by the Privacy Act to describe, in their privacy policy, automated decisions that use personal information and could significantly affect an individual's rights or interests. An internal knowledge assistant that only helps staff find documents usually makes no such decision, but an AI agent that screens applicants, prioritises claims or approves refunds may. Zecadd classifies each AI feature during scoping as assistive or decision-making, and builds decision-making features with human review, logged reasons and plain explanations the privacy policy can reference. Australian organisations can then describe their systems accurately rather than guessing, which lowers the civil penalty exposure introduced by the 2024 reforms.",
    },
    {
      id: "australia-faq-outbound",
      q: "Can a Zecadd voice agent make outbound sales calls in Australia?",
      a: "A Zecadd voice agent can make outbound calls in Australia only within the rules for the call type. Telemarketing calls must respect the Do Not Call Register, permitted calling hours and identification requirements under the telemarketing industry standard, and consent obligations differ between existing customers and new prospects. Zecadd builds the technical safeguards: register washing before each campaign, calling-window enforcement by the recipient's state time zone, automatic identification of the business at the start of every call, and an immediate opt-out path that updates the CRM. The client's legal adviser confirms which calls are permitted and on what basis. Many Australian clients start with inbound agents, where obligations are lighter, and add outbound calling later.",
    },
    {
      id: "australia-faq-regions",
      q: "Where does Zecadd host private AI for Australian clients?",
      a: "Zecadd hosts private AI for Australian clients in the client's own cloud account, typically in a Sydney or Melbourne region offered by the chosen provider, or on servers in the client's data centre. Keeping the model, document index and conversation logs onshore simplifies APP 8 analysis, because no overseas recipient receives the personal information. Some monitoring, email or model-hosting services operate outside Australia by default, so Zecadd lists every external service in the deployment plan and reconfigures or replaces any that would move personal information offshore without approval. Open-weight models served locally avoid sending prompts to an overseas AI provider at all. GPU availability varies by region, so capacity is confirmed before the architecture is finalised.",
    },
  ],
  sources: [
    { label: "TGA: PIC/S Guide to GMP PE009-17 requirements for medicinal products", url: "https://www.tga.gov.au/node/459103" },
    { label: "Privacy Act 1988 (Cth), Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Privacy and Other Legislation Amendment Act 2024 (Cth)", url: "https://www.legislation.gov.au/C2024A00128" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
};
