import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingNote } from "@/components/drinks/listing-note";
import { DrinkCard } from "@/components/drinks/drink-card";
import { drinksByBase, isFan } from "@/lib/drinks";

export const metadata: Metadata = {
  alternates: { canonical: "/energy-drinks" },
  title: "7 Brew Energy Drinks: Full List & Combos | Drive Thru Sips",
  description: "Compare 7 Brew energy drinks by flavor, from Ocean Breeze and Brewberry to fan combos, with sugar-free builds, caffeine and order lines.",
};

export default function EnergyDrinks() {
  const all = drinksByBase("7 Energy");
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Energy drinks", path: "/energy-drinks" }]} />
        <p className="section-label">7 Energy</p>
        <h1>7 Brew Energy Drinks<span className="title-period">.</span></h1>
        <p className="editorial-lead">Every 7 Energy drink in this guide in one place: official menu picks first, then fan combinations you can order by flavor.</p>
        <ListingNote />
        <section className="directory-section">
          <h2>On the official menu</h2>
          <div className="drink-grid">{all.filter((drink) => !isFan(drink)).map((drink) => <DrinkCard key={drink.slug} drink={drink} />)}</div>
        </section>
        <section className="directory-section">
          <h2>Fan combinations</h2>
          <p className="section-note">Shared by fans, not printed on the menu. Ask for the base and flavors.</p>
          <div className="drink-grid">{all.filter(isFan).map((drink) => <DrinkCard key={drink.slug} drink={drink} />)}</div>
        </section>
        <section className="editorial-copy">
          <h2>How much caffeine is in 7 Energy?</h2>
          <p>In the November 2026 guide, the official flavored drinks above have 67 mg small, 105 mg medium and 133 mg large when iced. Plain 7 Energy is listed higher, at 76, 114 and 152 mg. Frozen chillers differ, so check the <Link className="source-link" href="/nutrition">nutrition table</Link> for your exact order.</p>
          <h2>Sugar-free energy drinks</h2>
          <p>The guide names sugar-free builds for Ocean Breeze, Brewberry and Sunrise. Each is listed with 0 g of sugar. See the <Link className="source-link" href="/sugar-free">sugar-free comparison</Link>.</p>
          <h2>Energy or soda?</h2>
          <p>If you like the flavors but not the energy base, read <Link className="source-link" href="/guides/energy-vs-fizz">Energy vs. Fizz</Link> or browse <Link className="source-link" href="/fizz-drinks">Fizz drinks</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
