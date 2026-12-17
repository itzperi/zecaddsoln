import { BookLink, WhatsAppLink, Breadcrumbs, CtaBand } from "@/components/Chrome";
import { JsonLd } from "@/components/Blocks";
import type { TrustPageData } from "@/content/growth-trust";
import { SITE } from "@/content/site";
import { COMPARE, INDUSTRIES, LEARN, MARKETS, PROBLEMS, SERVICES } from "@/content/search-site";
import { TRUST_NAV } from "@/content/growth-trust";
import { pageGraph } from "@/lib/searchSchema";

export function TrustPage({ page }: { page: TrustPageData }) {
  const crumbs = [{ name: page.crumb, path: page.path }];
  const graph = pageGraph({ path: page.path, title: page.title, description: page.description, crumbs });
  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{page.h1}</h1>
          <div className="tldr">
            <span className="mono">Summary</span>
            <p>{page.lead}</p>
          </div>
          <div className="btn-row">
            <BookLink />
            <WhatsAppLink />
          </div>
        </div>
      </section>
      <div className="wrap">
        {page.sections.map((s) => (
          <section key={s.id} className="qa" id={s.id} aria-labelledby={`${s.id}-h`}>
            <div>
              <h2 id={`${s.id}-h`}>{s.h}</h2>
            </div>
            <div>
              {s.paras?.map((p, i) => <p key={i}>{p}</p>)}
              {s.list ? <ul>{s.list.map((x, i) => <li key={i}>{x}</li>)}</ul> : null}
            </div>
          </section>
        ))}
      </div>
      <section className="section section--tint" aria-labelledby="trust-h">
        <div className="wrap">
          <div className="section-head"><h2 id="trust-h">More about how Zecadd works</h2></div>
          <p>
            {TRUST_NAV.filter((t) => t.href !== page.path).map((t, i, a) => (
              <span key={t.href}><a href={t.href}>{t.label}</a>{i < a.length - 1 ? " · " : ""}</span>
            ))}
            {" · "}<a href="/about/">About</a>{" · "}<a href="/case-studies/">Case studies</a>{" · "}<a href="/sitemap/">Site map</a>
          </p>
        </div>
      </section>
      <CtaBand heading="Questions about how this works?" text="Send a message or book a fifteen-minute call." />
    </>
  );
}

export function SitemapPage() {
  const path = "/sitemap/";
  const title = "Site Map: Every Page on the Zecadd Solutions Site | Zecadd";
  const description = "A list of every page on solutions.zecadd.com: services, guides, problems, comparisons, industries, markets, case studies and company pages in one place.";
  const crumbs = [{ name: "Site map", path }];
  const graph = pageGraph({ path, title, description, crumbs });
  const groups: [string, string, { href: string; label: string }[]][] = [
    ["Services", "Service pages describe what Zecadd delivers, for whom, and how each engagement is scoped and measured.", SERVICES],
    ["Learn", "Guides explain terms and methods in plain language, with the official sources behind each claim.", LEARN],
    ["Problems", "Problem pages start from a symptom a business notices and work through the checks in order.", PROBLEMS],
    ["Compare", "Comparison pages set two approaches side by side so a buyer can choose on evidence.", COMPARE],
    ["Industries", "Industry pages cover how search and AI visibility differ by sector, including the rules that sector faces.", INDUSTRIES],
    ["Markets", "Market pages describe the region served and how remote delivery works across borders.", MARKETS],
    ["Company", "Company pages cover who Zecadd is, how it works, how it reports, and how to make contact.", [{ href: "/about/", label: "About Zecadd" }, { href: "/team/", label: "Leadership team" }, { href: "/case-studies/", label: "Case studies" }, ...TRUST_NAV]],
  ];
  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>Site map: every page on this website</h1>
          <div className="tldr">
            <span className="mono">Summary</span>
            <p>This page lists every page on {SITE.url.replace("https://", "")} by section, so visitors and crawlers can reach each one from a single place. An XML version for search engines is at /sitemap.xml.</p>
          </div>
        </div>
      </section>
      <div className="wrap">
        {groups.map(([h, blurb, links]) => (
          <section key={h} className="section" aria-labelledby={`sm-${h}`}>
            <h2 id={`sm-${h}`}>{h}</h2>
            <p>{blurb}</p>
            <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </section>
        ))}
      </div>
      <CtaBand heading="Cannot find what you need?" text="Send a message or book a fifteen-minute call." />
    </>
  );
}

export const SITEMAP_META = {
  path: "/sitemap/",
  title: "Site Map: Every Page on the Zecadd Solutions Site | Zecadd",
  description: "A list of every page on solutions.zecadd.com: services, guides, problems, comparisons, industries, markets, case studies and company pages in one place.",
};
