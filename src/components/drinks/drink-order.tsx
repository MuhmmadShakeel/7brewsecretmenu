"use client";

import { useState } from "react";
import type { Drink } from "@/lib/drinks";
import { getNutrition, normalizeOrder, orderLines, type OrderSelection } from "@/lib/drinks/order";

export function DrinkOrder({ drink, compact = false, initial }: { drink: Drink; compact?: boolean; initial?: OrderSelection }) {
  const [selection, setSelection] = useState<OrderSelection>(() => normalizeOrder(drink, initial));
  const [copyStatus, setCopyStatus] = useState("");
  const current = normalizeOrder(drink, selection);
  const variant = drink.variants[current.variant];
  const lines = orderLines(drink, current);
  const nutrition = getNutrition(drink, current);

  function update(change: Partial<OrderSelection>) {
    setSelection((previous) => normalizeOrder(drink, { ...previous, ...change }));
    setCopyStatus("");
  }

  async function copyOrder() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(lines.named);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Could not copy. Select the order text above and copy it manually.");
    }
  }

  const hasChoices = drink.bases.length > 1 || drink.variants.length > 1 || variant.sizes.length > 1 || variant.formats.length > 1;
  const controls = (
    <div className="order-controls">
      {drink.bases.length > 1 && <label>Base<select value={current.base} onChange={(event) => update({ base: event.target.value })}>{drink.bases.map((base) => <option key={base}>{base}</option>)}</select></label>}
      {drink.variants.length > 1 && <label>Option<select value={current.variant} onChange={(event) => update({ variant: Number(event.target.value) })}>{drink.variants.map((option, index) => <option key={option.label} value={index}>{option.label}</option>)}</select></label>}
      {variant.sizes.length > 1 && <label>Size<select value={current.size} onChange={(event) => update({ size: event.target.value })}>{variant.sizes.map((size) => <option key={size}>{size}</option>)}</select></label>}
      {variant.formats.length > 1 && <label>Preparation<select value={current.format} onChange={(event) => update({ format: event.target.value })}>{variant.formats.map((format) => <option key={format}>{format}</option>)}</select></label>}
    </div>
  );

  return (
    <div className="drink-order">
      {hasChoices && !compact && controls}
      <p className="order-text">“{lines.named}”</p>
      <button className="copy-order" type="button" onClick={copyOrder}>Copy order</button>
      <p className="copy-feedback" role="status" aria-live="polite">{copyStatus}</p>
      {nutrition && <p className="order-nutrition">{nutrition.calories} cal · {nutrition.sugar} g sugar · {nutrition.caffeine} mg caffeine</p>}
      {hasChoices && compact && <details className="card-order"><summary>Change size or style</summary>{controls}</details>}
      {!compact && lines.fallback !== lines.named && <p className="order-fallback"><strong>If they don&apos;t know the name:</strong> “{lines.fallback}”</p>}
    </div>
  );
}
