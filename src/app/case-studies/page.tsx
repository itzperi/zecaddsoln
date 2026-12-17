import { Breadcrumbs, CtaBand } from "@/components/Chrome";
import { JsonLd, ProofEntry } from "@/components/Blocks";
import { CASES } from "@/content/pages";
import { PROOF } from "@/content/proof";
import { FLAGSHIP_LINKS, abs } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { pageGraph } from "@/lib/schema";

const path = "/case-studies/";
const crumbs = [{ name: "Case Studies", path }];
export const metadata = pageMeta({ path, title: CASES.title, description: CASES.description });

const graph = pageGraph({
  path,
  title: CASES.title,
  description: CASES.description,
  pageType: "CollectionPage",
  crumbs,
  extra: [
    {
      "@type": "ItemList",
      "@id": `${abs(path)}#cases`,
      itemListElement: PROOF.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.client, url: `${abs(path)}#${p.id}` })),
    },
  ],
});

export default function CaseStudies() {
  const [first, second, ...rest] = PROOF;
  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{CASES.h1}</h1>
          <p className="lead">{CASES.intro}</p>
          <div className="btn-row">
            {FLAGSHIP_LINKS.map((l) => <a key={l.href} className="btn btn--ghost" href={l.href}>{l.label} ↗</a>)}
          </div>
        </div>
      </section>
      <div className="wrap">
        <ProofEntry p={first} />
        <ProofEntry p={second} />
      </div>
      <CtaBand variant="mid" heading="Want results like these, measured honestly?" text="Book a discovery call to review your search or software goals." />
      <div className="wrap">
        {rest.map((p) => <ProofEntry key={p.id} p={p} />)}
      </div>
      <CtaBand heading="Discuss your project with an engineer" text="Every engagement starts with a technical discovery call and a written scope." />
    </>
  );
}
