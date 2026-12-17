import { notFound } from "next/navigation";
import { BookLink, WhatsAppLink, Breadcrumbs, CtaBand } from "@/components/Chrome";
import { JsonLd, QaBlock } from "@/components/Blocks";
import { PILLARS as CORE_PILLARS, pillarBySlug as coreBySlug } from "@/content/services";
import { PILLARS as SEARCH_PILLARS, pillarBySlug as searchBySlug } from "@/content/growth-services";
import { FLAGSHIP_LINKS, SITE, abs } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { AREA_SERVED as CORE_AREA, blocksToQA, pageGraph } from "@/lib/schema";
import { AREA_SERVED as SEARCH_AREA, pageGraph as searchPageGraph } from "@/lib/searchSchema";

export const dynamicParams = false;
export const generateStaticParams = () => [...CORE_PILLARS, ...SEARCH_PILLARS].map((p) => ({ slug: p.slug }));

const lookup = (slug: string) => {
  const core = coreBySlug(slug);
  if (core) return { p: core, search: false };
  const search = searchBySlug(slug);
  return search ? { p: search, search: true } : null;
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = lookup((await params).slug)?.p;
  return p ? pageMeta({ path: p.path, title: p.title, description: p.description }) : {};
}

export default async function ServicePage({ params }: Props) {
  const found = lookup((await params).slug);
  if (!found) notFound();
  const { p, search } = found;

  const crumbs = [{ name: p.crumb, path: p.path }];
  const serviceNode = {
    "@type": "Service",
    "@id": `${abs(p.path)}#service`,
    name: p.crumb,
    serviceType: p.serviceType,
    description: p.lead,
    url: abs(p.path),
    provider: { "@id": SITE.orgId },
    areaServed: search ? SEARCH_AREA : CORE_AREA,
    category: p.keywords,
    ...(p.extraNode ? { isRelatedTo: { "@id": p.extraNode["@id"] } } : {}),
  };
  const graph = (search ? searchPageGraph : pageGraph)({
    path: p.path,
    title: p.title,
    description: p.description,
    crumbs,
    mainEntity: serviceNode,
    extra: p.extraNode ? [p.extraNode] : undefined,
    faq: blocksToQA(p.blocks),
  });

  const studioPath = search || p.slug === "seo-aeo-geo-agency"
    ? "seo-aeo-geo/"
    : p.slug === "pharma-sop-software-21-cfr-part-11"
      ? "pharma-sop/"
      : "custom-software-ai/";
  const studioLink = FLAGSHIP_LINKS.find((link) => link.href === SITE.flagshipUrl + studioPath);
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

      <CtaBand
        variant="mid"
        heading={`Planning work in ${p.crumb}?`}
        text={search ? "Book a 15-minute call and receive a written scope afterwards." : "Book a technical discovery call and receive a written scope afterwards."}
      />

      <div className="wrap">{p.blocks.slice(mid).map((b) => <QaBlock key={b.id} block={b} />)}</div>

      <section className="section section--tint" aria-labelledby="related-h">
        <div className="wrap">
          <div className="section-head"><h2 id="related-h">Related pages</h2></div>
          {studioLink && <p><a href={studioLink.href}>Visit the Zecadd studio: {studioLink.label.replace(" (studio)", "")}</a></p>}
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

      {search ? (
        <CtaBand heading="Find out who AI names instead of you" text="One short call covers your buyers, your questions and the audit that follows." />
      ) : (
        <CtaBand heading="Talk to the engineers who would build it" text="One call covers the workflow, the stack and the constraints that matter." />
      )}
    </>
  );
}
