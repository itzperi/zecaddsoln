import { SERVICES, SITE, abs } from "@/content/site";

type Node = Record<string, unknown>;
export type Crumb = { name: string; path: string };
export type QA = { id: string; question: string; answer: string };

const org = { "@id": SITE.orgId };

/** Visible question blocks → FAQPage entries (answer = the visible paragraphs, joined). */
export const blocksToQA = (blocks: { id: string; q: string; answer: string; body: string[] }[]): QA[] =>
  blocks.map((b) => ({ id: b.id, question: b.q, answer: [b.answer, ...b.body].join(" ") }));

/** Topics Zecadd works in, linked to Wikipedia and Wikidata (Q-ids resolved via the Wikidata API, 2026-11-26). */
export const KNOWS_ABOUT: Node[] = [
  ["Software engineering", "Software_engineering", "Q80993"],
  ["Artificial intelligence", "Artificial_intelligence", "Q11660"],
  ["Retrieval-augmented generation", "Retrieval-augmented_generation", "Q121362277"],
  ["21 CFR Part 11", "Title_21_CFR_Part_11", "Q7810055"],
  ["Good manufacturing practice", "Good_manufacturing_practice", "Q1292017"],
  ["Search engine optimization", "Search_engine_optimization", "Q180711"],
  ["Generative engine optimization", "Generative_engine_optimization", "Q134083964"],
].map(([name, wiki, q]) => ({
  "@type": "Thing",
  name,
  sameAs: [`https://en.wikipedia.org/wiki/${wiki}`, `https://www.wikidata.org/wiki/${q}`],
}));

/** The nine markets in ARCHITECTURE.md §2.1, as schema.org places. */
export const AREA_SERVED: Node[] = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "AdministrativeArea", name: "European Union" },
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "Singapore" },
  { "@type": "Country", name: "Malaysia" },
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "Sri Lanka" },
];

/** Organization node with the flagship @id, so this site's graph resolves on its own. */
export function organizationNode(extra: Node = {}): Node {
  const node: Node = {
    "@type": "Organization",
    "@id": SITE.orgId,
    name: SITE.name,
    url: SITE.flagshipUrl,
    logo: SITE.logo,
    email: SITE.email,
    telephone: SITE.telephone,
    description: SITE.entityDescription,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: SITE.telephone,
      url: SITE.bookingUrl,
      availableLanguage: ["English"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    areaServed: [...SITE.orgAreaServed],
    knowsAbout: KNOWS_ABOUT,
    hasOfferCatalog: { "@id": `${abs("/")}#offers` },
    ...extra,
  };
  // Only verified profile URLs (site.ts SAME_AS). An empty sameAs is omitted rather than padded.
  if (SITE.sameAs.length) node.sameAs = SITE.sameAs;
  return node;
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": SITE.websiteId,
    url: `${SITE.url}/`,
    name: `${SITE.name} Solutions`,
    description: SITE.entityDescription,
    inLanguage: "en",
    publisher: org,
    isPartOf: { "@id": SITE.flagshipWebsiteId },
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]): Node {
  const all: Crumb[] = [{ name: "Zecadd Solutions", path: "/" }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

/** FAQPage whose questions and answers repeat the visible HTML word for word (scripts/schema-check.mjs verifies). */
export function faqNode(path: string, items: QA[]): Node {
  const url = abs(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    isPartOf: { "@id": `${url}#webpage` },
    inLanguage: "en",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      "@id": `${url}#${f.id}`,
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** One connected @graph per page: Organization, WebSite, WebPage, BreadcrumbList and the page's own nodes. */
export function pageGraph(opts: {
  path: string;
  title: string;
  description: string;
  pageType?: string;
  crumbs?: Crumb[];
  mainEntity?: Node;
  extra?: Node[];
  orgExtra?: Node;
  faq?: QA[];
}): Node {
  const url = abs(opts.path);
  const page: Node = {
    "@type": opts.pageType ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: "en",
    isPartOf: { "@id": SITE.websiteId },
    publisher: org,
    datePublished: SITE.datePublished,
    dateModified: SITE.dateModified,
    primaryImageOfPage: { "@type": "ImageObject", url: abs(SITE.ogImage.path), width: SITE.ogImage.width, height: SITE.ogImage.height },
  };
  if (opts.crumbs) page.breadcrumb = { "@id": `${url}#breadcrumb` };
  if (opts.mainEntity) {
    page.mainEntity = { "@id": opts.mainEntity["@id"] };
    page.about = { "@id": opts.mainEntity["@id"] };
  }
  const graph: Node[] = [organizationNode(opts.orgExtra), websiteNode(), page];
  if (opts.crumbs) graph.push(breadcrumbNode(opts.path, opts.crumbs));
  if (opts.mainEntity && opts.mainEntity["@id"] !== SITE.orgId) graph.push(opts.mainEntity);
  if (opts.faq?.length) {
    graph.push(faqNode(opts.path, opts.faq));
    page.hasPart = [{ "@id": `${url}#faq` }];
  }
  if (opts.extra) graph.push(...opts.extra);
  return { "@context": "https://schema.org", "@graph": graph };
}

/** JSON for <script type="application/ld+json">, with "<" escaped so text can never close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** OfferCatalog of the five service pillars (each Service node is defined on its own page). */
export function offerCatalog(): Node {
  return {
    "@type": "OfferCatalog",
    "@id": `${abs("/")}#offers`,
    name: "Zecadd services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      url: abs(s.href),
      itemOffered: { "@type": "Service", "@id": `${abs(s.href)}#service`, name: s.label },
    })),
  };
}
