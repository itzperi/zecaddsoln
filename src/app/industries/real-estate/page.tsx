import { BookLink, WhatsAppLink, Breadcrumbs, CtaBand } from "@/components/Chrome";
import { JsonLd, QaBlock } from "@/components/Blocks";
import { realEstate as p } from "@/content/industries/realEstate";
import { SITE, abs } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { blocksToQA, pageGraph } from "@/lib/schema";

export const generateMetadata = () => pageMeta({ path: p.path, title: p.title, description: p.description });

export default function RealEstateHubPage() {
  const crumbs = [{ name: p.crumb, path: p.path }];
  // Service node: areaServed is the country only. No LocalBusiness, no Dubai address (Zecadd has no UAE office).
  const serviceNode = {
    "@type": "Service",
    "@id": `${abs(p.path)}#service`,
    name: p.crumb,
    serviceType: p.serviceType,
    description: p.lead,
    url: abs(p.path),
    provider: { "@id": SITE.orgId },
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    category: p.keywords,
  };
  const graph = pageGraph({
    path: p.path,
    title: p.title,
    description: p.description,
    crumbs,
    mainEntity: serviceNode,
    faq: blocksToQA(p.blocks),
  });
  const mid = Math.ceil(p.blocks.length / 2);
  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{p.h1}</h1>
          <div className="tldr">
            <span className="mono">TL;DR</span>
            <p>{p.lead}</p>
          </div>
          <div className="btn-row">
            <BookLink />
            <WhatsAppLink />
            <a className="btn btn--ghost" href={`#${p.blocks[0].id}`}>Read the answers</a>
          </div>
          <nav aria-label="On this page" style={{ marginTop: 28 }}>
            <p className="mono">On this page</p>
            <ol className="steps">
              {p.blocks.map((b) => <li key={b.id}><a href={`#${b.id}`}>{b.q}</a></li>)}
            </ol>
          </nav>
        </div>
      </section>

      <div className="wrap">{p.blocks.slice(0, mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>

      <CtaBand variant="mid" heading="Planning real estate search work?" text="Book a call and receive a written audit scope afterwards." />

      <div className="wrap">{p.blocks.slice(mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>

      <section className="section section--tint" aria-labelledby="related-h">
        <div className="wrap">
          <div className="section-head"><h2 id="related-h">Related pages</h2></div>
          <div className="related">
            {p.related.map((r) => (
              <a key={r.href} className="card" href={r.href}>
                <h3>{r.label}</h3>
                <p>{r.note}</p>
                <span className="go">Open →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand heading="Start with a dated audit of your AI visibility" text="One call covers the prompts, the markets and the evidence you can legitimately show." />
    </>
  );
}
