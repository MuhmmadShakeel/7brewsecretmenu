export type DrinkVariant = {
  label: string;
  sugarFree: boolean;
  formats: readonly string[];
  sizes: readonly string[];
};

export type Drink = {
  slug: string;
  name: string;
  aliases?: readonly string[];
  flavors: readonly string[];
  bases: readonly string[];
  variants: readonly DrinkVariant[];
  classification: "Official menu item" | "Fan combination";
  description: string;
  sources: readonly { label: string; url: string }[];
  checkedAt: string;
};

const sources = [
  { label: "7 Brew printed menu", url: "https://7brew.com/7-brew-menu.pdf" },
  { label: "7 Brew nutrition guide", url: "https://7brew.com/nutritionguide.pdf" },
] as const;
const energyRegular = { label: "Regular", sugarFree: false, formats: ["Iced", "Frozen chiller"], sizes: ["Small", "Medium", "Large"] } as const;
const energySugarFree = { label: "Sugar-free 7 Energy", sugarFree: true, formats: ["Iced", "Frozen chiller"], sizes: ["Small", "Medium", "Large"] } as const;
const coffeeSugarFree = { label: "Sugar-Free Blondie Breve (as named in guide)", sugarFree: true, formats: ["Iced", "Hot", "Frozen chiller"], sizes: ["Kids", "Small", "Medium", "Large"] } as const;
const coffeeRegular = { label: "Regular", sugarFree: false, formats: ["Iced", "Hot", "Frozen chiller"], sizes: ["Kids", "Small", "Medium", "Large"] } as const;
const mochaSugarFree = { ...coffeeRegular, label: "Sugar-free (as named in guide)", sugarFree: true } as const;
// The menu text confirms the drink and flavors; sizes follow the other 7 Originals and need confirming at the stand.
const cookieButter = { ...coffeeRegular, formats: ["Iced", "Hot"], sizes: ["Small", "Medium", "Large"] } as const;
const fizzRegular = { label: "Regular", sugarFree: false, formats: ["Iced", "Frozen chiller"], sizes: ["Kids", "Small", "Medium", "Large"] } as const;
const fizzSugarFree = { ...fizzRegular, label: "Sugar-free (as named in guide)", sugarFree: true } as const;
const common = { classification: "Official menu item", sources, checkedAt: "2026-12-18" } as const;

// Fan recipes were collected from a public fan list, credited once on /sources.
const fanSources = [
  { label: "7 Brew printed menu (confirms the base)", url: "https://7brew.com/7-brew-menu.pdf" },
] as const;
const fanIced = { label: "Suggested custom order", sugarFree: false, formats: ["Iced"], sizes: ["Medium"] } as const;
const fan = { classification: "Fan combination", sources: fanSources, checkedAt: "2026-12-25", variants: [fanIced] } as const;

export const drinks: readonly Drink[] = [
  { ...fan, slug: "brew-frost", name: "Brew Frost", bases: ["7 Energy"], flavors: ["Blue raspberry","Vanilla","Coconut"], description: "Coconut and vanilla soften the tart blue raspberry, so this one drinks creamier than most fruit energy orders." },
  { ...fan, slug: "black-mamba", name: "Black Mamba", bases: ["7 Energy"], flavors: ["Passion fruit","Strawberry","Blue raspberry"], description: "Three bright fruits on 7 Energy, with passion fruit adding a tart edge to the berries." },
  { ...fan, slug: "bahama-mama", name: "Bahama Mama", bases: ["7 Energy"], flavors: ["Cherry","Coconut"], description: "Just two flavors, cherry and coconut, which makes it an easy fan order to remember and repeat." },
  { ...fan, slug: "midnight-rain", name: "Midnight Rain", bases: ["7 Energy"], flavors: ["Blue raspberry","Blackberry"], description: "A dark-berry pairing: blackberry gives the blue raspberry a deeper, less candy-like taste." },
  { ...fan, slug: "snickerdoodle-latte", name: "Snickerdoodle Latte", bases: ["Latte"], flavors: ["Brown sugar cinnamon","Vanilla"], description: "Brown sugar cinnamon and vanilla give a latte the feel of a warm cookie." },
  { ...fan, slug: "raspberry-truffle-latte", name: "Raspberry Truffle Latte", bases: ["Latte"], flavors: ["Raspberry","Chocolate","White chocolate"], description: "Raspberry cuts through chocolate and white chocolate in this dessert-style latte." },
  { ...fan, slug: "smores-latte", name: "S'mores Latte", bases: ["Latte"], flavors: ["Brown sugar cinnamon","Dark chocolate","Toasted marshmallow"], description: "Toasted marshmallow, chocolate and brown sugar cinnamon stand in for the campfire version." },
  { ...fan, slug: "cookies-and-cream-latte", name: "Cookies and Cream Latte", bases: ["Latte"], flavors: ["Dark chocolate","White chocolate","Cupcake"], description: "Two chocolates plus cupcake flavor build a sweet, cookie-inspired latte." },
  { ...fan, slug: "razorberry-fizz", name: "Razorberry Fizz", bases: ["7 Fizz"], flavors: ["Blackberry","Strawberry","Raspberry"], description: "Three berries over soda. Pick it when you want fruit flavor without an energy base." },
  { ...fan, slug: "stargazer-fizz", name: "Stargazer Fizz", bases: ["7 Fizz"], flavors: ["Blue raspberry","Lime"], description: "Lime sharpens blue raspberry in this short, simple soda order." },
  { ...fan, slug: "cherry-limeade-fizz", name: "Cherry Limeade Fizz", bases: ["7 Fizz"], flavors: ["Cherry","Lime","Lemon"], description: "Cherry with both lemon and lime, for anyone who likes a classic drive-in limeade." },
  { ...fan, slug: "lemon-drop-fizz", name: "Lemon Drop Fizz", bases: ["7 Fizz"], flavors: ["Cane sugar","Lemon"], description: "Lemon and cane sugar over soda, close to the hard candy it is named after." },
  { ...common, slug: "ocean-breeze", name: "Ocean Breeze", flavors: ["Blue raspberry", "Coconut"], bases: ["7 Energy"], variants: [energyRegular, energySugarFree], description: "Blue raspberry and coconut bring a bright, tropical pairing to this 7 Energy drink." },
  { ...common, slug: "brewberry", name: "Brewberry", flavors: ["Blue raspberry", "Strawberry"], bases: ["7 Energy"], variants: [energyRegular, energySugarFree], description: "A berry-forward 7 Energy pairing of blue raspberry and strawberry." },
  { ...common, slug: "pixie-stick", name: "Pixie Stick", flavors: ["Almond", "Orange", "Pomegranate"], bases: ["7 Energy"], variants: [energyRegular], description: "Orange and pomegranate meet almond in this distinctive 7 Energy combination." },
  { ...common, slug: "nightshade", name: "Nightshade", flavors: ["Blue raspberry", "Lavender", "Pomegranate"], bases: ["7 Energy"], variants: [energyRegular], description: "A floral and fruity mix of lavender, blue raspberry, and pomegranate on a 7 Energy base." },
  { ...common, slug: "tropic-thunder", name: "Tropic Thunder", flavors: ["Mango", "Pineapple"], bases: ["7 Energy"], variants: [energyRegular], description: "Mango and pineapple give this 7 Energy drink a tropical flavor combination." },
  { ...common, slug: "sunrise", name: "Sunrise", flavors: ["Peach", "Raspberry"], bases: ["7 Energy"], variants: [energyRegular, energySugarFree], description: "Peach and raspberry come together in this fruit-forward 7 Energy drink." },
  { ...common, slug: "heatwave", name: "Heatwave", flavors: ["Lemon", "Lime", "Orange"], bases: ["7 Energy"], variants: [energyRegular], description: "Three citrus flavors—lemon, lime, and orange—make up this 7 Energy drink." },
  { ...common, slug: "blondie", name: "Blondie", flavors: ["Vanilla", "Caramel"], bases: ["Breve"], variants: [coffeeRegular, coffeeSugarFree], description: "The Blondie pairs vanilla and caramel with a breve coffee base." },
  { ...common, slug: "banana-bread", name: "Banana Bread", flavors: ["Banana", "Hazelnut"], bases: ["Mocha"], variants: [coffeeRegular, mochaSugarFree], description: "Banana and nutty hazelnut over a mocha base, from the 7 Originals side of the menu." },
  { ...common, slug: "brunette", name: "Brunette", flavors: ["Hazelnut", "Caramel"], bases: ["Mocha"], variants: [coffeeRegular, mochaSugarFree], description: "The chocolate counterpart to the Blondie: hazelnut and caramel in a mocha." },
  { ...common, slug: "cookie-butter", name: "Cookie Butter", flavors: ["Toasted marshmallow", "Hazelnut", "White chocolate"], bases: ["Breve"], variants: [cookieButter], description: "A 7 Originals breve that gets its cookie-spread character from marshmallow, hazelnut and white chocolate.", checkedAt: "2026-12-25" },
  { ...common, slug: "blood-orange", name: "Blood Orange", flavors: ["Orange", "Pomegranate"], bases: ["7 Fizz"], variants: [fizzRegular], description: "Orange with tart pomegranate over soda, for a citrus drink with a little bite." },
  { ...common, slug: "pink-mermaid", name: "Pink Mermaid", flavors: ["Strawberry", "Watermelon", "Coconut"], bases: ["7 Fizz"], variants: [fizzRegular], description: "Strawberry and watermelon with a coconut finish, listed on the official menu as a 7 Fizz soda." },
  { ...common, slug: "peaches-n-cream", name: "Peaches N' Cream", flavors: ["Peach", "Vanilla"], bases: ["7 Fizz"], variants: [fizzRegular, fizzSugarFree], description: "Peach and vanilla over soda, with a sugar-free build named in the nutrition guide." },
  { ...common, slug: "brew-lagoon", name: "Brew Lagoon", flavors: ["Blue raspberry", "Coconut", "Lime"], bases: ["7 Fizz"], variants: [fizzRegular], description: "Think of Ocean Breeze flavors with lime added, served over soda instead of 7 Energy." },
];

export function getDrink(slug: string): Drink | undefined {
  return drinks.find((drink) => drink.slug === slug);
}




export const coffeeBases: readonly string[] = ["Latte", "Breve", "Mocha"];
export function drinksByBase(base: string): readonly Drink[] {
  return drinks.filter((drink) => drink.bases.includes(base));
}
export const isFan = (drink: Drink) => drink.classification === "Fan combination";

// Shared flavors count most, then a shared base. Ties keep catalog order.
export function similarDrinks(drink: Drink, limit = 4): readonly Drink[] {
  const score = (other: Drink) => 2 * other.flavors.filter((flavor) => drink.flavors.includes(flavor)).length + (other.bases[0] === drink.bases[0] ? 1 : 0);
  return drinks.filter((other) => other.slug !== drink.slug && score(other) > 0).sort((a, b) => score(b) - score(a)).slice(0, limit);
}
