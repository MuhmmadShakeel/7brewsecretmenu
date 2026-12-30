import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { officialMenu } from "@/lib/drinks/official-menu";

export const metadata: Metadata = {
  alternates: { canonical: "/regular-menu" },
  title: "7 Brew Menu: Official Drinks by Category | Drive Thru Sips",
  description: "Unofficial guide to the 7 Brew menu: Originals, 7 Energy, Fizz, tea, chai, matcha, lemonades, smoothies and shakes, with printed flavors.",
};

const hubs: Record<string, { href: string; label: string }> = {
  energy: { href: "/energy-drinks", label: "Compare every 7 Energy drink in this guide" },
  fizz: { href: "/fizz-drinks", label: "Compare every 7 Fizz drink in this guide" },
};

export default function RegularMenu() {
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Regular menu", path: "/regular-menu" }]} />
        <p className="section-label">Official drinks</p>
        <h1>7 Brew Menu<span className="title-period">.</span></h1>
        <p className="editorial-lead">These names and flavors come from 7 Brew&apos;s printed menu, last read December 25, 2026. Linked drinks have sizes, nutrition and an order line.</p>
        <aside className="unofficial-notice" aria-label="Unofficial site notice"><p><strong>This is not the official 7 Brew menu or website.</strong> Drive Thru Sips is an independent guide with no affiliation with 7 Brew. Menus, availability and prices can change, so check the <a className="source-link" href="https://7brew.com/menu">official 7 Brew menu</a> or ask your stand.</p></aside>
        <nav className="directory-links" aria-label="Menu categories">{officialMenu.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}<a href="#prices">Prices</a></nav>
        {officialMenu.map((section) => (
          <section className="menu-section" id={section.id} key={section.id}>
            <h2>{section.title}</h2>
            <p className="section-note">{section.note}</p>
            {section.help?.map((text) => <p className="menu-help" key={text}>{text}</p>)}
            {hubs[section.id] && <p className="menu-help"><Link className="source-link" href={hubs[section.id].href}>{hubs[section.id].label}</Link></p>}
            <ul className="variant-list">{section.items.map((item) => <li key={`${item.base}-${item.name}`}><strong>{item.slug ? <Link className="source-link" href={`/drinks/${item.slug}`}>{item.name}</Link> : item.name}</strong><span>{[item.flavors?.join(", "), item.base].filter(Boolean).join(" · ")}</span></li>)}</ul>
          </section>
        ))}
        <section className="editorial-copy" id="prices">
          <h2>7 Brew menu prices</h2>
          <p>We don&apos;t list prices because we haven&apos;t verified them for any location. Ask your stand for the current price of your size and any extras before you order.</p>
          <h2>What isn&apos;t listed here</h2>
          <p>The menu also has a 7 Classics section and a bakery section. We left out their details because we couldn&apos;t read them reliably from the source. See the <a className="source-link" href="https://7brew.com/menu">official 7 Brew menu</a> or the <a className="source-link" href="https://7brew.com/7-brew-menu.pdf">menu PDF</a> for the full, current list.</p>
          <p>Looking for fan combinations instead? <Link className="source-link" href="/">Browse the secret menu</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
