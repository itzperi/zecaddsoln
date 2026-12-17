import type { RegionHub } from "../types";

export const uae: RegionHub = {
  slug: "uae",
  path: "/regions/uae/",
  name: "UAE",
  countries: ["United Arab Emirates"],
  title: "UAE Software & AI Agency for Regulated Teams | Zecadd",
  description:
    "Custom software, private AI, voice agents, SOP software and SEO, AEO and GEO for UAE teams, designed around the PDPL, DIFC and ADGM rules. Book a call today.",
  h1: "Software, AI and search engineering for UAE healthcare, pharma and enterprise teams",
  lead:
    "Zecadd builds custom software, private AI systems, AI voice agents, SOP software for pharmaceutical establishments and SEO, AEO and GEO programmes for organisations in the United Arab Emirates. Each architecture starts from where UAE law lets data live: onshore under federal law, or inside the DIFC and ADGM free-zone regimes.",
  blocks: [
    {
      id: "uae-custom-software",
      q: "How does Zecadd build custom software for companies operating in the UAE?",
      answer:
        "Zecadd builds custom software for UAE companies by first mapping which legal regime governs each dataset: the federal Personal Data Protection Law onshore, DIFC Data Protection Law No. 5 of 2020 in Dubai's financial centre, or the ADGM Data Protection Regulations 2021 in Abu Dhabi. Hosting, logging and access design follow that map.",
      body: [
        "A Dubai trading group often runs entities in more than one jurisdiction, so a single portal may hold mainland customer records and DIFC-regulated client files side by side. Zecadd separates those records at the database level, tags each with its governing regime, and routes retention and deletion rules accordingly. Customer-facing screens can ship with English and right-to-left Arabic layouts. Integrations target systems common in Emirati enterprises, such as ERP suites, WhatsApp Business messaging and local payment gateways, through their published APIs. Production hosting uses UAE cloud regions or the client's own data centre, so personal data stays in the Emirates unless a lawful transfer basis exists.",
      ],
    },
    {
      id: "uae-private-ai-voice",
      q: "How do private AI assistants and AI voice agents comply with UAE and DIFC data rules?",
      answer:
        "Private AI assistants and AI voice agents for UAE organisations must respect the federal PDPL, Federal Decree-Law No. 45 of 2021, and, inside the DIFC, Regulation 10 on autonomous and semi-autonomous systems, in force since 1 September 2023. Zecadd designs both kinds of system so prompts, documents and call transcripts stay within the UAE.",
      body: [
        "Regulation 10 places most duties on the deployer of an AI system, including notice to individuals and sometimes an Autonomous Systems Officer, so DIFC clients define those roles before launch. Onshore, the PDPL took effect on 2 January 2022, yet its executive regulations were still unpublished through 2025, which leaves procedural detail for counsel to confirm. Zecadd therefore hosts language models and retrieval indexes in UAE cloud regions or on premises, and keeps call recordings under the client's retention schedule. Arabic and English voice flows are planned where speech models meet the client's accuracy bar. Clinics need extra care, because a booking agent handles health information covered by a separate federal law.",
      ],
    },
    {
      id: "uae-pharma-sop",
      q: "How does Zecadd's SOP platform support pharmaceutical establishments under the Emirates Drug Establishment?",
      answer:
        "Pharmaceutical establishments in the UAE now answer primarily to the Emirates Drug Establishment, created by Federal Decree-Law No. 28 of 2023 and empowered by the medical products law, Federal Decree-Law No. 38 of 2024. Zecadd's SOP platform gives UAE manufacturers and distributors controlled electronic procedures, sequential signatures, audit trails and version-bound training.",
      body: [
        "The Ministry of Health and Prevention retains a federal role, and providers in Dubai and Abu Dhabi also deal with the Dubai Health Authority and the Department of Health Abu Dhabi. Many Emirati plants supply markets that inspect against 21 CFR Part 11 or PIC/S GMP, so Zecadd configures the platform to the strictest regime a site faces. Because the platform runs on premises, controlled procedures and training records never leave the facility, which simplifies questions under Federal Law No. 2 of 2019 on health-sector ICT. Validation remains the establishment's own responsibility, carried out under its quality system before go-live.",
      ],
    },
    {
      id: "uae-seo-geo",
      q: "How does Zecadd approach SEO, AEO and GEO for brands competing in Dubai and Abu Dhabi?",
      answer:
        "Zecadd approaches SEO, AEO and GEO in the UAE as a bilingual entity problem: buyers in Dubai and Abu Dhabi search in English and Arabic, ask AI assistants for shortlists, and check Google Business Profiles before calling. Pages, schema and profiles must describe the same company consistently in both languages.",
      body: [
        "Free-zone and mainland licences often carry different trade names, so Zecadd reconciles the legal name, the brand name and each emirate's address across the website, Google Business Profile, Bing Places and business directories before writing content. Hreflang annotations connect English and Arabic versions of each page, so Google serves the right language without treating translations as duplicates. Answer-first passages name the emirate, the free zone where relevant, and the licensed activity, because AI assistants answering neighbourhood-level questions favour sources that state location precisely. Visibility is tracked with repeated prompts in both languages, and every reported result carries a measured, observed or unknown label.",
      ],
    },
    {
      id: "uae-delivery",
      q: "How does Zecadd run projects for UAE clients across Indian and Gulf time zones?",
      answer:
        "Zecadd runs UAE projects from an engineering day on Indian Standard Time (UTC+5:30), which sits 90 minutes ahead of Gulf Standard Time (UTC+4). A 09:00 to 18:00 working day in Dubai maps to 10:30 to 19:30 IST, leaving roughly seven and a half shared working hours every weekday.",
      body: [
        "The federal government's Monday-to-Friday week, with a shorter Friday, adopted on 1 January 2022, lines up closely with Zecadd's own week, so release reviews rarely need weekend slots. Most Emirati engagements run through video reviews, repositories inside the client's cloud tenancy, and deployment to UAE-region infrastructure the client controls. When a project requires on-site work in a regulated facility, such as installing an air-gapped SOP server in a Jebel Ali or Abu Dhabi plant, travel is agreed in the project plan rather than assumed. Short flights between Indian cities and the Emirates make planned visits practical when a validation or go-live step needs engineers present.",
      ],
    },
  ],
  matrix: {
    caption: "UAE compliance and delivery matrix",
    head: ["Dimension", "UAE requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "Emirates Drug Establishment (Federal Decree-Law No. 28 of 2023); MOHAP keeps a federal role; DHA and DoH for providers", "SOP workflows mapped to the establishment's own quality system"],
      ["GMP / e-records rule", "Medical products law, Federal Decree-Law No. 38 of 2024; export sites often inspected against PIC/S GMP or 21 CFR Part 11", "Platform configured to the strictest regime a site faces; customer validates"],
      ["Privacy law", "Federal PDPL (Decree-Law No. 45 of 2021); DIFC Law No. 5 of 2020; ADGM Data Protection Regulations 2021", "Records tagged by governing regime, with retention and access rules per regime"],
      ["Data-residency position", "Federal Law No. 2 of 2019 restricts storing or processing health data outside the UAE, subject to ministerial exceptions", "UAE cloud regions or on-premise hosting for health and SOP data"],
      ["AI-specific rule", "DIFC Data Protection Regulation 10 on autonomous and semi-autonomous systems, in force since 1 September 2023", "Deployer notices, decision logging and human review designed in"],
      ["Working-hours overlap", "Gulf Standard Time (UTC+4); 09:00–18:00 GST equals 10:30–19:30 IST", "About 7.5 shared hours each weekday"],
      ["Deployment architecture", "Mainland, free-zone or isolated facility, depending on the regime", "Private cloud in a UAE region, client data centre, or air-gapped SOP server"],
    ],
  },
  faqs: [
    {
      id: "uae-faq-health-data",
      q: "Can a UAE clinic's AI voice agent keep call recordings on servers outside the UAE?",
      a: "A UAE clinic's AI voice agent should keep recordings and transcripts inside the country by default, because Federal Law No. 2 of 2019 on ICT in health fields restricts storing, processing or transferring health data linked to UAE health services abroad. A ministerial resolution lists limited exceptions, and each one needs legal confirmation before use. Zecadd therefore deploys clinic voice agents with speech processing, language models and storage in UAE cloud regions or on the clinic's own servers. Appointment details, symptoms mentioned on a call and patient identifiers are treated as health data from the first design session. Retention follows the clinic's medical-records policy, and access logs show which staff member opened each recording, which helps when the Dubai Health Authority or the Department of Health Abu Dhabi asks how patient information is handled.",
    },
    {
      id: "uae-faq-difc-onshore",
      q: "Does a DIFC company follow the federal PDPL or the DIFC Data Protection Law?",
      a: "A company licensed in the Dubai International Financial Centre follows DIFC Data Protection Law No. 5 of 2020 for its DIFC operations, because the federal PDPL excludes free zones that have their own data-protection legislation. ADGM entities in Abu Dhabi follow the ADGM Data Protection Regulations 2021 in the same way. Groups with mainland and free-zone entities often fall under two regimes at once. Zecadd handles that split in software by recording the legal entity behind every dataset, applying the matching retention, breach-notification and transfer rules, and keeping audit logs per regime. DIFC deployments that use AI also consider Regulation 10, which adds notice and governance duties for autonomous systems. Final classification of each entity belongs with the client's legal adviser, and Zecadd implements whatever structure counsel confirms.",
    },
    {
      id: "uae-faq-ede",
      q: "Who regulates pharmaceutical quality documentation in the UAE after the Emirates Drug Establishment was created?",
      a: "The Emirates Drug Establishment is now the lead federal regulator for medical products in the UAE. Federal Decree-Law No. 28 of 2023 created the establishment, and Federal Decree-Law No. 38 of 2024 on medical products, the pharmacy profession and pharmaceutical establishments replaced the earlier 2019 pharmaceutical law. The Ministry of Health and Prevention still holds a federal role, so manufacturers should confirm which authority handles each licence, inspection or variation. For SOP documentation, the practical requirement stays constant: controlled procedures, traceable approvals, trained staff and records an inspector can follow. Zecadd's SOP platform provides those controls on the manufacturer's own servers, while the establishment's quality unit owns validation. Zecadd tracks implementing decisions from the Emirates Drug Establishment and updates configuration guidance when new requirements are published.",
    },
    {
      id: "uae-faq-bilingual",
      q: "Can Zecadd build bilingual Arabic and English systems for UAE users?",
      a: "Zecadd builds bilingual Arabic and English systems for UAE users by designing for right-to-left layouts from the start rather than mirroring an English interface at the end. Text direction, number formats, date formats and form validation are handled per language, and translators work from a managed string file so wording stays consistent across screens, emails and PDFs. Customer-facing portals, booking flows and public websites are the usual candidates for full Arabic support, while internal operations tools frequently stay English-first. On public websites, Zecadd adds hreflang annotations and separate Arabic URLs, which lets Google and AI assistants serve the correct language to each searcher. Voice agents follow the same principle, with Arabic speech enabled only after recognition accuracy is tested on real Emirati call samples.",
    },
  ],
  sources: [
    { label: "Emirates Drug Establishment (official site)", url: "https://www.ede.gov.ae/" },
    { label: "Dubai Health Authority (official site)", url: "https://www.dha.gov.ae/" },
    { label: "UAE Government portal: data protection laws (PDPL, DIFC, ADGM)", url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
    { label: "UAE Government portal: ICT in the health sector (Federal Law No. 2 of 2019)", url: "https://u.ae/en/about-the-uae/digital-uae/whole-of-government-approach/digital-health/ict-in-the-health-sector" },
    { label: "21 CFR Part 11, eCFR", url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" },
  ],
};
