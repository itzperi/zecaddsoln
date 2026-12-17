import type { Block, Faq, Table } from "@/content/types";
import type { Proof } from "@/content/proof";
import { jsonLd } from "@/lib/schema";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}

/** One question-led H2 passage. data-passage marks the text the content check counts (134–167 words). */
export function QaBlock({ block }: { block: Block }) {
  const { id, q, answer, body, table, list, sources, links } = block;
  return (
    <section className="qa" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{q}</h2>
      <div className="qa__body">
        <div data-passage={id}>
          <p className="qa__answer">{answer}</p>
          {body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {table ? <DataTable table={table} /> : null}
        {list ? (
          (() => {
            const items = list.items.map((it) => <li key={it.term}><b>{it.term}:</b> {it.text}</li>);
            return list.ordered ? <ol className="steps">{items}</ol> : <ul className="steps">{items}</ul>;
          })()
        ) : null}
        {links?.length ? (
          <div className="btn-row">
            {links.map((l) =>
              /^https?:/.test(l.href) ? (
                <a key={l.href} className="btn btn--ghost" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
              ) : (
                <a key={l.href} className="btn btn--ghost" href={l.href}>{l.label}</a>
              ),
            )}
          </div>
        ) : null}
        {sources?.length ? (
          <div className="sources">
            Sources:
            <ul>{sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener">{s.label}</a></li>)}</ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

const PROVENANCE: Record<Proof["provenance"], string> = {
  observed: "Observed · captured screenshot",
  "owner-stated": "Project · no metrics claimed",
  "own-product": "Zecadd product · architecture",
};

/** Full case-study entry (case studies page). */
export function ProofEntry({ p, headingLevel = 2 }: { p: Proof; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={`proof${p.image ? " proof--img" : ""}`} id={p.id} aria-labelledby={`${p.id}-h`}>
      <div>
        <div className="proof__meta">
          <span className={`badge${p.provenance === "observed" ? " badge--ok" : ""}`}>{PROVENANCE[p.provenance]}</span>
          <span className="badge">{p.discipline}</span>
        </div>
        <H id={`${p.id}-h`}>{p.client}{p.place ? <>, <span style={{ fontWeight: 400 }}>{p.place}</span></> : null}</H>
        <p className="qa__answer">{p.headline}</p>
        <p data-passage={p.id}>{p.passage}</p>
        <p className="btn-row">
          <a href={p.service.href}>Service: {p.service.label} →</a>
          {p.link ? <a href={p.link.href} rel="noopener">Visit {p.link.label} ↗</a> : null}
        </p>
      </div>
      {p.image ? (
        <figure className="shot">
          <img src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} loading="lazy" decoding="async" />
          <figcaption>{p.image.caption}</figcaption>
        </figure>
      ) : null}
    </article>
  );
}

/** Compact proof card (home proof strip). Text never overlaps the image: image above, text below. */
export function ProofCard({ p }: { p: Proof }) {
  return (
    <a className="card" href={`/case-studies/#${p.id}`}>
      {p.image ? (
        <div className="thumb">
          <img src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className="nothumb">{p.discipline}</div>
      )}
      <span className="mono">{p.discipline}</span>
      <h3>{p.client}</h3>
      <p>{p.headline}</p>
      <span className="go">Read the case →</span>
    </a>
  );
}

export function DataTable({ table }: { table: Table }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{table.caption}</caption>
        <thead><tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Region FAQs: open HTML, H3 per question, data-faq marks the 100–150 word answer for the content check. */
export function FaqList({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="section-head"><h2 id="faq-h">{heading}</h2></div>
        <div className="faq-grid">
          {faqs.map((f) => (
            <article key={f.id} id={f.id} className="faq-item">
              <h3>{f.q}</h3>
              <p data-faq={f.id}>{f.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SourceList({ sources }: { sources: { label: string; url: string }[] }) {
  if (!sources.length) return null;
  return (
    <div className="sources">
      Primary sources:
      <ul>{sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener">{s.label}</a></li>)}</ul>
    </div>
  );
}
