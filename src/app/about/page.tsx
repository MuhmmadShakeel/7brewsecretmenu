import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactEmail } from "@/components/contact-email";
import { JsonLd } from "@/components/json-ld";
import { absoluteSiteUrl, contactEmail, editorName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Us & Our Editorial Process | Drive Thru Sips",
  description: "Who runs Drive Thru Sips, how we check official drinks and fan combinations, and what we have not tested ourselves.",
};

export default function About() {
  return (
    <>
      <SiteHeader />
      <JsonLd data={{ "@type": "AboutPage", name: "About Drive Thru Sips", url: absoluteSiteUrl("/about"), inLanguage: "en-US", mainEntity: { "@type": "Organization", name: editorName, url: absoluteSiteUrl("/about"), ...(contactEmail ? { email: contactEmail } : {}) } }} />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "About", path: "/about" }]} />
        <p className="section-label">Who we are</p>
        <h1>About Drive Thru Sips<span className="title-period">.</span></h1>
        <p className="editorial-lead">Drive Thru Sips helps you find a 7 Brew drink you&apos;ll like and tells you what to say when you order it. It is written and maintained by the {editorName}.</p>
        <aside className="unofficial-notice" aria-label="Unofficial site notice"><p><strong>This is not an official 7 Brew website.</strong> For official menus, orders, rewards or support, visit <a className="source-link" href="https://7brew.com">7brew.com</a>.</p></aside>
        <section className="editorial-copy">
          <h2>What you can do here</h2>
          <ul className="source-list">
            <li><Link className="source-link" href="/">Browse the secret menu</Link> by name, flavor or base, and copy an order line.</li>
            <li><Link className="source-link" href="/regular-menu">Read the official drinks</Link> by category, with their printed flavors.</li>
            <li><Link className="source-link" href="/nutrition">Check calories, sugar and caffeine</Link> for drinks the official guide covers.</li>
            <li><Link className="source-link" href="/guides/how-to-order">Learn how to order</Link> when a stand doesn&apos;t know a drink name.</li>
          </ul>
          <h2>Why this site exists</h2>
          <p>Drink names spread online faster than their recipes. Two people can use the same name for different flavors, and a stand may know neither. We put the base and flavors next to every name so your order still works.</p>
          <h2>Our editorial process</h2>
          <ol className="process-list">
            <li><strong>Start with the official menu.</strong> If a drink&apos;s name, base and flavors are on 7 Brew&apos;s printed menu, we label it “Official menu.”</li>
            <li><strong>Label everything else.</strong> Names we find only in fan lists are marked “Fan combination.” We confirm that the base is on the menu and present the recipe as a custom order.</li>
            <li><strong>Match the numbers.</strong> Nutrition comes from 7 Brew&apos;s November 2026 guide and must match the drink, size, preparation and build. If it doesn&apos;t, we leave it out.</li>
            <li><strong>Write our own notes.</strong> We explain what to expect from the ingredients, how to adjust the drink and what to compare it with.</li>
            <li><strong>Date it.</strong> Each drink page shows when we last checked its sources.</li>
          </ol>
          <h2>Corrections</h2>
          <p>Menus change and we can get things wrong. When a reader reports a mistake, we check it against our sources and update the page if the report holds up. If we can&apos;t confirm a detail, we label it as unconfirmed or leave it out.</p>
          <h2>What we don&apos;t claim</h2>
          <p>Our flavor notes are based on ingredients. We haven&apos;t tasted the drinks or ordered them at a stand for this guide. We can&apos;t promise that your stand has every flavor. See the sources and limits in <Link className="source-link" href="/sources">how we verify drinks</Link>.</p>
          <h2>Independence</h2>
          <p>We are not affiliated with, sponsored by or endorsed by 7 Brew. The 7 Brew name and drink names belong to their owners. The site currently carries no ads or paid placements. If that changes, we&apos;ll say so here.</p>
          <h2>Contact</h2>
          <p>Found a mistake or have a question? See the <Link className="source-link" href="/contact">contact page</Link>. You can reach us at <ContactEmail />.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
