import { drinks, isFan } from "./index";
import { officialMenu } from "./official-menu";

export type FlavorUse = { name: string; base: string; slug?: string };
export type FlavorEntry = { flavor: string; id: string; official: FlavorUse[]; fan: FlavorUse[] };

export function flavorIndex(): FlavorEntry[] {
  const entries = new Map<string, FlavorEntry>();
  const entry = (flavor: string) => {
    const id = flavor.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    let found = entries.get(id);
    if (!found) entries.set(id, (found = { flavor, id, official: [], fan: [] }));
    return found;
  };
  for (const section of officialMenu) for (const item of section.items) for (const flavor of item.flavors ?? []) {
    entry(flavor).official.push({ name: item.name, base: item.base ?? section.title, slug: item.slug });
  }
  for (const drink of drinks.filter(isFan)) for (const flavor of drink.flavors) {
    entry(flavor).fan.push({ name: drink.name, base: drink.bases[0], slug: drink.slug });
  }
  return [...entries.values()].sort((a, b) => a.flavor.localeCompare(b.flavor));
}
