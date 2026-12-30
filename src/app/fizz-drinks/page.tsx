import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingNote } from "@/components/drinks/listing-note";
import { DrinkCard } from "@/components/drinks/drink-card";
import { drinksByBase, isFan } from "@/lib/drinks";

export const metadata: Metadata = {
  alternates: { canonical: "/fizz-drinks" },
  title: "7 Brew Fizz Drinks: Soda List & Combos | Drive Thru Sips",
  description: "See 7 Brew Fizz soda flavors, including Pink Mermaid and Brew Lagoon, plus fan combos, sizes, nutrition and what to say when you order.",
};

export default function FizzDrinks() {
  const all = drinksByBase("7 Fizz");
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Fizz drinks", path: "/fizz-drinks" }]} />
        <p className="section-label">7 Fizz</p>
        <h1>7 Brew Fizz Drinks<span className="title-period">.</span></h1>
        <p className="editorial-lead">7 Fizz is the soda side of the menu. Start with an official flavor or try a fan combination.</p>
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
          <h2>Is 7 Fizz caffeine-free?</h2>
          <p>The November 2026 guide lists 0 mg of caffeine for plain 7 Fizz and for the four official drinks above. Extra ingredients can change that.</p>
          <h2>How much sugar is in a Fizz?</h2>
          <p>Plain 7 Fizz is listed with 0 g. The flavors add the sugar: a medium iced official drink above has 61 to 69 g. Peaches N&apos; Cream also has a sugar-free build listed at 0 g. Compare sizes in the <Link className="source-link" href="/nutrition">nutrition table</Link>.</p>
          <h2>Build your own Fizz</h2>
          <p>Choose one to three flavors from the <Link className="source-link" href="/flavors">flavors list</Link>, then ask for them in a 7 Fizz. For more lift, see <Link className="source-link" href="/energy-drinks">7 Energy drinks</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
