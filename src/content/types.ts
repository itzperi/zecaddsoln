export type Table = { caption: string; head: string[]; rows: string[][] };
export type List = { ordered: boolean; items: { term: string; text: string }[] };
export type Source = { label: string; url: string };

/**
 * One question-led H2 block. `answer` is the 40–60 word direct answer; `answer` + `body` together form the
 * 134–167 word self-contained passage (checked by scripts/content-check.mjs). Tables and lists are extra structure.
 */
export type Block = {
  id: string;
  q: string;
  answer: string;
  body: string[];
  table?: Table;
  list?: List;
  sources?: Source[];
  /** links rendered after the passage (outside the counted text); booking links open in a new tab */
  links?: { href: string; label: string }[];
};

export type ServicePillar = {
  slug: string;
  path: string;
  crumb: string;
  /** 50–60 chars, primary query in the first 30 */
  title: string;
  /** 140–160 chars: promise, proof, cue */
  description: string;
  h1: string;
  /** TL;DR answer under the H1, 40–60 words */
  lead: string;
  serviceType: string;
  keywords: string[];
  blocks: Block[];
  /** related internal links rendered after the blocks */
  related: { href: string; label: string; note: string }[];
  /** optional extra JSON-LD node (e.g. SoftwareApplication for the SOP platform) */
  extraNode?: Record<string, unknown>;
};

/** Region FAQ: 100–150 words, answer-first, names the region and Zecadd (checked by content-check). */
export type Faq = { id: string; q: string; a: string };

export type RegionHub = {
  slug: string;
  path: string;
  /** Display name, e.g. "United States" */
  name: string;
  /** schema.org areaServed country names, e.g. ["United States"] or ["Germany", "Netherlands", ...] */
  countries: string[];
  /** 50–60 chars; "<Country> <service query>" in the first 30 chars */
  title: string;
  /** 140–160 chars, promise · proof · cue */
  description: string;
  h1: string;
  /** TL;DR, 40–60 words */
  lead: string;
  /** 4–6 question H2 blocks (134–167 words each): software, AI/voice, pharma SOP, SEO/AEO/GEO, delivery */
  blocks: Block[];
  /** Compliance & Delivery Matrix: authority, data-residency rule, overlap hours, deployment architecture */
  matrix: Table;
  /** 4–5 region-specific FAQs, 100–150 words each */
  faqs: Faq[];
  /** primary sources cited on the page (regulators, statutes) */
  sources: Source[];
};

export type GuideDecision = { option: string; when: string[] };

export type ComparisonGuide = {
  slug: string;
  path: string;
  crumb: string;
  kind: "compare" | "guide";
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** "Choose X when..." criteria, rendered as a decision panel after the lead */
  decisions: GuideDecision[];
  blocks: Block[];
  related: { href: string; label: string; note: string }[];
  /** the service pillar this guide feeds (hub-and-spoke) */
  pillar: string;
};
