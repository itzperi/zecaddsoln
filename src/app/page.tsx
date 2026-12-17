import { BookLink, WhatsAppLink, CtaBand } from "@/components/Chrome";
import { JsonLd, ProofCard, QaBlock } from "@/components/Blocks";
import { HOME } from "@/content/pages";
import { PROOF } from "@/content/proof";
import { PILLARS } from "@/content/services";
import { GROWTH_LIVE, REGIONS, SITE } from "@/content/site";
import { SERVICES as SEARCH_SERVICES, SERVICE_GROUPS } from "@/content/search-site";
import { pageMeta } from "@/lib/meta";
import { blocksToQA, offerCatalog, pageGraph } from "@/lib/schema";

export const metadata = pageMeta({ path: "/", title: HOME.title, description: HOME.description });

const graph = pageGraph({
  path: "/",
  title: HOME.title,
  description: HOME.description,
  crumbs: [],
  mainEntity: { "@id": SITE.orgId },
  extra: [offerCatalog()],
  faq: blocksToQA(HOME.blocks),
});

export default function Home() {
  const [b1, b2, serviceChoice, b3] = HOME.blocks;
  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <p className="mono" style={{ paddingTop: 40 }}>Zecadd Solutions · software, AI and search engineering</p>
          <h1>{HOME.h1}</h1>
          <p className="lead">{SITE.entityDescription}</p>
          <div className="tldr">
            <span className="mono">TL;DR</span>
            <p>{HOME.tldr}</p>
          </div>
          <div className="btn-row">
            <BookLink />
            <WhatsAppLink />
            <a className="btn btn--ghost" href="#services">Explore the five services</a>
          </div>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-h">Five services, one engineering team</h2>
            <p>Each service has its own page with the questions buyers ask most, answered in full.</p>
          </div>
          <div className="grid grid--5">
            {PILLARS.map((p) => (
              <a key={p.slug} className="card" href={p.path}>
                <span className="mono">{p.serviceType}</span>
                <h3>{p.crumb}</h3>
                <p>{p.description.split(". ")[0].replace(/\.$/, "")}.</p>
                <span className="go">Open the service →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {GROWTH_LIVE ? (
        <section className="section" id="search" aria-labelledby="search-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="search-h">SEO, AEO and GEO programmes</h2>
              <p>Seventeen search and AI-visibility services, each scoped from an audit and reported with dated evidence.</p>
            </div>
            <div className="grid">
              {SERVICE_GROUPS.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul>
                    {g.hrefs.map((h) => {
                      const s = SEARCH_SERVICES.find((x) => x.href === h);
                      return s ? <li key={h}><a href={h}>{s.label}</a></li> : null;
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 16 }}><a href="/sitemap/">See every page →</a></p>
          </div>
        </section>
      ) : null}

      <section className="section section--tint" aria-labelledby="markets-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="markets-h">Global coverage, local regulation</h2>
            <p>Nine regional hubs, each built around the regulator, privacy law and data-residency rules that shape a build there.</p>
          </div>
          <ul className="regions">
            {REGIONS.map((r) => (
              <li key={r.href}><a href={r.href}>{r.label}<small>{r.short}</small></a></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap"><QaBlock block={b1} /></div>

      <CtaBand
        variant="mid"
        heading="Talk to an engineer about your system"
        text="A technical discovery call covers your workflow, stack and constraints, and ends with a straight answer on fit."
      />

      <section className="section" id="proof" aria-labelledby="proof-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="proof-h">Verified proof, described exactly as shown</h2>
            <p>Captured search and AI results, a client web platform and Zecadd&apos;s own GxP product. No invented clients or numbers.</p>
          </div>
          <div className="proof-strip">{PROOF.map((p) => <ProofCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <div className="wrap">
        <QaBlock block={b2} />
        <QaBlock block={serviceChoice} />
        <QaBlock block={b3} />
      </div>

      <section className="section section--tint" aria-labelledby="studio-h">
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 16 }}>
            <h2 id="studio-h">Looking for the interactive 3D showcase?</h2>
            <p>This hub is built for fast, text-first answers. Zecadd&apos;s visual and 3D work lives on the flagship studio site.</p>
          </div>
          <a className="btn btn--ghost" href={SITE.flagship}>Visit zecadd.com ↗</a>
        </div>
      </section>

      <CtaBand heading="Ready to scope your system or search programme?" text="Book a discovery call and receive a written scope after it." />
    </>
  );
}
