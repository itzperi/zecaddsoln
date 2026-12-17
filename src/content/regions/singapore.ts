import type { RegionHub } from "../types";

export const singapore: RegionHub = {
  slug: "singapore",
  path: "/regions/singapore/",
  name: "Singapore",
  countries: ["Singapore"],
  title: "Singapore Software & AI Agency for APAC Teams | Zecadd",
  description:
    "Custom software, PDPA-aware private AI, voice agents, HSA-ready SOP software and SEO, AEO and GEO for Singapore and APAC teams. Book a discovery call today.",
  h1: "Software, private AI and search engineering for Singapore and APAC headquarters",
  lead:
    "Zecadd builds custom software, private AI systems, AI voice agents, SOP software for HSA-regulated manufacturers and SEO, AEO and GEO programmes for organisations in Singapore. Designs follow the PDPA 2012, PDPC guidance on AI systems and PIC/S-aligned GMP expectations, with regional rollouts planned from Singapore across Southeast Asia.",
  blocks: [
    {
      id: "sg-custom-software",
      q: "What custom software does Zecadd build for Singapore companies and APAC regional headquarters?",
      answer:
        "Zecadd builds custom software for Singapore companies that run regional operations from the city: multi-country portals, approval workflows spanning several subsidiaries, and backends that consolidate data from Malaysia, Indonesia, Vietnam and beyond. Each design records which country's data rules apply to each record before the first database table exists.",
      body: [
        "Singapore headquarters typically coordinate entities that follow their own privacy statutes, currencies and tax rules, so a regional system has to localise behaviour without splitting into separate codebases. Zecadd models country, legal entity and data classification as first-class fields, which lets one application apply different retention periods or approval chains per market. Hosting usually sits in a Singapore cloud region, close to regional users and familiar to auditors. Integrations commonly include SAP or NetSuite finance systems, the InvoiceNow e-invoicing network, and Singpass-based identity where a citizen-facing service requires it. Zecadd documents each integration so Singapore IT teams can maintain it after handover.",
      ],
    },
    {
      id: "sg-ai-pdpa",
      q: "How do Singapore's PDPA and PDPC AI guidelines shape private AI assistants and voice agents?",
      answer:
        "Singapore's Personal Data Protection Act 2012 governs personal data in AI systems, and the PDPC's Advisory Guidelines on Use of Personal Data in AI Recommendation and Decision Systems, issued on 1 March 2024, explain how consent, notification and accountability apply. Zecadd designs Singapore AI assistants and voice agents against both.",
      body: [
        "The guidelines describe third-party developers that process personal data for a client as potential data intermediaries, which matches Zecadd's role: the client stays accountable, while Zecadd protects the data it handles under contract. Retrieval assistants carry role filters and audit logs, so the organisation can explain which documents informed an answer. IMDA's Model AI Governance Framework for Generative AI, finalised on 30 May 2024, adds expectations on accountability, content provenance and incident reporting that Zecadd reflects in logging and review design. Outbound voice agents must also respect the PDPA's Do Not Call provisions, so Singapore numbers are checked against the DNC Registry before any marketing call.",
      ],
    },
    {
      id: "sg-pharma-sop",
      q: "How does Zecadd's SOP platform support HSA-regulated manufacturers in Singapore?",
      answer:
        "Singapore's Health Sciences Authority participates in the Pharmaceutical Inspection Co-operation Scheme (PIC/S), so GMP inspections of Singapore manufacturers follow the PIC/S Guide to GMP, including Annex 11 on computerised systems. Zecadd's SOP platform supplies the electronic signature, audit trail and training controls that Annex 11 inspections examine.",
      body: [
        "Biologics and active-ingredient plants in Tuas and other Singapore sites often supply the United States and Europe as well, bringing 21 CFR Part 11 and EU expectations into the same document system. Zecadd configures sequential approvals, signature meaning and retention for the most demanding market a site supplies. The platform runs on the manufacturer's own servers, keeping controlled procedures inside facilities where network segmentation is a site security requirement. HSA expects computerised systems to be validated, so the manufacturer's quality unit owns the validation plan and approval, with Zecadd supporting installation, configuration evidence and supplier assessment questions under the PIC/S framework.",
      ],
    },
    {
      id: "sg-seo-geo",
      q: "How does Zecadd plan SEO, AEO and GEO for Singapore B2B brands selling across APAC?",
      answer:
        "Zecadd plans SEO, AEO and GEO for Singapore B2B brands around one regional question: whether a single English site should rank across Southeast Asia, or whether Malaysia, Indonesia and Vietnam need localised sections. AI assistants increasingly answer regional vendor questions, so entity data must state where the company actually operates.",
      body: [
        "For many Singapore B2B firms, one English domain with country sections and correct hreflang annotations keeps authority more concentrated than separate thin sites. Each country section needs genuinely local substance, such as regulatory context or delivery terms, rather than translated copies of the Singapore page. Organisation schema names the registered Singapore entity, and its UEN where the company chooses to publish it, with regional subsidiaries as separate linked entities. Answer-first passages target the vendor-selection prompts APAC procurement teams put to AI assistants, naming services, industries and countries served. Zecadd tracks visibility in Google Singapore and in repeated AI prompts, labelling each result as measured, observed or unknown.",
      ],
    },
    {
      id: "sg-delivery",
      q: "How does Zecadd collaborate with Singapore teams across IST and SGT?",
      answer:
        "Zecadd collaborates with Singapore teams from an engineering day on Indian Standard Time (UTC+5:30), two and a half hours behind Singapore Standard Time (UTC+8). A Singapore working day from 09:00 to 18:00 SGT overlaps with 09:00 to 15:30 IST, giving about six and a half shared hours each weekday.",
      body: [
        "Early Singapore stand-ups fall before Zecadd's day begins, so most projects schedule live reviews from 11:30 SGT onwards, with written updates waiting in the shared tracker each morning. Regional rollouts often extend to Kuala Lumpur, which shares Singapore's clock, and to Jakarta and Ho Chi Minh City, which run one hour behind it. Engagements run through video reviews, shared repositories and deployment to the client's Singapore cloud tenancy. When an on-site step is required, such as installing an air-gapped SOP server at a manufacturing facility, Zecadd schedules the visit in the project plan. Contracts state data-handling duties explicitly, which supports the client's PDPA accountability for service providers.",
      ],
    },
  ],
  matrix: {
    caption: "Singapore compliance and delivery matrix",
    head: ["Dimension", "Singapore requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "Health Sciences Authority (HSA), a PIC/S participating authority", "SOP workflows mapped to the manufacturer's quality system"],
      ["GMP / e-records rule", "PIC/S Guide to GMP (PE 009) including Annex 11; Part 11 and EU rules for export sites", "Platform configured for the most demanding supplied market; manufacturer validates"],
      ["Privacy law", "Personal Data Protection Act 2012, including Do Not Call provisions", "Consent, notification and DNC checks built into data and call flows"],
      ["Data-residency position", "No general localisation; the transfer limitation obligation requires comparable protection for overseas transfers", "Singapore cloud region by default; transfers documented when needed"],
      ["AI-specific rule", "PDPC AI Advisory Guidelines (1 March 2024); IMDA Model AI Governance Framework for Generative AI (30 May 2024), both non-binding guidance", "Role-filtered retrieval, provenance logs and human review points"],
      ["Working-hours overlap", "Singapore Standard Time (UTC+8); 09:00–18:00 SGT equals 06:30–15:30 IST", "About 6.5 shared hours; live reviews from 11:30 SGT"],
      ["Deployment architecture", "Singapore cloud tenancy, on-premise plant, or segmented manufacturing network", "Client-owned accounts; air-gapped SOP servers for GMP sites"],
    ],
  },
  faqs: [
    {
      id: "sg-faq-overseas-hosting",
      q: "Does the PDPA allow Singapore companies to host AI systems outside Singapore?",
      a: "The PDPA allows Singapore companies to host AI systems outside Singapore, provided overseas transfers meet the transfer limitation obligation: the receiving organisation must protect the data to a standard comparable with the PDPA, usually through contracts or binding corporate rules. Sector regulators can add stricter expectations, so financial institutions and healthcare providers should check their own guidance first. Zecadd's default for Singapore clients is still a Singapore cloud region, because local hosting shortens response times for regional users and simplifies audit questions. When a client prefers a regional or global deployment, Zecadd documents which personal data moves, where it is processed and which contractual safeguards apply. Prompts, retrieved documents and conversation logs are treated as personal data whenever they can identify an individual, which is often the case.",
    },
    {
      id: "sg-faq-ai-frameworks",
      q: "Are Singapore's AI governance frameworks mandatory for private AI assistants?",
      a: "Singapore's AI governance frameworks are largely voluntary, but the PDPA underneath them is binding law. The PDPC's March 2024 Advisory Guidelines explain how existing PDPA obligations apply when personal data trains or feeds AI recommendation and decision systems, and IMDA's May 2024 Model AI Governance Framework for Generative AI sets out good practice across nine dimensions, including accountability and content provenance. Regulators and enterprise buyers increasingly use these documents as the benchmark during procurement and incident reviews. Zecadd therefore treats them as design inputs for Singapore AI assistants: documenting data sources, logging which passages informed each answer, defining human review points and preparing an incident-response path. That approach lets a client answer a regulator's or customer's questions with evidence rather than assurances.",
    },
    {
      id: "sg-faq-dnc",
      q: "Can an AI voice agent make marketing calls to Singapore phone numbers?",
      a: "An AI voice agent can make marketing calls to Singapore phone numbers only after checking each number against the Do Not Call Registry, unless the recipient has given clear and unambiguous consent to receive such calls. The Do Not Call provisions of the PDPA apply to voice calls, text messages and faxes sent to Singapore numbers for marketing purposes. Zecadd builds outbound voice agents for Singapore with a registry check before dialling, a consent record for each contact, clear identification of the calling organisation, and an opt-out path on every call. Service calls, such as appointment reminders for existing customers, follow different rules, and Zecadd separates those flows in software. Call recordings and transcripts remain personal data under the main PDPA obligations.",
    },
    {
      id: "sg-faq-hsa-validation",
      q: "Does an electronic SOP system need validation before an HSA GMP inspection?",
      a: "An electronic SOP system used for GMP activities in Singapore should be validated before an HSA inspection relies on it, because the PIC/S Guide to GMP, which HSA applies, requires computerised systems to be validated according to their intended use and risk. Annex 11 also expects documented supplier assessment, controlled changes and periodic evaluation. Zecadd's SOP platform supports that work with configuration records, installation evidence and answers to supplier questionnaires. The manufacturer's quality unit writes the validation plan, executes it and approves the result, then maintains the validated state through its own change control. Singapore sites that also export to the United States typically extend the same validation to cover 21 CFR Part 11 expectations for electronic records and signatures.",
    },
  ],
  sources: [
    { label: "Health Sciences Authority (HSA)", url: "https://www.hsa.gov.sg/" },
    { label: "PIC/S participating authorities", url: "https://picscheme.org/en/members" },
    { label: "Personal Data Protection Act 2012, Singapore Statutes Online", url: "https://sso.agc.gov.sg/Act/PDPA2012" },
    { label: "PDPC Advisory Guidelines on Use of Personal Data in AI Recommendation and Decision Systems (1 March 2024)", url: "https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/advisory-guidelines-on-the-use-of-personal-data-in-ai-recommendation-and-decision-systems.pdf" },
    { label: "Model AI Governance Framework for Generative AI (30 May 2024)", url: "https://aiverifyfoundation.sg/resources/mgf-gen-ai/" },
  ],
};
