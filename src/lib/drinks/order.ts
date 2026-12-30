import type { Drink } from "./index";
import { nutritionRows } from "./nutrition-data";

export type OrderSelection = { base: string; variant: number; size: string; format: string };

export function normalizeOrder(drink: Drink, selection: Partial<OrderSelection> = {}): OrderSelection {
  const base = selection.base && drink.bases.includes(selection.base) ? selection.base : drink.bases[0];
  const variant = selection.variant !== undefined && drink.variants[selection.variant] ? selection.variant : 0;
  const options = drink.variants[variant];
  const size = selection.size && options.sizes.includes(selection.size) ? selection.size : options.sizes.includes("Medium") ? "Medium" : options.sizes[0];
  const format = selection.format && options.formats.includes(selection.format) ? selection.format : options.formats.includes("Iced") ? "Iced" : options.formats[0];
  return { base, variant, size, format };
}

// Start a card on the build the visitor filtered for, so "Copy order" matches what they asked to see.
export function preferredOrder(drink: Drink, preference: { sugarFree?: boolean; formats?: readonly string[] } = {}): OrderSelection {
  const wanted = preference.formats ?? [];
  const fits = (variant: Drink["variants"][number]) => (!preference.sugarFree || variant.sugarFree) && (!wanted.length || wanted.some((format) => variant.formats.includes(format)));
  const variant = Math.max(0, drink.variants.findIndex(fits));
  const formats = drink.variants[variant].formats;
  const format = wanted.includes("Iced") && formats.includes("Iced") ? "Iced" : wanted.find((item) => formats.includes(item));
  return normalizeOrder(drink, { variant, format });
}

function flavorsInEnglish(names: readonly string[]): string {
  const flavors = names.map((name) => name.toLowerCase());
  if (flavors.length <= 1) return flavors[0] ?? "";
  return `${flavors.slice(0, -1).join(", ")} and ${flavors[flavors.length - 1]}`;
}

// 7 Energy and 7 Fizz are names; latte, breve and mocha are ordinary words.
const orderBase = (base: string) => base.startsWith("7 ") ? base : base.toLowerCase();

export function orderLines(drink: Drink, selection: OrderSelection): { named: string; fallback: string } {
  const variant = drink.variants[selection.variant];
  const preparation = selection.format === "Frozen chiller" ? "frozen" : selection.format.toLowerCase();
  const sugar = variant.sugarFree ? "sugar-free " : "";
  const size = selection.size === "Kids" ? "kids'" : selection.size.toLowerCase();
  return {
    named: drink.classification === "Fan combination" ? `Can I get a ${size} ${preparation} ${orderBase(selection.base)} with ${flavorsInEnglish(drink.flavors)} flavors, please?` : `Can I get a ${size} ${preparation} ${sugar}${drink.name} ${orderBase(selection.base)} with ${flavorsInEnglish(drink.flavors)} flavors, please?`,
    fallback: `Can I get a ${size} ${preparation} ${sugar}${orderBase(selection.base)} with ${flavorsInEnglish(drink.flavors)} flavors, please?`,
  };
}

export type Nutrition = { calories: number; sugar: number; caffeine: number; source: string };
export function getNutrition(drink: Drink, selection: OrderSelection): Nutrition | undefined {
  if (selection.base !== drink.bases[0]) return undefined;
  const row = nutritionRows[drink.slug]?.[`${selection.variant}|${selection.format}|${selection.size}`];
  if (!row) return undefined;
  const [calories, sugar, caffeine, page] = row;
  return { calories, sugar, caffeine, source: `https://7brew.com/nutritionguide.pdf#page=${page}` };
}
