import Link from "next/link";
import { DrinkOrder } from "@/components/drinks/drink-order";
import { cardTips } from "@/lib/drinks/card-tips";
import { isFan, type Drink } from "@/lib/drinks";
import { preferredOrder } from "@/lib/drinks/order";

export function DrinkCard({ drink, sugarFree = false, formats = [] }: { drink: Drink; sugarFree?: boolean; formats?: readonly string[] }) {
  const fan = isFan(drink);
  return (
    <article className="drink-card">
      <p className={`drink-status ${fan ? "fan-status" : ""}`}>{fan ? "Fan combination" : "Official menu"}</p>
      <h3><Link href={`/drinks/${drink.slug}`}>{drink.name} <span aria-hidden="true">↗</span></Link></h3>
      <p className="drink-flavors">{drink.description} {cardTips[drink.slug]}</p>
      <div className="drink-card-bottom"><span>{drink.flavors.join(" · ")}</span><strong>{drink.bases.join(", ")}</strong></div>
      {fan && <p className="order-badge">Order by flavors</p>}
      <DrinkOrder key={`${sugarFree}-${formats.join()}`} drink={drink} compact initial={preferredOrder(drink, { sugarFree, formats })} />
    </article>
  );
}
