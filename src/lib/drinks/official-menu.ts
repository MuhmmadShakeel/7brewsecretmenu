// Names and flavors as printed on https://7brew.com/7-brew-menu.pdf (last read 2026-12-25).
// Only sections whose text could be read are included. The 7 Classics flavor list is not.
export type MenuItem = { name: string; flavors?: readonly string[]; base?: string; slug?: string };
export type MenuSection = { id: string; title: string; note: string; help?: readonly string[]; items: readonly MenuItem[] };

export const officialMenu: readonly MenuSection[] = [
  { id: "originals", title: "7 Originals", note: "House coffee drinks built on a breve or mocha.", items: [
    { name: "Blondie", flavors: ["Vanilla", "Caramel"], base: "Breve", slug: "blondie" },
    { name: "Sweet & Salty", flavors: ["Salted caramel", "White chocolate"], base: "Breve" },
    { name: "Cinnamon Roll", flavors: ["Brown sugar cinnamon", "White chocolate"], base: "Breve" },
    { name: "Brunette", flavors: ["Hazelnut", "Caramel"], base: "Mocha", slug: "brunette" },
    { name: "Banana Bread", flavors: ["Banana", "Hazelnut"], base: "Mocha", slug: "banana-bread" },
    { name: "Smooth 7", flavors: ["Irish cream", "White chocolate"], base: "Breve" },
    { name: "Cookie Butter", flavors: ["Toasted marshmallow", "Hazelnut", "White chocolate"], base: "Breve", slug: "cookie-butter" },
  ] },
  { id: "energy", title: "7 Energy", note: "Fruit flavors on the 7 Energy base.", items: [
    { name: "Brewberry", flavors: ["Blue raspberry", "Strawberry"], base: "7 Energy", slug: "brewberry" },
    { name: "Pixie Stick", flavors: ["Almond", "Orange", "Pomegranate"], base: "7 Energy", slug: "pixie-stick" },
    { name: "Nightshade", flavors: ["Blue raspberry", "Lavender", "Pomegranate"], base: "7 Energy", slug: "nightshade" },
    { name: "Ocean Breeze", flavors: ["Blue raspberry", "Coconut"], base: "7 Energy", slug: "ocean-breeze" },
    { name: "Tropic Thunder", flavors: ["Mango", "Pineapple"], base: "7 Energy", slug: "tropic-thunder" },
    { name: "Sunrise", flavors: ["Peach", "Raspberry"], base: "7 Energy", slug: "sunrise" },
    { name: "Heatwave", flavors: ["Lemon", "Lime", "Orange"], base: "7 Energy", slug: "heatwave" },
  ] },
  { id: "fizz", title: "7 Fizz Sodas", note: "Fruit flavors over soda.", items: [
    { name: "Blood Orange", flavors: ["Orange", "Pomegranate"], base: "7 Fizz", slug: "blood-orange" },
    { name: "Pink Mermaid", flavors: ["Strawberry", "Watermelon", "Coconut"], base: "7 Fizz", slug: "pink-mermaid" },
    { name: "Peaches N' Cream", flavors: ["Peach", "Vanilla"], base: "7 Fizz", slug: "peaches-n-cream" },
    { name: "Brew Lagoon", flavors: ["Blue raspberry", "Coconut", "Lime"], base: "7 Fizz", slug: "brew-lagoon" },
  ] },
  { id: "tea", title: "Teas", note: "Three named teas. The menu doesn't print what goes in them.", help: ["Ask two things before you choose: which tea it is made with, and what flavors are added. Georgia Peach gives you a strong hint, but Hula and Cherry Blossom don't."], items: [
    { name: "Georgia Peach", base: "Tea" }, { name: "Hula", base: "Tea" }, { name: "Cherry Blossom", base: "Tea" },
  ] },
  { id: "chai", title: "Chai", note: "Spiced tea lattes with three named versions.", help: [
    "Sugar Cookie and Salted Honey tell you roughly where they are heading. Brewchata is a play on horchata, the sweet cinnamon drink. The menu doesn't print the flavors, so confirm them if you are choosing by ingredient.",
    "Sugar-free needs care here. The nutrition guide lists a small iced Sugar-Free Brewchata Chai Latte at 90 calories, 17 g of sugar and 10 mg of caffeine, because the chai itself brings sugar. A medium frozen one has 180 calories and 39 g. The guide also marks it as containing almond.",
    "To order your own, try: “Can I get a medium iced chai latte with vanilla, please?” Going by that Brewchata row, chai is a low-caffeine choice next to an iced latte, which the guide lists at 120 mg for a small Vanilla Latte.",
  ], items: [
    { name: "Brewchata", base: "Chai latte" }, { name: "Sugar Cookie", base: "Chai latte" }, { name: "Salted Honey", base: "Chai latte" },
  ] },
  { id: "matcha", title: "Matcha", note: "Green tea lattes with three named versions.", help: [
    "Matcha is powdered green tea, so it tastes grassy and slightly bitter under the milk. Sweet flavors are there to balance that. Strawberry is the easiest to picture. Cereal Milk and Cloud 9 are names, not flavors, so ask what goes in them.",
    "Your milk matters more than in a coffee drink because matcha is mild. The menu offers oat, coconut and almond as alternatives. If you haven't had matcha before, start with a small and ask for regular sweetness before cutting it back.",
    "We don't have readable nutrition rows for matcha yet, so we don't quote calories or caffeine.",
  ], items: [
    { name: "Strawberry", base: "Matcha latte" }, { name: "Cereal Milk", base: "Matcha latte" }, { name: "Cloud 9", base: "Matcha latte" },
  ] },
  { id: "lemonade", title: "Lemonades", note: "Lemonade with two or three added flavors.", help: [
    "Lemonade is already sweet and sour, so the added flavors decide the direction. Fruit Roll-Up is the floral one. Pink Paradise is the most fruit-heavy, with three red and pink fruits. Cocoberry softens the lemon with coconut. Key Lime Pie uses white chocolate for a creamy, pie-like finish.",
    "You can treat it as a base for your own order: “Can I get a medium lemonade with strawberry and lavender, please?” is simply Fruit Roll-Up by its flavors. One or two flavors usually leave more of the lemon.",
    "If you want bubbles with your citrus, choose a Fizz. White chocolate sauce contains milk, so Key Lime Pie isn't the pick for anyone avoiding dairy.",
  ], items: [
    { name: "Fruit Roll-Up", flavors: ["Lavender", "Strawberry"], base: "Lemonade" },
    { name: "Pink Paradise", flavors: ["Cherry", "Watermelon", "Raspberry"], base: "Lemonade" },
    { name: "Cocoberry", flavors: ["Coconut", "Raspberry"], base: "Lemonade" },
    { name: "Key Lime Pie", flavors: ["Lemon", "Lime", "White chocolate"], base: "Lemonade" },
  ] },
  { id: "smoothies", title: "Smoothies", note: "Each one starts from a fruit smoothie base, then adds flavors.", items: [
    { name: "Banana", flavors: ["Banana"], base: "Strawberry smoothie" },
    { name: "Tiki Tango", flavors: ["Passion fruit", "Pineapple"], base: "Mango smoothie" },
    { name: "Tiger's Blood", flavors: ["Coconut", "Strawberry"], base: "Piña colada smoothie" },
    { name: "Blackberry Cobbler", flavors: ["Blackberry", "Cupcake", "White chocolate"], base: "Wildberry smoothie" },
  ] },
  { id: "shakes", title: "Shakes", note: "Dessert-style blends.", help: [
    "Think of these as dessert first. Rocky Road is nutty and toasted, Cookies & Cream is the chocolate one, Orange Sherbet is fruity and creamy, and Birthday Cake is frosting-sweet.",
    "Some names overlap with coffee ideas. Cookies & Cream is officially a shake, while fans also order its flavors as a latte. Say shake or latte so you get the one you want.",
    "The guide lists milk in the ice cream mix, and barley in the toasted marshmallow syrup used in Rocky Road. Ask your stand about sizes, since we couldn't confirm which ones shakes come in.",
  ], items: [
    { name: "Rocky Road", flavors: ["Toasted marshmallow", "Hazelnut", "Caramel"], base: "Shake" },
    { name: "Cookies & Cream", flavors: ["Cupcake", "Dark chocolate", "White chocolate"], base: "Shake" },
    { name: "Orange Sherbet", flavors: ["Orange", "Strawberry", "Vanilla"], base: "Shake" },
    { name: "Birthday Cake", flavors: ["Cupcake", "White chocolate"], base: "Shake" },
  ] },
];
