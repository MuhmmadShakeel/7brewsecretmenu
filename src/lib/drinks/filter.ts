import type { Drink } from "./index";

export type FilterState = { query: string; bases: string[]; profiles: string[]; flavors: string[]; formats: string[]; sugarFree: boolean };
export const emptyFilters: FilterState = { query: "", bases: [], profiles: [], flavors: [], formats: [], sugarFree: false };

// Editorial descriptions of the documented flavor combinations, not nutrition claims.
const profilesByDrink: Record<string, string[]> = {
  "brew-frost": ["Fruity", "Tropical"], "black-mamba": ["Fruity", "Tropical"], "bahama-mama": ["Fruity", "Tropical"], "midnight-rain": ["Fruity"], "snickerdoodle-latte": ["Dessert"], "raspberry-truffle-latte": ["Dessert", "Fruity"], "smores-latte": ["Dessert"], "cookies-and-cream-latte": ["Dessert"], "razorberry-fizz": ["Fruity"], "stargazer-fizz": ["Fruity", "Citrus"], "cherry-limeade-fizz": ["Fruity", "Citrus"], "lemon-drop-fizz": ["Citrus"],
  "ocean-breeze": ["Fruity", "Tropical"], brewberry: ["Fruity"], "pixie-stick": ["Fruity", "Citrus"], nightshade: ["Fruity", "Floral"],
  "tropic-thunder": ["Fruity", "Tropical"], sunrise: ["Fruity"], heatwave: ["Citrus"], blondie: ["Dessert"],
  "banana-bread": ["Dessert"], "cookie-butter": ["Dessert"], brunette: ["Dessert"], "blood-orange": ["Citrus", "Fruity"], "pink-mermaid": ["Fruity", "Tropical"], "peaches-n-cream": ["Fruity", "Dessert"], "brew-lagoon": ["Tropical", "Citrus"],
};
export function drinkProfiles(drink: Drink): string[] { return profilesByDrink[drink.slug] ?? []; }

// "s'mores", "s’mores" and "smores" should all match.
const searchable = (value: string) => value.trim().toLowerCase().replace(/['’‘]/g, "");

export function filterDrinks(drinks: readonly Drink[], filters: FilterState): readonly Drink[] {
  const term = searchable(filters.query);
  const any = (selected: string[], values: readonly string[]) => selected.length === 0 || selected.some(value => values.includes(value));
  return drinks.filter(drink =>
    [drink.name, ...(drink.aliases ?? []), ...drink.flavors, ...drink.bases].some(value => searchable(value).includes(term)) &&
    any(filters.bases, drink.bases) && any(filters.profiles, drinkProfiles(drink)) && any(filters.flavors, drink.flavors) &&
    drink.variants.some(variant => any(filters.formats, variant.formats) && (!filters.sugarFree || variant.sugarFree))
  );
}

export function parseFilters(params: URLSearchParams): FilterState {
  return { query: params.get('q') ?? '', bases: params.getAll('base'), profiles: params.getAll('profile'), flavors: params.getAll('flavor'), formats: params.getAll('style'), sugarFree: params.get('sugarfree') === '1' };
}
export function serializeFilters(filters: FilterState): string {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set('q', filters.query.trim());
  for (const [key, values] of [['base', filters.bases], ['profile', filters.profiles], ['flavor', filters.flavors], ['style', filters.formats]] as const) for (const value of values) params.append(key, value);
  if (filters.sugarFree) params.set('sugarfree', '1');
  return params.toString();
}
