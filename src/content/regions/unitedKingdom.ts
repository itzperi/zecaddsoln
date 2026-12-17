import type { RegionHub } from "../types";

export const unitedKingdom: RegionHub = {
  slug: "united-kingdom",
  path: "/regions/united-kingdom/",
  name: "United Kingdom",
  countries: ["United Kingdom"],
  title: "UK Software & AI Agency for MHRA GxP Teams | Zecadd",
  description:
    "Software, private AI, voice agents and SEO/GEO for UK firms, designed for MHRA data integrity and UK GDPR, with London-morning calls. Book a discovery call.",
  h1: "UK software, AI and search engineering for MHRA and UK GDPR environments",
  lead:
    "Zecadd engineers custom software, private AI assistants, AI voice agents, SOP software for MHRA-regulated GxP teams, and SEO, AEO and GEO programmes for UK organisations. Designs follow the MHRA's 2018 data-integrity guidance, UK GDPR as amended by the Data (Use and Access) Act 2025, and PECR rules for calls.",
  blocks: [
    {
      id: "uk-custom-software",
      q: "How does Zecadd build custom software for UK companies under UK GDPR?",
      answer:
        "Zecadd builds custom software for UK companies by treating UK GDPR and the Data Protection Act 2018 as design inputs: a lawful basis recorded per data field, retention periods enforced in code, and subject access requests answerable from an admin screen rather than a manual search across systems.",
      body: [
        "The Data (Use and Access) Act 2025 received Royal Assent on 19 June 2025 and amends UK data law in stages, covering recognised legitimate interests, automated decision-making and a reasonable-and-proportionate standard for subject access searches. Zecadd records which provisions a UK system relies on, so a later commencement regulation prompts a planned review rather than a surprise. Public-sector and NHS-adjacent buyers frequently add Cyber Essentials expectations to procurement; Zecadd maps firewalls, secure configuration, user access control, malware protection and security update management to that scheme, leaving certification to the client's assessor. Hosting normally sits in a London cloud region, which keeps international-transfer questions short.",
      ],
    },
    {
      id: "uk-ai-voice-ico-pecr",
      q: "How do private AI and AI voice agents meet ICO expectations and PECR in the UK?",
      answer:
        "Private AI assistants and voice agents meet UK expectations when a data protection impact assessment comes first, personal data in prompts and transcripts has a lawful basis, and marketing calls respect the Privacy and Electronic Communications Regulations. Zecadd builds those requirements into British AI projects from the first sprint.",
      body: [
        "The Information Commissioner's Office publishes guidance on AI and data protection covering fairness, transparency, accuracy and individual rights, and Zecadd uses that guidance as the review list for UK assistants. A retrieval assistant answering staff questions from HR or customer files usually counts as high-risk processing, so the client's data protection officer signs off the DPIA before indexing begins. Under PECR, automated marketing calls need prior consent, and live marketing calls must respect the Telephone Preference Service register, which shapes how outbound agents are configured. Zecadd keeps British call recordings in a UK region by default and sets deletion schedules from the client's retention policy instead of telephony-vendor defaults.",
      ],
    },
    {
      id: "uk-mhra-data-integrity",
      q: "How does Zecadd's SOP platform support MHRA GxP data integrity expectations?",
      answer:
        "Zecadd's SOP platform supports the MHRA's GXP Data Integrity Guidance and Definitions, published in March 2018, by keeping SOP records attributable, legible, contemporaneous, original and accurate, the ALCOA principles that guidance builds on. Every signature, edit and training event in the platform is tied to one named user and a timestamp.",
      body: [
        "The MHRA guidance spans GMP, GCP, GLP, GDP and pharmacovigilance, so a British CRO and a British manufacturer read the same expectations from different angles; one controlled SOP lifecycle serves both. The guidance expects audit trails to be reviewed as part of routine data review and asks organisations to design systems that encourage compliance, which matches signing sequences that cannot be skipped. UK GMP retained the EU GMP guidelines after Brexit, including Annex 11 on computerised systems. For UK GLP test facilities, the MHRA now points to the OECD advisory document on data integrity, which takes precedence there. Validation and any inspection response remain with the UK licence holder.",
      ],
    },
    {
      id: "uk-seo-aeo-geo",
      q: "How does Zecadd approach SEO, AEO and GEO for UK B2B search?",
      answer:
        "Zecadd approaches SEO, AEO and GEO for UK B2B search by writing in British English, targeting google.co.uk results and AI answers returned to UK users, and building entity signals around official registries such as Companies House alongside the usual business directories.",
      body: [
        "British spelling changes the query itself: buyers search for organisation, optimisation and licence, and answer engines match passages against the wording of the question. Procurement vocabulary differs as well, with frameworks, tenders and suppliers appearing where American buyers write vendors and RFPs, so Zecadd builds page language from UK sources. Location signals cover London, Manchester, Edinburgh and the Oxford–Cambridge life-sciences arc where they fit the client. Zecadd tests AI answer visibility with prompts issued from UK locations, since ChatGPT, Perplexity and Google AI Overviews localise their recommendations. Organisation schema links a client's Companies House record where one exists, giving AI systems an official register to reconcile the entity against.",
      ],
    },
    {
      id: "uk-time-zones",
      q: "What working-hours overlap does a UK team get with Zecadd's IST engineering day?",
      answer:
        "A UK team gets a substantial same-day overlap with Zecadd's India Standard Time engineering day. IST (UTC+5:30) runs 5 hours 30 minutes ahead of Greenwich Mean Time in winter and 4 hours 30 minutes ahead of British Summer Time, so London mornings meet the Zecadd afternoon.",
      body: [
        "A 09:00–18:00 IST working day covers 03:30–12:30 London time during GMT and 04:30–13:30 during BST. British teams starting at 09:00 therefore share about three and a half hours in winter and four and a half in summer, enough for a daily stand-up, design reviews and live debugging inside UK office hours. A 09:00 GMT stand-up falls at 14:30 IST, and a 10:00 slot at 15:30 IST. Questions raised late in the London afternoon are answered at the start of the next London morning. Clocks change in the UK on the last Sundays of March and October, shifting every IST-side meeting by one hour, because India keeps a single offset all year.",
      ],
    },
  ],
  matrix: {
    caption: "United Kingdom: compliance and delivery matrix",
    head: ["Dimension", "United Kingdom requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "Medicines and Healthcare products Regulatory Agency (MHRA)", "SOP evidence organised for MHRA GMP and GCP inspections"],
      ["GMP / e-records rule", "UK GMP (retained EU GMP, including Annex 11); MHRA GXP Data Integrity Guidance (March 2018)", "ALCOA-aligned records, sequential signatures, hash-chained audit trail"],
      ["Privacy law", "UK GDPR and Data Protection Act 2018, amended by the Data (Use and Access) Act 2025", "Lawful basis per field, retention in code, subject access tooling"],
      ["Data residency", "No blanket localisation; restricted transfers need UK adequacy regulations or safeguards such as the IDTA", "London cloud region by default, or on-premise"],
      ["AI-specific rule", "ICO guidance on AI and data protection; PECR for automated and marketing calls", "DPIA before indexing; consent and TPS screening for voice agents"],
      ["Working-hours overlap", "GMT (UTC+0) in winter, BST (UTC+1) in summer", "3.5–4.5 shared hours daily; London-morning stand-ups"],
      ["Deployment architecture", "Cyber Essentials common in public-sector procurement", "Controls mapped to Cyber Essentials; air-gapped option for GxP sites"],
    ],
  },
  faqs: [
    {
      id: "uk-faq-annex-11-brexit",
      q: "Does Brexit change how Annex 11 applies to UK computerised systems?",
      a: "Brexit did not remove Annex 11 from UK practice. The UK GMP framework retained the EU GMP guidelines, including Annex 11 on computerised systems, so MHRA inspectors still expect risk management, validation, audit trails, security and electronic-signature controls on GxP systems. Differences may emerge over time because EU revisions, such as the July 2025 draft of a new Annex 11, do not automatically become UK requirements. Zecadd tracks both the UK position and the EU draft for British clients that supply the EU market, since a manufacturer exporting to Europe often needs to satisfy both inspectorates. In practice, a UK site's SOP system should be validated against the current UK text, with a documented assessment of any later EU changes it chooses to adopt.",
    },
    {
      id: "uk-faq-controller-processor",
      q: "Who is the controller when Zecadd builds a private AI assistant for a UK company?",
      a: "The UK company remains the controller when Zecadd builds a private AI assistant for it, because the company decides why and how the indexed personal data is processed. Zecadd acts as a processor whenever its engineers handle that personal data during the build, which requires a written contract meeting Article 28 of UK GDPR. Engineers working from outside the UK make any access a restricted transfer, so the parties rely on a safeguard such as the International Data Transfer Agreement, or avoid the transfer by building against synthetic or anonymised data and deploying inside the client's own environment. Zecadd prefers the second route for sensitive datasets. The controller keeps responsibility for the DPIA, transparency notices and responses to individuals exercising their rights.",
    },
    {
      id: "uk-faq-tps-voice-agents",
      q: "Can Zecadd's AI voice agents call TPS-registered numbers in the UK?",
      a: "Zecadd's AI voice agents should not make unsolicited marketing calls to TPS-registered numbers in the UK unless the person has specifically told the business it may call. PECR goes further for automated calls: recorded or automated marketing calls need the recipient's prior consent whatever their TPS status. Service calls, such as confirming an existing appointment or returning a customer's enquiry, are not marketing and follow different rules, although UK GDPR still governs the recording and transcript. Zecadd builds TPS screening, consent records and suppression lists into British outbound agents so every call has a documented basis. The Data (Use and Access) Act 2025 raises maximum PECR fines to UK GDPR levels, which makes those controls more important than before.",
    },
    {
      id: "uk-faq-cookies-analytics",
      q: "Does the Data (Use and Access) Act 2025 change cookie consent for UK analytics?",
      a: "The Data (Use and Access) Act 2025 relaxes consent for some low-risk cookies on UK websites, including certain analytics used only to improve a site, provided visitors receive clear information and a simple way to object. Each provision applies only once commenced, so Zecadd checks the current commencement status before changing a client's consent banner. For SEO, AEO and GEO reporting, the change matters because consent banners suppress a share of analytics data, which can understate organic and AI referral traffic. Zecadd configures UK analytics to respect whichever rule is in force, documents what is measured and what is not, and compares analytics against Google Search Console, which reports search clicks independently of cookies.",
    },
  ],
  sources: [
    { label: "MHRA: GXP Data Integrity Guidance and Definitions, Revision 1 (March 2018)", url: "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/687246/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf" },
    { label: "Data Protection Act 2018 (legislation.gov.uk)", url: "https://www.legislation.gov.uk/ukpga/2018/12/contents" },
    { label: "Data (Use and Access) Act 2025 (legislation.gov.uk)", url: "https://www.legislation.gov.uk/ukpga/2025/18/contents" },
    { label: "ICO: Guidance on AI and data protection", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/" },
    { label: "ICO: Guide to PECR", url: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/" },
  ],
};
