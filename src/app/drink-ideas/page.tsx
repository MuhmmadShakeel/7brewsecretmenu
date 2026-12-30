import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingNote } from "@/components/drinks/listing-note";
import { DrinkCard } from "@/components/drinks/drink-card";
import { getDrink } from "@/lib/drinks";

export const metadata: Metadata = {
  alternates: { canonical: "/drink-ideas" },
  title: "7 Brew Drinks to Try: Picks by Taste | Drive Thru Sips",
  description: "Not sure what to get at 7 Brew? Try these short picks for first orders, non-coffee drinkers, dessert fans and citrus lovers.",
};

// Editorial picks. Each list is short on purpose; full directories live on their own pages.
const picks = [
  { title: "For your first order", note: "Official drinks with two easy-to-picture flavors, so there is little to explain.", slugs: ["blondie", "ocean-breeze", "peaches-n-cream"] },
  { title: "If you don't drink coffee", note: "Fruit over soda, with no coffee or energy base.", slugs: ["pink-mermaid", "blood-orange", "cherry-limeade-fizz"], href: "/fizz-drinks", link: "More Fizz drinks" },
  { title: "If you want something tropical", note: "Coconut, mango and pineapple on 7 Energy.", slugs: ["tropic-thunder", "bahama-mama", "brew-frost"], href: "/energy-drinks", link: "More energy drinks" },
  { title: "If you want dessert", note: "Sweet coffee drinks with chocolate, marshmallow or banana.", slugs: ["banana-bread", "smores-latte", "raspberry-truffle-latte"], href: "/#coffee", link: "More coffee drinks" },
  { title: "If you like it sharp", note: "Lemon, lime and orange lead the way.", slugs: ["heatwave", "lemon-drop-fizz", "stargazer-fizz"], href: "/flavors", link: "Look up a flavor" },
];

export default function DrinkIdeas() {
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Drinks to try", path: "/drink-ideas" }]} />
        <p className="section-label">Short picks</p>
        <h1>7 Brew Drinks to Try<span className="title-period">.</span></h1>
        <p className="editorial-lead">Start with what you feel like drinking. We chose these by their flavors and base, not by taste tests or sales.</p>
        <ListingNote />
        {picks.map((pick) => (
          <section className="directory-section" key={pick.title}>
            <h2>{pick.title}</h2>
            <p className="section-note">{pick.note}</p>
            <div className="drink-grid">{pick.slugs.map((slug) => getDrink(slug)).filter((drink) => drink !== undefined).map((drink) => <DrinkCard key={drink.slug} drink={drink} />)}</div>
            {pick.href && <Link className="group-link" href={pick.href}>{pick.link} →</Link>}
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
