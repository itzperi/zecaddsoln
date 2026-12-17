import { notFound } from "next/navigation";
import { BookLink, WhatsAppLink, Breadcrumbs, CtaBand } from "@/components/Chrome";
import { DataTable, FaqList, JsonLd, QaBlock, SourceList } from "@/components/Blocks";
import { REGION_HUBS, regionBySlug } from "@/content/regions";
import { SERVICES, SITE, abs } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { pageGraph } from "@/lib/schema";
import type { QA } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => REGION_HUBS.map((r) => ({ slug: r.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const r = regionBySlug((await params).slug);
  return r ? pageMeta({ path: r.path, title: r.title, description: r.description }) : {};
}

export default async function RegionPage({ params }: Props) {
  const r = regionBySlug((await params).slug);
  if (!r) notFound();

  const crumbs = [{ name: r.name, path: r.path }];
  const serviceNode = {
    "@type": "Service",
    "@id": `${abs(r.path)}#service`,
    name: `Zecadd software, AI and search engineering for ${r.name}`,
    description: r.lead,
    url: abs(r.path),
    provider: { "@id": SITE.orgId },
    areaServed: r.countries.map((name) => ({ "@type": "Country", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Zecadd services",
      itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@id": `${abs(s.href)}#service` } })),
    },
  };
  const faq: QA[] = r.faqs.map((f) => ({ id: f.id, question: f.q, answer: f.a }));
  const graph = pageGraph({ path: r.path, title: r.title, description: r.description, crumbs, mainEntity: serviceNode, faq });
  const mid = Math.ceil(r.blocks.length / 2);

  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{r.h1}</h1>
          <div className="tldr">
            <span className="mono">TL;DR</span>
            <p>{r.lead}</p>
          </div>
          <div className="btn-row">
            <BookLink />
            <WhatsAppLink />
            <a className="btn btn--ghost" href="#matrix">See the compliance matrix</a>
          </div>
        </div>
      </section>

      <div className="wrap">{r.blocks.slice(0, mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>

      <section className="section section--tint" id="matrix" aria-labelledby="matrix-h">
        <div className="wrap">
          <div className="section-head"><h2 id="matrix-h">Compliance &amp; delivery matrix: {r.name}</h2></div>
          <DataTable table={r.matrix} />
        </div>
      </section>

      <CtaBand variant="mid" heading={`Building for ${r.name}?`} text="Book a discovery call scheduled inside your working hours." />

      <div className="wrap">{r.blocks.slice(mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>

      <FaqList heading={`Questions from ${r.name} teams`} faqs={r.faqs} />

      <section className="section section--tint" aria-labelledby="pillars-h">
        <div className="wrap">
          <div className="section-head"><h2 id="pillars-h">Service pillars</h2></div>
          <ul className="pillars">
            {SERVICES.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
            <li><a href={SITE.flagship}>zecadd.com studio ↗</a></li>
          </ul>
          <SourceList sources={r.sources} />
        </div>
      </section>

      <CtaBand heading={`Talk to Zecadd about your ${r.name} project`} text="One call covers regulation, data residency, stack and timing." />
    </>
  );
}
