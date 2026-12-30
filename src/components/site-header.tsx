import Link from "next/link";

const links = [ ["/", "Secret menu"], ["/regular-menu", "Regular menu"], ["/energy-drinks", "Energy"], ["/fizz-drinks", "Fizz"], ["/flavors", "Flavors"], ["/sugar-free", "Sugar-free"], ["/drink-ideas", "Drinks to try"], ["/nutrition", "Nutrition"] ] as const;
export function SiteHeader() {
  return <header className="site-header"><p className="unofficial-bar">Unofficial fan guide. Not affiliated with 7 Brew.</p><div className="page-width header-inner"><Link className="wordmark" href="/" aria-label="Drive Thru Sips home"><span className="wordmark-icon" aria-hidden="true">✳</span><span>drive thru <strong>sips</strong><span className="wordmark-dot">.</span></span></Link><nav className="site-nav" aria-label="Main navigation">{links.map(([href, label]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}</nav></div></header>;
}
