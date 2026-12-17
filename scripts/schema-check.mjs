// JSON-LD gate, run against the static export: node scripts/schema-check.mjs [outDir]
// 1. exactly one parseable ld+json @graph per page  2. every {"@id"} reference resolves to a node defined on this
// site (or an allowed external flagship id)  3. required properties per type  4. FAQPage Q&A text appears verbatim
// in the visible HTML  5. canonical == WebPage url == last breadcrumb item  6. dates fixed (ISO, not build-time).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = process.argv[2] ?? "out";
const EXTERNAL_OK = new Set(["https://www.zecadd.com/#website"]); // declared on zecadd.com itself
const REQUIRED = {
  Organization: ["name", "url", "email", "contactPoint"],
  WebSite: ["name", "url", "publisher"],
  WebPage: ["name", "url", "isPartOf", "datePublished", "dateModified"],
  AboutPage: ["name", "url", "isPartOf", "mainEntity"],
  CollectionPage: ["name", "url", "isPartOf"],
  BreadcrumbList: ["itemListElement"],
  Service: ["name", "provider", "areaServed", "url"],
  SoftwareApplication: ["name", "applicationCategory", "operatingSystem"],
  FAQPage: ["mainEntity"],
  TechArticle: ["headline", "author", "publisher", "datePublished", "dateModified", "image"],
  OfferCatalog: ["itemListElement"],
};

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const norm = (s) => decode(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const pages = walk(OUT).filter((f) => f.endsWith("index.html") && !/404|_not-found/.test(f));
const defined = new Set();
const refs = [];
let errors = 0;
const err = (url, m) => { errors++; console.log(`  ERROR ${url}: ${m}`); };

function visit(node, url, cb) {
  if (Array.isArray(node)) return node.forEach((n) => visit(n, url, cb));
  if (node && typeof node === "object") {
    cb(node);
    for (const v of Object.values(node)) visit(v, url, cb);
  }
}

const parsed = [];
for (const file of pages) {
  const url = "/" + relative(OUT, file).replace(/index\.html$/, "");
  const html = readFileSync(file, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) { err(url, `${blocks.length} JSON-LD blocks`); continue; }
  let data;
  try { data = JSON.parse(blocks[0][1]); } catch (e) { err(url, `invalid JSON: ${e.message}`); continue; }
  parsed.push({ url, html, data });
  visit(data["@graph"], url, (n) => {
    const keys = Object.keys(n);
    if (n["@id"] && keys.some((k) => !["@id", "@type", "name"].includes(k))) defined.add(n["@id"]);
    else if (n["@id"] && keys.length <= 3) refs.push({ url, id: n["@id"] });
  });
}

const typeCount = {};
for (const { url, html, data } of parsed) {
  const graph = data["@graph"];
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  const visible = norm((html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [])[1] ?? "");
  const types = [];
  for (const n of graph) {
    const t = n["@type"];
    types.push(t);
    typeCount[t] = (typeCount[t] ?? 0) + 1;
    for (const k of REQUIRED[t] ?? []) if (n[k] === undefined || (Array.isArray(n[k]) && !n[k].length)) err(url, `${t} missing ${k}`);
    if (["WebPage", "AboutPage", "CollectionPage"].includes(t) && n.url !== canonical) err(url, `${t}.url ${n.url} != canonical ${canonical}`);
    if (t === "BreadcrumbList") {
      const items = n.itemListElement;
      items.forEach((it, i) => { if (it.position !== i + 1 || !it.name || !it.item) err(url, "breadcrumb item malformed"); });
      if (items.at(-1).item !== canonical) err(url, "last breadcrumb != canonical");
    }
    if (t === "FAQPage") {
      for (const q of n.mainEntity) {
        if (!q.name || !q.acceptedAnswer?.text) { err(url, "Question missing name/answer"); continue; }
        if (!visible.includes(q.name)) err(url, `FAQ question not visible: ${q.name.slice(0, 60)}`);
        if (!visible.includes(q.acceptedAnswer.text)) err(url, `FAQ answer not verbatim: ${q.name.slice(0, 60)}`);
      }
    }
    if (t === "TechArticle" && n.headline.length > 110) err(url, "headline > 110 chars");
    for (const k of ["datePublished", "dateModified"]) if (n[k] && !/^\d{4}-\d{2}-\d{2}$/.test(n[k])) err(url, `${t}.${k} not a fixed ISO date`);
  }
  console.log(`${url.padEnd(62)} ${types.join(", ")}`);
}

for (const { url, id } of refs) if (!defined.has(id) && !EXTERNAL_OK.has(id)) err(url, `unresolved @id ${id}`);

console.log(`\nTypes: ${Object.entries(typeCount).map(([k, v]) => `${k}×${v}`).join(", ")}`);
console.log(`${defined.size} defined @ids, ${refs.length} references checked, ${errors} error(s)`);
process.exit(errors ? 1 : 0);
