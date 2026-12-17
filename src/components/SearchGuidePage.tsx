import { BookLink, WhatsAppLink, Breadcrumbs, CtaBand } from "@/components/Chrome";
import { JsonLd, QaBlock } from "@/components/Blocks";
import type { ComparisonGuide } from "@/content/types";
import { SITE, abs } from "@/content/site";
import { SERVICES } from "@/content/search-site";
import { blocksToQA, pageGraph } from "@/lib/searchSchema";

/** Shared template for /compare/* and /guides/* pages (Article schema, decision panel, blocks). */
export function GuidePage({ g }: { g: ComparisonGuide }) {
  const crumbs = [{ name: g.crumb, path: g.path }];
  const pillar = SERVICES.find((s) => s.href === g.pillar);
  const article = {
    "@type": "Article",
    "@id": `${abs(g.path)}#article`,
    headline: g.h1,
    description: g.description,
    url: abs(g.path),
    inLanguage: "en",
    author: { "@id": SITE.orgId },
    publisher: { "@id": SITE.orgId },
    datePublished: SITE.datePublished,
    dateModified: SITE.dateModified,
    isPartOf: { "@id": SITE.websiteId },
    image: abs(SITE.ogImage.path),
    proficiencyLevel: "Expert",
    ...(pillar ? { about: { "@id": `${abs(pillar.href)}#service` } } : {}),
  };
  const graph = pageGraph({ path: g.path, title: g.title, description: g.description, crumbs, mainEntity: article, faq: blocksToQA(g.blocks) });
  const mid = Math.ceil(g.blocks.length / 2);

  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{g.h1}</h1>
          <div className="tldr">
            <span className="mono">TL;DR</span>
            <p>{g.lead}</p>
          </div>
          <h2 className="decide__h" id="decide-h">{"When this page helps"}</h2>
          <div className="decide" aria-labelledby="decide-h">
            {g.decisions.map((d) => (
              <div className="decide__col" key={d.option}>
                <h3>{d.option}</h3>
                <ul>{d.when.map((w) => <li key={w}>{w}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <BookLink />
            <WhatsAppLink />
            {pillar ? <a className="btn btn--ghost" href={pillar.href}>{pillar.label}</a> : null}
          </div>
          <nav aria-label="On this page" style={{ marginTop: 28 }}>
            <p className="mono">On this page</p>
            <ol className="steps">{g.blocks.map((b) => <li key={b.id}><a href={`#${b.id}`}>{b.q}</a></li>)}</ol>
          </nav>
        </div>
      </section>

      <div className="wrap">{g.blocks.slice(0, mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>
      <CtaBand variant="mid" heading="Want this checked against your own site?" text="Book a 15-minute call and bring your website address." />
      <div className="wrap">{g.blocks.slice(mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>

      <section className="section section--tint" aria-labelledby="related-h">
        <div className="wrap">
          <div className="section-head"><h2 id="related-h">Related pages</h2></div>
          <div className="related">
            {g.related.map((r) => (
              <a key={r.href} className="card" href={r.href}>
                <h3>{r.label}</h3>
                <p>{r.note}</p>
                <span className="go">Open →</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CtaBand heading="Turn the answer into a plan" text="A short call maps these points onto your site and your buyers." />
    </>
  );
}
