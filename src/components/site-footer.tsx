import Link from "next/link";
import { contactEmail } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div><span>Drive Thru Sips</span><p>An unofficial, independent guide. Not affiliated with 7 Brew.</p>{contactEmail && <p>Contact: <a className="source-link" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>}</div>
        <nav className="site-nav" aria-label="Footer navigation"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/sources">How we verify drinks</Link><Link href="/guides/how-to-order">How to order</Link><Link href="/guides/energy-vs-fizz">Energy vs. Fizz</Link></nav>
      </div>
    </footer>
  );
}
