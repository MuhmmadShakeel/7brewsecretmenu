import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DrinkOrder } from "@/components/drinks/drink-order";
import { drinks, getDrink, isFan, similarDrinks } from "@/lib/drinks";
import { drinkGuides, isIndexable } from "@/lib/drinks/guides";
import { getNutrition, normalizeOrder } from "@/lib/drinks/order";

// Official figures for scale only. These are not values for the drink itself.
const baseContext: Record<string, string> = {
  "7 Energy": "For scale, a medium iced plain 7 Energy is listed at 160 calories, 39 g of sugar and 114 mg of caffeine. Flavors change those numbers.",
  Breve: "For scale, a regular medium iced Blondie, another breve, is listed at 480 calories, 38 g of sugar and 120 mg of caffeine. We also couldn't confirm the sizes, so ask your stand.",
  "7 Fizz": "For scale, plain 7 Fizz is listed at 0 calories and 0 mg of caffeine, while the official flavored Fizz drinks run from 240 to 270 calories for a medium.",
  Latte: "For scale, the guide lists a medium iced Vanilla Latte at 260 calories, 35 g of sugar and 120 mg of caffeine. Chocolate sauces and extra flavors change those numbers.",
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return drinks.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const drink = getDrink((await params).slug);
  if (!drink) return { title: "Drink not found | Drive Thru Sips" };
  const heading = `${drink.name} at 7 Brew`;
  const summary = `${heading}: ${drink.flavors.join(", ").toLowerCase()} on ${drink.bases[0]}.`;
  const kind = isFan(drink) ? "A fan combination" : "An official menu drink";
  return {
    title: `${heading.length <= 27 ? `${heading}: What's in It` : heading} | Drive Thru Sips`,
    ...(isIndexable(drink.slug) ? {} : { robots: { index: false, follow: true } }),
    alternates: { canonical: `/drinks/${drink.slug}` },
    description: `${summary} ${kind}, with the line to say at the drive-thru.`,
  };
}

export default async function DrinkPage({ params }: Props) {
  const drink = getDrink((await params).slug);
  if (!drink) notFound();
  const guide = drinkGuides[drink.slug];
  const fan = isFan(drink);
  const nutrition = drink.variants.flatMap((variant, index) => variant.sizes.flatMap((size) => {
    const value = getNutrition(drink, normalizeOrder(drink, { variant: index, size, format: "Iced" }));
    return value ? [{ key: `${index}-${size}`, label: `${variant.sugarFree ? "Sugar-free" : "Regular"}, ${size.toLowerCase()}`, value }] : [];
  }));
  const parent = drink.bases[0] === "7 Energy" ? { href: "/energy-drinks", label: "Energy drinks" } : drink.bases[0] === "7 Fizz" ? { href: "/fizz-drinks", label: "Fizz drinks" } : undefined;

  return (
    <>
      <SiteHeader />
      <main className="page-width detail-page">
        <Breadcrumbs trail={[...(parent ? [{ name: parent.label, path: parent.href }] : []), { name: drink.name, path: `/drinks/${drink.slug}` }]} />
        <p className="section-label">{drink.classification}</p>
        <h1>{drink.name}<span className="title-period">.</span></h1>
        <p className="detail-description">{drink.description}</p>
        <div className="detail-grid">
          <section className="detail-panel" aria-labelledby="flavors-heading">
            <h2 id="flavors-heading">What&apos;s in the flavor?</h2>
            <p>{drink.flavors.map((flavor, index) => <span key={flavor}>{index > 0 && " · "}<Link className="source-link" href={`/flavors#${flavor.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{flavor}</Link></span>)}</p>
            <p className="detail-small">Base: <strong>{drink.bases.join(", ")}</strong></p>
          </section>
          <section className="detail-panel" aria-labelledby="order-heading">
            <h2 id="order-heading">How to order</h2>
            <DrinkOrder drink={drink} />
          </section>
        </div>
        {guide && <div className="drink-guide">
          <section className="detail-section"><h2>What to expect from {drink.name}</h2><p>{guide.flavor}</p></section>
          <section className="detail-section"><h2>How to change it</h2><p>{guide.change}</p></section>
          <section className="detail-section"><h2>Compare before you order</h2><p>{guide.compare}</p></section>
          {guide.more?.map((block) => <section className="detail-section" key={block.title}><h2>{block.title}</h2><p>{block.text}</p></section>)}
        </div>}
        <section className="detail-section" aria-labelledby="nutrition-heading">
          <h2 id="nutrition-heading">{drink.name} nutrition</h2>
          {nutrition.length > 0 ? <><div className="table-scroll"><table className="data-table">
            <caption>Iced, standard recipe, November 2026 guide</caption>
            <thead><tr><th scope="col">Build</th><th scope="col">Calories</th><th scope="col">Sugar</th><th scope="col">Caffeine</th></tr></thead>
            <tbody>{nutrition.map((row) => <tr key={row.key}><th scope="row">{row.label}</th><td>{row.value.calories}</td><td>{row.value.sugar} g</td><td>{row.value.caffeine} mg</td></tr>)}</tbody>
          </table></div><p className="detail-small">See other preparations in the <Link className="source-link" href="/nutrition">nutrition table</Link>.</p></> : <p>{fan ? "There are no official figures for this fan combination." : "We couldn't read matching figures for this drink, so check the official guide."} {baseContext[drink.bases[0]]}</p>}
        </section>
        <section className="detail-section" aria-labelledby="similar-heading">
          <h2 id="similar-heading">Similar drinks</h2>
          <ul className="variant-list">{similarDrinks(drink).map((item) => <li key={item.slug}><strong><Link className="source-link" href={`/drinks/${item.slug}`}>{item.name}</Link></strong><span>{item.flavors.join(", ")} · {item.bases[0]}</span></li>)}</ul>
        </section>
        <section className="detail-section" aria-labelledby="sources-heading">
          <h2 id="sources-heading">Sources</h2>
          <p>{fan ? "The recipe comes from a public fan list. The official menu confirms the base only." : "The name, base and flavors come from 7 Brew's printed menu."} Last checked {drink.checkedAt}. <Link className="source-link" href="/sources">How we verify drinks</Link></p>
          <ul className="source-list">{drink.sources.map((source) => <li key={source.url}><a href={source.url}>{source.label} ↗</a></li>)}</ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
