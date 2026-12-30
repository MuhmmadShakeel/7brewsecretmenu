import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { drinks } from "@/lib/drinks";
import { getNutrition, normalizeOrder } from "@/lib/drinks/order";

export const metadata: Metadata = {
  alternates: { canonical: "/nutrition" },
  title: "7 Brew Nutrition: Calories & Caffeine | Drive Thru Sips",
  description: "7 Brew nutrition facts by drink, size and preparation, including calories, total sugar and caffeine from the November 2026 official guide.",
};

const formats = ["Iced", "Hot", "Frozen chiller"];

export default function Nutrition() {
  const covered = drinks.map((drink) => ({
    drink,
    rows: drink.variants.flatMap((variant, index) => formats.filter((format) => variant.formats.includes(format)).flatMap((format) => variant.sizes.flatMap((size) => {
      const value = getNutrition(drink, normalizeOrder(drink, { variant: index, format, size }));
      return value ? [{ key: `${index}-${format}-${size}`, option: variant.sugarFree ? "Sugar-free" : "Regular", format, size, value }] : [];
    }))),
  })).filter((entry) => entry.rows.length > 0);
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Nutrition", path: "/nutrition" }]} />
        <p className="section-label">From the official guide</p>
        <h1>7 Brew Nutrition<span className="title-period">.</span></h1>
        <p className="editorial-lead">Calories, total sugar and caffeine for {covered.length} official drinks. Open a drink to see each size and preparation.</p>
        <p className="detail-small">Source: <a className="source-link" href="https://7brew.com/nutritionguide.pdf">7 Brew nutrition guide (PDF)</a>, dated November 24, 2026. Values are for standard recipes. Any change to the drink can change them. Check the guide for allergens.</p>
        <h2 className="table-heading">Nutrition by drink</h2>
        {covered.map(({ drink, rows }) => (
          <details className="nutrition-drink" key={drink.slug}>
            <summary>{drink.name} <span>{drink.bases[0]}</span></summary>
            <div className="table-scroll"><table className="data-table">
              <thead><tr><th scope="col">Build</th><th scope="col">Calories</th><th scope="col">Sugar</th><th scope="col">Caffeine</th></tr></thead>
              <tbody>{rows.map((row) => <tr key={row.key}><th scope="row">{row.option}, {row.size.toLowerCase()}, {row.format.toLowerCase()}</th><td>{row.value.calories}</td><td>{row.value.sugar} g</td><td>{row.value.caffeine} mg</td></tr>)}</tbody>
            </table></div>
            <p><Link className="source-link" href={`/drinks/${drink.slug}`}>How to order {drink.name}</Link></p>
          </details>
        ))}
        <section className="editorial-copy">
          <h2>What about secret menu drinks?</h2>
          <p>The official guide doesn&apos;t cover fan combinations, and we don&apos;t estimate them. A drink with no matching entry shows “Nutrition unavailable.”</p>
          <p>Watching sugar? Compare the <Link className="source-link" href="/sugar-free">sugar-free drinks</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
