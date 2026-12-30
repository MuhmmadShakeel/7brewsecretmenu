import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingNote } from "@/components/drinks/listing-note";
import { DrinkCard } from "@/components/drinks/drink-card";
import { drinks } from "@/lib/drinks";
import { getNutrition, normalizeOrder } from "@/lib/drinks/order";

export const metadata: Metadata = {
  alternates: { canonical: "/sugar-free" },
  title: "7 Brew Sugar-Free Drinks, Syrups & Swaps | Drive Thru Sips",
  description: "Compare 7 Brew sugar-free drinks by listed sugar and calories, and see why a sugar-free coffee can still contain sugar.",
};

export default function SugarFree() {
  const options = drinks.flatMap((drink) => {
    const variant = drink.variants.findIndex((item) => item.sugarFree);
    return variant < 0 ? [] : [{ drink, value: getNutrition(drink, normalizeOrder(drink, { variant, format: "Iced", size: "Medium" })) }];
  });
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Sugar-free drinks", path: "/sugar-free" }]} />
        <p className="section-label">Check the exact drink</p>
        <h1>7 Brew Sugar-Free Drinks<span className="title-period">.</span></h1>
        <p className="editorial-lead">Sugar-free on a menu doesn&apos;t always mean 0 g of sugar. These drinks have a sugar-free build named in the official nutrition guide, with the sugar it lists.</p>
        <h2 className="table-heading">Sugar-free builds compared</h2>
        <div className="table-scroll"><table className="data-table">
          <caption>Sugar-free builds, medium iced, November 2026 guide</caption>
          <thead><tr><th scope="col">Drink</th><th scope="col">Base</th><th scope="col">Total sugar</th><th scope="col">Calories</th></tr></thead>
          <tbody>{options.map(({ drink, value }) => <tr key={drink.slug}><th scope="row"><Link className="source-link" href={`/drinks/${drink.slug}`}>{drink.name}</Link></th><td>{drink.bases[0]}</td><td>{value ? `${value.sugar} g` : "Unavailable"}</td><td>{value?.calories ?? "Unavailable"}</td></tr>)}</tbody>
        </table></div>
        <section className="editorial-copy">
          <h2>Why coffee drinks still have sugar</h2>
          <p>The swap changes the flavoring. Milk and other ingredients can still add sugar, which is why the coffee builds above aren&apos;t 0 g.</p>
          <h2>Sugar-free syrups and sauces</h2>
          <p>The guide&apos;s ingredient list names a sugar-free caramel syrup and a sugar-free white chocolate sauce, and marks both as containing milk. The menu says more sugar-free flavors are available, so ask your stand which ones it has today.</p>
          <h2>How to ask</h2>
          <p>Say “sugar-free” before the drink name, then confirm that every flavor in it can be swapped. For fan combinations, don&apos;t assume a sugar-free version exists.</p>
          <p>See every size in the <Link className="source-link" href="/nutrition">nutrition table</Link>, or check the <a className="source-link" href="https://7brew.com/nutritionguide.pdf">official guide</a> for ingredients and allergens.</p>
        </section>
        <section className="directory-section"><h2>Order a sugar-free build</h2><p className="section-note">Each card starts on the sugar-free build. Open “Change size or style” to adjust it.</p><ListingNote /><div className="drink-grid">{options.map(({ drink }) => <DrinkCard key={drink.slug} drink={drink} sugarFree />)}</div></section>
      </main>
      <SiteFooter />
    </>
  );
}
