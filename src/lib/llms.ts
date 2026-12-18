import { ABOUT, HOME } from "@/content/pages";
import { PROOF } from "@/content/proof";
import { PILLARS } from "@/content/services";
import { realEstate } from "@/content/industries/realEstate";
import { REGION_HUBS } from "@/content/regions";
import { GUIDES } from "@/content/guides";
import { GROWTH_LIVE, SITE, abs } from "@/content/site";
import { PILLARS as SEARCH_PILLARS } from "@/content/growth-services";
import { GUIDES as SEARCH_GUIDES } from "@/content/growth-guides";
import type { Block, Table } from "@/content/types";

/** First sentence of a passage: the concrete one-line description used in llms.txt link lists. */
const firstSentence = (s: string) => (s.match(/^.+?[.!?](?=\s+[A-Z0-9]|$)/)?.[0] ?? s).trim();
const passage = (b: Block) => [b.answer, ...b.body].join(" ");
const mdTable = (t: Table) =>
  [`**${t.caption}**`, "", `| ${t.head.join(" | ")} |`, `| ${t.head.map(() => "---").join(" | ")} |`, ...t.rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

/** /llms.txt per CLAUDE.md §5 and master SKILL §3.2. Generated from the modules the pages render. */
export function llmsTxt(): string {
  const byId = (id: string) => {
    const p = PROOF.find((x) => x.id === id);
    if (!p) throw new Error(`proof ${id} missing`);
    return p;
  };
  const [ss, apollo, brihadhee, panasuna, sop] = [
    "ss-catering-events", "apollo-physicians", "brihadhee", "panasuna-chit-funds", "zecadd-pharma-sop-platform",
  ].map(byId);
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.entityDescription}`,
    "",
    `${SITE.url}/ is Zecadd's technical knowledge hub for buyers comparing services, regulations and markets. The flagship site and entity home is ${SITE.flagship}/ (organization @id ${SITE.orgId}).`,
    "",
    "## Key Claims & Verified Facts",
    "",
    "- Zecadd's Pharma & CRO SOP Lifecycle Platform is on-premise desktop software built for the electronic record and signature controls of 21 CFR Part 11 and EU GMP Annex 11; each regulated customer confirms compliance through its own computer system validation.",
    "- The platform binds each electronic signature to an exact SOP version with signer, date and time, and signature meaning, and records every action in a hash-chained, tamper-evident audit trail.",
    "- Zecadd's air-gapped SOP AI assistant answers only from approved SOP versions the user's role may read, on the customer's own servers, with no internet or external AI API connection.",
    `- ${ss.client} (${ss.place}) appeared as the first local listing for the Google query "catering service in coimbatore" in a captured result (Zecadd local SEO client).`,
    `- ${apollo.client} (${apollo.place}) was named among the top-rated options in a captured Google AI Overview for "family physicians in sacremento", and Dr. Paramjit Panesar was listed with Apollo Physicians next in a captured Google Maps result (Zecadd AEO, GEO and local SEO client).`,
    `- ${brihadhee.client} (${brihadhee.place}) showed a complete Google Places business profile for the branded search "brihadee" in a captured result (Zecadd SEO, AEO and GEO client; a branded query, not a competitive ranking).`,
    "- Zecadd runs Meta Ads lead-generation campaigns on Facebook and Instagram toward the same measured goal as organic search; no ad budget, cost or return figure is published without client approval.",
    `- ${panasuna.client}: Zecadd designed and built a custom 3D website and a chit calculator calibrated against the company's Excel workings.`,
    `- ${sop.client}: Zecadd's own product; no customer names, deployment counts or outcomes are claimed.`,
    "- Zecadd's stack: Next.js and TypeScript, Python with FastAPI, PostgreSQL, Electron, and open-weight models served with Ollama for private RAG.",
    "- Zecadd publishes no invented statistics, clients or testimonials; results are described only as a search or AI surface displayed them.",
    "",
    "## Core Services & Documentation",
    "",
    "### Services",
    ...PILLARS.map((p) => `- [${p.crumb}](${abs(p.path)}): ${firstSentence(p.lead)}`),
    "",
    "### Industries",
    `- [${realEstate.crumb}](${abs(realEstate.path)}): ${firstSentence(realEstate.lead)}`,
    "",
    ...(GROWTH_LIVE
      ? [
          "### Search programme services (SEO, AEO and GEO)",
          ...SEARCH_PILLARS.map((p) => `- [${p.crumb}](${abs(p.path)}): ${firstSentence(p.lead)}`),
          "",
          "### Search programme guides, problems, comparisons, industries and markets",
          ...SEARCH_GUIDES.map((g) => `- [${g.crumb}](${abs(g.path)}): ${firstSentence(g.lead)}`),
          "",
        ]
      : []),
    "### Regional hubs",
    ...REGION_HUBS.map((r) => `- [${r.name}](${abs(r.path)}): ${firstSentence(r.lead)}`),
    "",
    "### Comparison and compliance guides",
    ...GUIDES.map((g) => `- [${g.crumb}](${abs(g.path)}): ${firstSentence(g.lead)}`),
    "",
    "### Company",
    `- [About Zecadd](${abs("/about/")}): Who Zecadd is, its engineering principles, technology stack and GxP experience.`,
    `- [Case studies](${abs("/case-studies/")}): Verified client work and Zecadd's own SOP platform, described exactly as shown.`,
    `- [Zecadd flagship studio](${SITE.flagship}/): Zecadd's main site, including its interactive 3D work.`,
    "",
    "## Contact & Technical Discovery",
    "",
    `- WhatsApp: ${SITE.whatsappUrl.split("?")[0]}`,
    `- Phone: ${SITE.telephone}`,
    `- Based in: ${SITE.baseCity} (remote delivery worldwide)`,
    `- Book a technical discovery call: ${SITE.bookingUrl}`,
    "",
    "## Optional",
    "",
    `- [Full knowledge base](${abs("/llms-full.txt")}): every answer passage, regional compliance matrix and FAQ on this site.`,
    `- [Sitemap](${abs("/sitemap.xml")})`,
    "",
  ].join("\n");
}

/** /llms-full.txt: the whole knowledge base in one request. */
export function llmsFullTxt(): string {
  const section = (title: string, url: string, blocks: Block[]) =>
    [`## ${title} (${url})`, "", ...blocks.flatMap((b) => [`### ${b.q}`, "", passage(b), "", ...(b.table ? [mdTable(b.table), ""] : []), `Source: ${url}#${b.id}`, ""])].join("\n");
  return [
    llmsTxt(),
    "---",
    "",
    section("Home", abs("/"), HOME.blocks),
    section("About Zecadd", abs("/about/"), ABOUT.blocks),
    ...PILLARS.map((p) => section(p.crumb, abs(p.path), p.blocks)),
    section(realEstate.crumb, abs(realEstate.path), realEstate.blocks),
    ...GUIDES.map((g) =>
      [
        section(g.crumb, abs(g.path), g.blocks),
        "### Decision criteria",
        "",
        ...g.decisions.flatMap((d) => [`**${d.option}:**`, ...d.when.map((w) => `- ${w}`), ""]),
      ].join("\n"),
    ),
    ...REGION_HUBS.map((r) =>
      [
        section(`${r.name} regional hub`, abs(r.path), r.blocks),
        mdTable(r.matrix),
        "",
        ...r.faqs.flatMap((f) => [`### ${f.q}`, "", f.a, "", `Source: ${abs(r.path)}#${f.id}`, ""]),
      ].join("\n"),
    ),
    ...(GROWTH_LIVE
      ? [
          ...SEARCH_PILLARS.map((p) => section(p.crumb, abs(p.path), p.blocks)),
          ...SEARCH_GUIDES.map((g) => section(g.crumb, abs(g.path), g.blocks)),
        ]
      : []),
    `## Case studies (${abs("/case-studies/")})`,
    "",
    ...PROOF.flatMap((p) => [`### ${p.client}`, "", p.passage, "", `Source: ${abs("/case-studies/")}#${p.id}`, ""]),
  ].join("\n");
}
