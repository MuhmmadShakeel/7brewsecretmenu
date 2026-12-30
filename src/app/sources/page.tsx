import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { drinks, isFan } from "@/lib/drinks";

export const metadata: Metadata = {
  alternates: { canonical: "/sources" },
  title: "How We Verify Drinks: Sources & Method | Drive Thru Sips",
  description: "How Drive Thru Sips checks official drinks, labels fan combinations and handles nutrition, including what we have not tested ourselves.",
};

export default function SourcesPage() {
  const fanCount = drinks.filter(isFan).length;
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "How we verify drinks", path: "/sources" }]} />
        <p className="section-label">Sources and method</p>
        <h1>How We Verify Drinks<span className="title-period">.</span></h1>
        <p className="editorial-lead">Drive Thru Sips is an independent guide with no affiliation with 7 Brew. This page explains what we check, what we don&apos;t, and how to check it yourself.</p>
        <section className="editorial-copy">
          <h2>Official drinks</h2>
          <p>The {drinks.length - fanCount} drinks labeled “Official menu” were matched to the names and flavors on 7 Brew&apos;s printed menu. Sizes and preparations come from the nutrition guide. Cookie Butter is the exception: we confirmed its name, base and flavors, but not its sizes or nutrition.</p>
          <h2>Fan combinations</h2>
          <p>The {fanCount} drinks labeled “Fan combination” were collected from <a className="source-link" href="https://7brewsecretmenus.us/drinks/" rel="nofollow">a public fan list</a>, credited here once. The names are unofficial. We use the official menu to confirm the bases exist, but we can&apos;t promise that every stand has every flavor.</p>
          <h2>Nutrition</h2>
          <p>Calories, sugar and caffeine are copied from the guide dated November 24, 2026 and matched by drink, size, preparation and build. If a row is missing or unreadable, we leave it out. We don&apos;t estimate numbers for fan combinations.</p>
          <h2>Flavor notes</h2>
          <p>Our notes explain what to expect from the listed ingredients and how similar drinks differ. They are editorial opinions, not tasting reports.</p>
          <h2>What we haven&apos;t done</h2>
          <p>We haven&apos;t ordered these drinks at a stand or taste-tested them. If that changes, we&apos;ll mark the drinks we tried and the date. We also don&apos;t list prices, because we haven&apos;t verified them for any location.</p>
          <h2>Check it yourself</h2>
          <ul className="source-list">
            <li><a href="https://7brew.com/menu">Official 7 Brew menu</a></li>
            <li><a href="https://7brew.com/7-brew-menu.pdf">7 Brew printed menu (PDF)</a></li>
            <li><a href="https://7brew.com/nutritionguide.pdf">7 Brew nutrition guide (PDF)</a></li>
          </ul>
          <h2>Corrections</h2>
          <p>Menus change, and each drink page shows when it was last checked. To report a mistake, use <Link className="source-link" href="/contact">our contact page</Link>. Tell us the drink, what looks wrong and where you saw the correct information.</p>
          <p><Link className="source-link" href="/">Back to the secret menu</Link></p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
