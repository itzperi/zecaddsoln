// Pre-publish content gate (CLAUDE.md §3–4), run against the static export.
// Usage: node scripts/content-check.mjs [outDir]
// Checks: title 50–60 chars, meta 140–160, single H1, passage 134–167 words with 40–60 word answer,
// no leading pronouns, entity strings, old email, client JS, and pairwise sentence + 8-gram overlap (<10%).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = process.argv[2] ?? "out";
const BOOKING = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1N0xiEV8QGsuMMb4FRvdOMtHz2ZCJz9xiIAIS0HUSfikIk6i_QksoqCqUEcDU9K-tudhWvI92r";
const ENTITY =
  "Zecadd is a software engineering firm building custom software, private AI systems, AI voice agents, 21 CFR Part 11 SOP software, and SEO, AEO and GEO programs.";
const BAD_LEAD = /^(it|this|they|these|those|however|and|but)\b/i;

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const text = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const words = (s) => s.split(/\s+/).filter(Boolean).length;

const pages = walk(OUT).filter((f) => f.endsWith("index.html") && !/404|_not-found/.test(f));
let fails = 0, warns = 0;
const fail = (p, m) => { fails++; console.log(`  FAIL ${m}`); };
const warn = (p, m) => { warns++; console.log(`  WARN ${m}`); };
const corpus = {};

for (const file of pages) {
  const url = "/" + relative(OUT, file).replace(/index\.html$/, "");
  const html = readFileSync(file, "utf8");
  console.log(`\n${url}`);
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "");
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? "");
  const h1s = html.match(/<h1[\s>]/g) || [];
  console.log(`  title ${title.length}c | meta ${desc.length}c | h1 x${h1s.length}`);
  if (title.length < 50 || title.length > 60) fail(url, `title length ${title.length}: ${title}`);
  if (desc.length < 140 || desc.length > 160) fail(url, `meta length ${desc.length}`);
  if (h1s.length !== 1) fail(url, `h1 count ${h1s.length}`);
  if (!html.includes(`rel="canonical"`)) fail(url, "no canonical");
  if (!html.includes("application/ld+json")) fail(url, "no JSON-LD");
  if (/(?<!team)zecadd@gmail\.com/.test(html)) fail(url, "old email zecadd@gmail.com present");
  if (!html.includes("https://wa.me/919444420367")) fail(url, "WhatsApp contact missing");
  if (html.includes("mailto:")) fail(url, "mailto link present: leads go to WhatsApp or booking");
  if (!html.includes(BOOKING)) fail(url, "booking CTA missing");
  const badCta = [...html.matchAll(/<a[^>]*href="https:\/\/calendar\.google\.com[^"]*"[^>]*>/g)].filter(
    (m) => !m[0].includes('target="_blank"') || !m[0].includes('rel="noopener noreferrer"'));
  if (badCta.length) fail(url, `${badCta.length} booking links without target/rel`);
  if (!text(html).includes(ENTITY)) fail(url, "entity description not verbatim on page");
  if (/<script(?![^>]*(?:application\/ld\+json|data-zk-keep))[^>]*>/.test(html)) warn(url, "client <script> present (run postbuild)");

  const passages = [
    ...[...html.matchAll(/<div data-passage="([^"]+)">([\s\S]*?)<\/div>/g)].map((m) => ({ id: m[1], inner: m[2], multi: true })),
    ...[...html.matchAll(/<p data-passage="([^"]+)">([\s\S]*?)<\/p>/g)].map((m) => ({ id: m[1], inner: m[2], multi: false })),
  ];
  for (const { id, inner, multi } of passages) {
    const paras = multi ? [...inner.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])) : [];
    const all = paras.length ? paras : [text(inner)];
    const total = words(all.join(" "));
    const answer = words(all[0]);
    const firstWord = (s) => s.split(/\s+/)[0];
    const badStarts = all.filter((p) => BAD_LEAD.test(p)).map(firstWord);
    const status = total >= 134 && total <= 167 ? "ok" : "OUT";
    console.log(`  #${id}: ${total}w (answer ${answer}w) ${status}${badStarts.length ? " lead:" + badStarts.join(",") : ""}`);
    if (status !== "ok") fail(url, `#${id} passage ${total} words`);
    if (paras.length > 1 && (answer < 40 || answer > 60)) fail(url, `#${id} answer ${answer} words`);
    if (badStarts.length) fail(url, `#${id} paragraph opens with pronoun/connector`);
  }
  // region FAQs: 100–150 words, no leading pronoun
  for (const m of html.matchAll(/<p data-faq="([^"]+)">([\s\S]*?)<\/p>/g)) {
    const t = text(m[2]);
    const n = words(t);
    const ok = n >= 100 && n <= 150 && !BAD_LEAD.test(t);
    console.log(`  faq #${m[1]}: ${n}w ${ok ? "ok" : "OUT"}`);
    if (!ok) fail(url, `faq #${m[1]} ${n} words${BAD_LEAD.test(t) ? " (leading pronoun)" : ""}`);
  }
  // prose corpus for overlap: main content minus header/footer/CTA bands
  const main = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [])[1] ?? "";
  corpus[url] = text(
    main
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<aside class="cta[\s\S]*?<\/aside>/g, "")
      .replace(/<nav[\s\S]*?<\/nav>/g, "")
      .replace(/<a class="(?:card|btn)[^"]*"[\s\S]*?<\/a>/g, ""),
  );
}

// pairwise overlap
const sentences = (t) => new Set(t.split(/(?<=[.!?])\s+/).map((s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim()).filter((s) => s.split(" ").length >= 6));
const grams = (t, n = 8) => { const w = t.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean); const g = new Set(); for (let i = 0; i + n <= w.length; i++) g.add(w.slice(i, i + n).join(" ")); return g; };
const urls = Object.keys(corpus);
console.log("\nPairwise overlap (sentence-exact % | 8-gram containment %), threshold 10%:");
for (let i = 0; i < urls.length; i++) for (let j = i + 1; j < urls.length; j++) {
  const [a, b] = [urls[i], urls[j]];
  const sa = sentences(corpus[a]), sb = sentences(corpus[b]);
  const sShared = [...sa].filter((s) => sb.has(s)).length;
  const sPct = (100 * sShared) / Math.max(1, Math.min(sa.size, sb.size));
  const ga = grams(corpus[a]), gb = grams(corpus[b]);
  const gShared = [...ga].filter((g) => gb.has(g)).length;
  const gPct = (100 * gShared) / Math.max(1, Math.min(ga.size, gb.size));
  const flag = sPct >= 10 || gPct >= 10 ? "  << FAIL" : "";
  if (flag) fails++;
  if (flag || process.env.VERBOSE) console.log(`  ${a} ↔ ${b}: ${sPct.toFixed(1)}% | ${gPct.toFixed(1)}%${flag}`);
}
console.log(`\n${fails} fail(s), ${warns} warning(s)`);
process.exit(fails ? 1 : 0);
