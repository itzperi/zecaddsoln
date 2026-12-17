import type { RegionHub } from "../types";

export const india: RegionHub = {
  slug: "india",
  path: "/regions/india/",
  name: "India",
  countries: ["India"],
  title: "Software Agency in India for AI, Pharma & SEO | Zecadd",
  description:
    "Custom software, private AI, Revised Schedule M SOP software and SEO, AEO and GEO for Indian firms, built for the DPDP Act on IST hours. Book a discovery call.",
  h1: "Software, AI, Schedule M SOP and search engineering for Indian companies",
  lead:
    "Zecadd builds custom software, private AI systems, AI voice agents, SOP software for Revised Schedule M and export GMP, and SEO, AEO and GEO programmes for Indian companies. India is Zecadd's home market: engineering runs on Indian Standard Time, and published client work includes businesses in Chennai and Coimbatore.",
  blocks: [
    {
      id: "india-custom-software",
      q: "What custom software does Zecadd build for Indian manufacturers, exporters and enterprises?",
      answer:
        "Zecadd builds custom software for Indian companies whose operations outgrow spreadsheets and generic ERP screens: production and dispatch tracking for Tiruppur and Coimbatore textile exporters, compliance portals for Hyderabad and Mumbai pharma units, and internal tools for Chennai and Bengaluru service firms. Each system follows the company's actual process.",
      body: [
        "Indian businesses frequently keep Tally or a mid-market ERP for accounts while the operational workflow lives in Excel files and WhatsApp groups. Zecadd connects to the accounting system rather than replacing it, then builds the missing layer: order status, approvals, quality records and dashboards an owner can check from a phone. GST invoice data, e-way bill references and buyer-specific export documents become structured fields instead of attachments. Shop-floor screens can carry Tamil, Hindi or other regional-language labels beside English. Production hosting uses Indian cloud regions or on-premise servers, which keeps personal data inside India and simplifies duties under the Digital Personal Data Protection Act.",
      ],
    },
    {
      id: "india-ai-dpdp",
      q: "How do private AI assistants and voice agents fit India's DPDP Act and DPDP Rules 2025?",
      answer:
        "Private AI assistants and AI voice agents in India must follow the Digital Personal Data Protection Act, 2023, and the DPDP Rules notified in November 2025. The rules phase in over about 18 months, with core notice and consent obligations due by May 2027, so Indian systems built now should already meet them.",
      body: [
        "Zecadd designs consent capture into voice agents from the first call flow: the agent says it is automated, explains why it records details, and logs consent with a timestamp. Retrieval assistants index only documents the company may use, and role filters stop staff from reaching personal data outside their duties. Erasure requests propagate to transcripts and search indexes, not just the primary database, a gap common in Indian deployments. Callers across India often switch between English and Hindi or Tamil mid-sentence, so Zecadd tests speech recognition on real call samples before launch. Hosting in Mumbai or Hyderabad cloud regions avoids uncertainty if the central government later restricts transfers to particular countries.",
      ],
    },
    {
      id: "india-schedule-m",
      q: "How does Zecadd's SOP platform help Indian pharma plants meet Revised Schedule M and export GMP?",
      answer:
        "Revised Schedule M, notified by the Ministry of Health and Family Welfare as G.S.R. 922(E) on 28 December 2023, raised Indian GMP towards WHO-GMP and PIC/S expectations. Zecadd's SOP platform gives Indian plants controlled electronic SOPs, sequential approvals, tamper-evident audit trails and version-bound training records that inspectors can review.",
      body: [
        "Larger manufacturers had to comply first, while micro, small and medium units received an extension to 31 December 2025, and CDSCO directed state regulators to inspect those units from January 2026. Plants exporting to the United States also face FDA inspections against 21 CFR Part 11, and WHO-GMP audits for other markets, so one electronic system must satisfy several inspectorates. Zecadd's platform runs on the plant's own servers, which suits sites where shop-floor internet access is restricted. Quality heads in Hyderabad, Ahmedabad, Baddi or Visakhapatnam keep validation under their own quality system, while Zecadd supplies the technical controls and installation support.",
      ],
    },
    {
      id: "india-seo-geo",
      q: "How does Zecadd run SEO, AEO and GEO for Indian businesses and exporters?",
      answer:
        "Zecadd runs SEO, AEO and GEO for Indian businesses on two fronts: city-level visibility in Google Maps and AI answers, and international visibility for exporters whose buyers search from other countries. Zecadd's published Tamil Nadu work includes a Coimbatore caterer in Google's local results and a Chennai restaurant's Google Places profile.",
      body: [
        "Local programmes focus on Google Business Profile accuracy, steady review flow and consistent listings across Justdial, IndiaMART and industry directories, because buyers often check more than one source before calling. Exporter programmes focus on English product and capability pages written for overseas procurement teams, with schema and llms.txt files that help AI assistants recommend a supplier by product, certification and city. Many Indian websites load slowly on mobile networks, so Zecadd treats Core Web Vitals as a ranking and conversion issue. Results come from Search Console and analytics data, and the case studies page shows the Tamil Nadu captures exactly as observed.",
      ],
    },
    {
      id: "india-delivery",
      q: "How do Indian clients work with Zecadd day to day?",
      answer:
        "Indian clients work with Zecadd on the same clock: engineering runs on Indian Standard Time (UTC+5:30), so reviews, stand-ups and urgent fixes happen inside the client's normal business day. In-person workshops or site visits within India can be scoped into the project plan when a step needs engineers on site.",
      body: [
        "Shared hours remove the main friction of offshore delivery, so Indian projects run short feedback loops: a plant manager in Coimbatore can review a screen in the morning and see the change that afternoon. Zecadd keeps the repository and cloud accounts in the client's name, and Indian infrastructure such as Mumbai or Hyderabad cloud regions hosts production unless the client chooses otherwise. Documentation is written in plain English, with shop-floor guides kept short enough to print beside a machine. Air-gapped installations at pharma sites follow the plant's gate-pass, IT and quality procedures, which Zecadd agrees with the site before arrival.",
      ],
    },
  ],
  matrix: {
    caption: "India compliance and delivery matrix",
    head: ["Dimension", "India requirement", "How Zecadd delivers"],
    rows: [
      ["Pharma regulator", "Central Drugs Standard Control Organisation (CDSCO) with state licensing authorities, under the Drugs and Cosmetics Act, 1940", "SOP workflows aligned to the plant's licence and inspection pattern"],
      ["GMP / e-records rule", "Revised Schedule M (G.S.R. 922(E), 28 December 2023); WHO-GMP; 21 CFR Part 11 for US-export plants", "One platform configured for every inspectorate a plant faces; plant validates"],
      ["Privacy law", "Digital Personal Data Protection Act, 2023; DPDP Rules notified November 2025, phased to May 2027", "Consent logging, purpose limits and erasure across every data store"],
      ["Data-residency position", "No general localisation under the DPDP Act; the central government may restrict transfers to notified countries; sector rules such as RBI payment-data storage apply", "Indian cloud regions or plant servers by default"],
      ["AI-specific rule", "No AI-specific statute; DPDP consent and purpose rules govern personal data in AI processing", "Role-filtered retrieval, consent capture in voice flows, audit logs"],
      ["Working-hours overlap", "Indian Standard Time (UTC+5:30)", "Full business-day overlap; same-day review cycles"],
      ["Deployment architecture", "Indian cloud region, on-premise plant server, or isolated QA network", "Client-owned accounts; air-gapped SOP servers for pharma sites"],
    ],
  },
  faqs: [
    {
      id: "india-faq-schedule-m-msme",
      q: "Is Revised Schedule M compliance now required for small pharma units in India?",
      a: "Revised Schedule M compliance is now expected from small and medium pharma units in India. The Ministry of Health and Family Welfare notified the revised schedule on 28 December 2023, larger manufacturers had to comply first, and micro, small and medium units that applied with an upgrade plan received an extension to 31 December 2025. CDSCO then directed state regulators to plan inspections from January 2026. For document control, the revised schedule expects a functioning pharmaceutical quality system with controlled procedures, change control and trained staff. Zecadd's SOP platform helps units that still run paper SOPs move to controlled electronic procedures with sequential approvals, version-bound training and an audit trail. Units should confirm their individual status with CDSCO or their state licensing authority, because extension conditions varied by application.",
    },
    {
      id: "india-faq-dpdp-localisation",
      q: "Does India's DPDP Act require personal data to stay inside India?",
      a: "India's Digital Personal Data Protection Act, 2023, does not impose a blanket requirement to keep personal data inside India. Section 16 instead lets the central government restrict transfers to countries it notifies, while sector regulators can set stricter rules, such as the Reserve Bank of India's requirement that payment-system data be stored in India. Zecadd's default for Indian clients is still to host production systems, AI indexes and call recordings in Indian cloud regions or on the client's own servers. That choice removes uncertainty if restrictions are notified later and keeps response times low for Indian users. Where a client needs a global platform, Zecadd documents which personal data leaves India, why it leaves, and which DPDP Rules obligations apply, so the data protection team can approve the design.",
    },
    {
      id: "india-faq-multi-inspectorate",
      q: "Can one electronic SOP system satisfy CDSCO, WHO-GMP and US FDA inspections together?",
      a: "One electronic SOP system can support CDSCO, WHO-GMP and US FDA inspections together when it is configured to the strictest requirement among them and validated by the plant. Indian export plants commonly face all three: state and central inspectors under Revised Schedule M, WHO-GMP audits for tender and export markets, and FDA inspections that examine electronic records against 21 CFR Part 11. Zecadd's SOP platform provides sequential electronic signatures showing signer, date, time and meaning, a hash-chained audit trail, role-based access and training records tied to exact SOP versions. Those controls answer the questions each inspectorate asks about procedures and records. The plant's quality unit writes and executes the validation, and Zecadd supports it with configuration evidence and installation records for each site.",
    },
    {
      id: "india-faq-textile-exporters",
      q: "What software does Zecadd build for textile and garment exporters in Tiruppur and Coimbatore?",
      a: "Zecadd builds order-tracking, production-planning and compliance software for textile and garment exporters in Tiruppur and Coimbatore, where a single buyer order can pass through knitting, dyeing, printing, stitching and packing units owned by different companies. Typical systems give merchandisers one screen per order showing style, quantity, stage, delays and buyer deadlines, updated from the units by phone instead of by calls and spreadsheets. Buyer compliance documents, test reports and audit findings attach to the order they belong to, which speeds up responses to European and American brand audits. Integration with the exporter's accounting package carries invoices and shipment data without retyping. Zecadd also helps exporters present capabilities clearly on English websites, so overseas sourcing teams and AI assistants find the right product categories, certifications and capacity.",
    },
  ],
  sources: [
    { label: "Central Drugs Standard Control Organisation (CDSCO)", url: "https://cdsco.gov.in/opencms/opencms/en/Home/" },
    { label: "PIB: Digital Personal Data Protection Rules, 2025 (November 2025)", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf" },
    { label: "MeitY: Data protection framework", url: "https://www.meity.gov.in/data-protection-framework" },
    { label: "WHO: Good manufacturing practices standards", url: "https://www.who.int/teams/health-product-and-policy-standards/standards-and-specifications/gmp" },
    { label: "21 CFR Part 11, eCFR", url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11" },
  ],
};
