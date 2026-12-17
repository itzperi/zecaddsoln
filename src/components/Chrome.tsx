import { COMPARISONS, FLAGSHIP_LINKS, GROWTH_LIVE, REGIONS, SERVICES, SITE } from "@/content/site";
import { COMPARE, INDUSTRIES, LEARN, MARKETS, PROBLEMS, SERVICES as SEARCH_SERVICES, SERVICE_GROUPS } from "@/content/search-site";

/** Booking link: same URL, target and rel everywhere (CLAUDE.md §0). */
export function BookLink({ className = "btn btn--primary", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <a className={className} href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">
      {children ?? <>{SITE.bookingLabel} →</>}
    </a>
  );
}

/** WhatsApp click-to-chat (inbound only). Same target/rel as the booking link. */
export function WhatsAppLink({ className = "btn btn--ghost", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <a className={className} href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
      {children ?? <>{SITE.whatsappLabel} →</>}
    </a>
  );
}

/** Service menu groups: the engineering services first, then the search programme groups (only when GROWTH_LIVE). */
const GROUPED = [
  { title: "Software and AI", links: SERVICES.filter((s) => !s.href.includes("seo-aeo-geo")) },
  ...SERVICE_GROUPS.map((g) => ({ title: g.title, links: g.hrefs.map((h) => SEARCH_SERVICES.find((s) => s.href === h)!).filter(Boolean) })),
];

function GroupedMenu({ label }: { label: string }) {
  return (
    <details>
      <summary>{label}</summary>
      <div className="menu menu--grouped">
        {GROUPED.map((g) => (
          <div key={g.title} className="menu__group">
            <p className="menu__h">{g.title}</p>
            {g.links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </div>
        ))}
      </div>
    </details>
  );
}

function Menu({ label, links }: { label: string; links: { href: string; label: string; short?: string }[] }) {
  return (
    <details>
      <summary>{label}</summary>
      <div className="menu">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
            {l.short && l.short !== l.label ? <small>{l.short}</small> : null}
          </a>
        ))}
      </div>
    </details>
  );
}

export function Header() {
  return (
    <header className={GROWTH_LIVE ? "hdr hdr--wide" : "hdr"}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap hdr__in">
        <a className="wordmark" href="/">
          Zecadd<span>Solutions</span>
        </a>
        <nav className="nav" aria-label="Main">
          {GROWTH_LIVE ? <GroupedMenu label="Services" /> : <Menu label="Services" links={SERVICES} />}
          {GROWTH_LIVE ? <Menu label="Learn" links={LEARN} /> : null}
          {GROWTH_LIVE ? <Menu label="Problems" links={PROBLEMS} /> : null}
          {GROWTH_LIVE ? <Menu label="Compare" links={[...COMPARE, ...COMPARISONS]} /> : <Menu label="Comparisons" links={COMPARISONS} />}
          {GROWTH_LIVE ? <Menu label="Industries" links={INDUSTRIES} /> : null}
          {GROWTH_LIVE ? <Menu label="Markets" links={[...MARKETS, ...REGIONS]} /> : <Menu label="Global Markets" links={REGIONS} />}
          <a href="/case-studies/">Case Studies</a>
          <a className="studio" href={SITE.flagship}>Main Studio ↗</a>
        </nav>
        <details className="mnav">
          <summary>Menu</summary>
          <nav className="mnav__panel" aria-label="Mobile">
            <BookLink />
            <p className="mono">Services</p>
            {GROWTH_LIVE
              ? GROUPED.map((g) => (
                  <div key={g.title}>
                    <p className="mnav__sub">{g.title}</p>
                    {g.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                  </div>
                ))
              : SERVICES.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            {GROWTH_LIVE ? <><p className="mono">Learn</p>{LEARN.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</> : null}
            {GROWTH_LIVE ? <><p className="mono">Problems</p>{PROBLEMS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</> : null}
            {GROWTH_LIVE ? <><p className="mono">Industries</p>{INDUSTRIES.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</> : null}
            <p className="mono">{GROWTH_LIVE ? "Markets" : "Global markets"}</p>
            {(GROWTH_LIVE ? [...MARKETS, ...REGIONS] : REGIONS).map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <p className="mono">{GROWTH_LIVE ? "Compare" : "Comparisons"}</p>
            {(GROWTH_LIVE ? [...COMPARE, ...COMPARISONS] : COMPARISONS).map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <p className="mono">More</p>
            <a href="/case-studies/">Case Studies</a>
            <a href="/about/">About Zecadd</a>
            <p className="mono">Zecadd studio</p>
            {FLAGSHIP_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
        </details>
        <BookLink className="btn btn--primary hdr__cta" />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__top">
          <div className="ftr__brand">
            <a className="wordmark" href="/">Zecadd</a>
            <p>{SITE.entityDescription}</p>
            <p>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · <a href={SITE.flagship}>zecadd.com ↗</a> ·{" "}
              <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">Book a discovery call ↗</a> ·{" "}
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>{(GROWTH_LIVE ? [...SERVICES, ...SEARCH_SERVICES] : SERVICES).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h2>Global markets</h2>
            <ul>{(GROWTH_LIVE ? [...MARKETS, ...REGIONS] : REGIONS).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h2>{GROWTH_LIVE ? "Learn, compare and industries" : "Comparisons & guides"}</h2>
            <ul>{(GROWTH_LIVE ? [...LEARN, ...PROBLEMS, ...COMPARE, ...INDUSTRIES, ...COMPARISONS] : COMPARISONS).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><a href="/about/">About Zecadd</a></li>
              <li><a href="/case-studies/">Case studies</a></li>
              {GROWTH_LIVE ? (
                <>
                  <li><a href="/team/">Leadership team</a></li>
                  <li><a href="/process/">Process</a></li>
                  <li><a href="/reporting/">Reporting</a></li>
                  <li><a href="/contact/">Contact</a></li>
                  <li><a href="/privacy/">Privacy policy</a></li>
                  <li><a href="/terms/">Terms of use</a></li>
                  <li><a href="/disclaimer/">Disclaimer</a></li>
                  <li><a href="/sitemap/">Site map</a></li>
                </>
              ) : null}
            </ul>
          </div>
          <div>
            <h2>Zecadd studio</h2>
            <ul>{FLAGSHIP_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
        </div>
        <div className="ftr__base">
          <span>© 2026 Zecadd</span>
          <span>Last Updated: {SITE.lastUpdatedLabel}</span>
        </div>
      </div>
    </footer>
  );
}

/** Booking banner: used mid-page and at the end of every page. */
export function CtaBand({ heading, text, variant = "end" }: { heading: string; text: string; variant?: "mid" | "end" }) {
  return (
    <aside className={`cta cta--${variant}`} aria-labelledby={`cta-${variant}-h`}>
      <div className="wrap cta__in">
        <div>
          <h2 id={`cta-${variant}-h`}>{heading}</h2>
          <p>
            {text} Prefer email? Write to <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
        <div className="btn-row">
          <BookLink className="btn btn--inv" />
          <WhatsAppLink className="btn btn--inv-ghost" />
        </div>
      </div>
    </aside>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {all.map((c, i) => (
          <li key={c.path}>
            {i === all.length - 1 ? <span aria-current="page">{c.name}</span> : <a href={c.path}>{c.name}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
