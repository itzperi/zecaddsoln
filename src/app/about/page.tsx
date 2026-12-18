import { BookLink, WhatsAppLink, Breadcrumbs, CtaBand } from "@/components/Chrome";
import { JsonLd, QaBlock } from "@/components/Blocks";
import { ABOUT } from "@/content/pages";
import { SITE } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { blocksToQA, pageGraph } from "@/lib/schema";

const path = "/about/";
const crumbs = [{ name: "About", path }];
export const metadata = pageMeta({ path, title: ABOUT.title, description: ABOUT.description });

const graph = pageGraph({
  path,
  title: ABOUT.title,
  description: ABOUT.description,
  pageType: "AboutPage",
  crumbs,
  mainEntity: { "@id": SITE.orgId },
  faq: blocksToQA(ABOUT.blocks),
});

export default function About() {
  const [who, principles, gxp, methodology] = ABOUT.blocks;
  return (
    <>
      <JsonLd data={graph} />
      <section className="hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{ABOUT.h1}</h1>
          <p className="lead">{SITE.entityDescription}</p>
          <div className="btn-row">
            <BookLink />
            <WhatsAppLink />
            <a className="btn btn--ghost" href={SITE.flagship}>Flagship studio: zecadd.com ↗</a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <QaBlock block={who} />
        <QaBlock block={principles} />
      </div>

      <CtaBand variant="mid" heading="Have a system or search problem in mind?" text="Book a discovery call with an engineer." />

      <section className="section" id="stack" aria-labelledby="stack-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stack-h">Technology stack, in plain view</h2>
            <p>Mainstream, well-documented tools that a client&apos;s own engineers can maintain after handover.</p>
          </div>
          <div className="table-wrap">
            <table className="kv">
              <caption>Zecadd technology stack by layer</caption>
              <tbody>
                {ABOUT.stack.map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="wrap">
        <QaBlock block={gxp} />
        <QaBlock block={methodology} />
      </div>

      <section className="section section--tint" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="contact-h">Contact Zecadd</h2>
            <p>
              Message <a href={SITE.whatsappUrl}>{SITE.telephone} on WhatsApp</a>, book a call through the button below, or see
              Zecadd&apos;s visual work at <a href={SITE.flagship}>zecadd.com</a>, including the{" "}
              <a href="https://www.zecadd.com/custom-software-ai/">custom software and AI studio page</a> and the{" "}
              <a href="https://www.zecadd.com/pharma-sop/">pharma SOP platform page</a>.
            </p>
          </div>
          <BookLink />
        </div>
      </section>

      <CtaBand heading="Start with a discovery call" text="An engineer reviews your workflow, stack and constraints, then sends a written scope." />
    </>
  );
}
