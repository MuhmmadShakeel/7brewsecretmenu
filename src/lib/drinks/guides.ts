import { cardTips } from "./card-tips";

// Original editorial notes. Flavor comments are reasoned from the listed ingredients, not from tastings.
// Numbers come from the November 24, 2026 nutrition guide. See isIndexable() for the search rule.
export type DrinkGuide = {
  flavor: string;
  change: string;
  compare: string;
  more?: readonly { title: string; text: string }[];
};

export const drinkGuides: Record<string, DrinkGuide> = {
  "cookie-butter": {
    flavor: "The name suggests spiced cookie spread, but the menu builds it from toasted marshmallow, hazelnut and white chocolate. Expect sweet, nutty and toasty, not cinnamon-spiced. Because it is a breve, the half-and-half adds a thick, creamy texture before any flavor goes in.",
    change: "Three sweet flavors in a rich base can hide the coffee, so an extra shot or half sweetness makes the biggest difference. If you want the spice you know from the spread, ask to add brown sugar cinnamon. Order it hot for a cozier drink or iced for one that feels less heavy.",
    compare: "Sweet & Salty and Cinnamon Roll are the other white chocolate breves on the menu, with salted caramel and brown sugar cinnamon. For marshmallow with chocolate, look at the fan-made S'mores Latte.",
    more: [
      { title: "Is there a sugar-free Cookie Butter?", text: "We haven't confirmed one. The nutrition guide names a sugar-free white chocolate sauce, but we couldn't confirm sugar-free versions of the marshmallow and hazelnut. Ask which of the three can be swapped, and remember that half-and-half contains some sugar of its own." },
      { title: "What about a Cookie Butter Blondie?", text: "The menu lists Cookie Butter and Blondie as separate drinks. If you want a mix, say what you mean: a Blondie, which is vanilla and caramel, with toasted marshmallow and hazelnut added. That is clearer than using a combined name." },
      { title: "Before you order", text: "The guide lists milk in white chocolate sauce and barley in toasted marshmallow syrup. Hazelnut is worth asking about if you avoid tree nuts. Stands can also run out of a flavor, so have a backup. The Blondie is the simplest one." },
    ],
  },
  "ocean-breeze": {
    flavor: "There are only two flavors here, so each one has room. Blue raspberry brings the candy-like tartness, and coconut rounds it off. Expect it to lean sweet and beachy instead of sour.",
    change: "This is one of the few energy drinks with a sugar-free build named in the guide. A medium iced drops from 58 g of sugar to 0 g, while the caffeine stays at 105 mg. If you keep the regular version but want it less sweet, ask for half sweetness.",
    compare: "Brew Frost is the fan version that adds vanilla for a creamier direction. For the same two flavors without the energy base, order Brew Lagoon, which adds lime and is served as a soda.",
  },
  "brewberry": {
    flavor: "Strawberry does the softening in this pair. It makes blue raspberry taste more like mixed berries and less like a blue slush, with no citrus or cream to distract from the fruit.",
    change: "Ask for the sugar-free build if sugar is your concern: a medium iced goes from 57 g to 0 g and from 230 calories to 10. As a frozen chiller, the regular medium has less caffeine than the iced one, 55 mg against 105 mg.",
    compare: "Black Mamba starts with the same two berries and adds passion fruit for extra tartness. Go with Brewberry when you want the simpler, rounder berry drink.",
  },
  "pixie-stick": {
    flavor: "Almond is the surprise. Orange and pomegranate would be a plain tart-fruit pairing on their own, and almond adds a sweet, marzipan-like note behind them.",
    change: "If almond flavor isn't for you, leave it out and ask for orange and pomegranate in a 7 Energy. That gives you a straightforward citrus drink. Anyone avoiding tree nuts should ask the stand about the almond flavoring before ordering.",
    compare: "Blood Orange uses orange and pomegranate over soda with no almond, so it is the closest caffeine-free relative. Heatwave stays with 7 Energy but is all citrus.",
  },
  "nightshade": {
    flavor: "Lavender makes this the most floral drink in the energy group. Pomegranate keeps it tart, and blue raspberry supplies the familiar fruit so the floral note doesn't stand alone.",
    change: "New to lavender? Ask for it light, or try a small first. A small iced has 180 calories and 67 mg of caffeine, against 230 and 105 mg for a medium. The guide doesn't name a sugar-free Nightshade, so check each flavor if you want to swap.",
    compare: "For the dark-fruit side without flowers, look at Midnight Rain, a fan pairing of blue raspberry and blackberry. For lavender away from energy, the official menu has the Fruit Roll-Up lemonade.",
  },
  "tropic-thunder": {
    flavor: "Mango carries the body and pineapple adds the sharp edge. With no coconut in the mix, it comes across as juice-like fruit instead of a creamy piña colada.",
    change: "Want the creamier beach-drink style? Ask to add coconut. That makes it a custom order, so the listed 230 calories for a medium iced no longer apply exactly. The frozen chiller suits these fruits if you prefer a slushier texture.",
    compare: "Bahama Mama goes tropical through cherry and coconut. If you want mango without an energy base, the menu's Tiki Tango is a mango smoothie with passion fruit and pineapple.",
  },
  "sunrise": {
    flavor: "Peach is the soft, sweet half and raspberry is the bright one. It is a gentle entry point if blue raspberry drinks taste too much like candy to you.",
    change: "The guide lists a sugar-free Sunrise. In a large iced, that takes sugar from 88 g to 0 g, and caffeine is 133 mg either way. For a lighter regular order, a small iced has 44 g of sugar.",
    compare: "Peaches N' Cream keeps the peach but swaps raspberry for vanilla and energy for soda. Choose Sunrise when you want fruit with some tartness and a lift.",
  },
  "heatwave": {
    flavor: "Three citrus fruits and nothing creamy. Lemon and lime set the sour tone, then orange brings enough sweetness to stop it from tasting like straight lemonade.",
    change: "To push it sharper, ask for more lime. To soften it, ask for extra orange. A medium iced still has 57 g of sugar even though the flavors are sour, so ask for half sweetness if you expect something light. No sugar-free Heatwave is named in the guide.",
    compare: "Lemon Drop Fizz gives you lemon over soda. If you want one berry in with your citrus, Stargazer Fizz combines lime with blue raspberry.",
  },
  "blondie": {
    flavor: "Vanilla and caramel are the easy, dessert-like pair, and a breve is made with half-and-half, so the richness comes from the dairy as much as the flavoring. This is a good first coffee order if you like things smooth.",
    change: "A medium hot has 610 calories and 51 g of sugar. The sugar-free build named in the guide is listed at 480 calories and 7 g. It still has sugar because milk contains some naturally. Oat, coconut and almond milk are on the menu too, but changing the milk changes the nutrition and moves it away from a breve.",
    compare: "The Brunette trades vanilla for hazelnut and the breve for a mocha. Pick Blondie for caramel and cream, and Brunette when you want chocolate.",
    more: [
      { title: "Hot, iced or frozen?", text: "The build changes more than the temperature. For a regular medium, the guide lists 480 calories iced, 610 hot and 490 as a frozen chiller. Caffeine is 120 mg iced or hot, but 233 mg in the chiller. If you want a treat without a late-night caffeine hit, the chiller is the one to avoid." },
      { title: "Common Blondie variations", text: "Fans use Blondie as a starting point, which is why you see names such as Banana Bread Blondie or Cookie Butter Blondie. In each case, order a Blondie first and then name the added flavors. For banana bread, that means adding banana and hazelnut. A pumpkin version depends on whether the stand has pumpkin that day. None of these versions has matching nutrition in our data." },
    ],
  },
  "banana-bread": {
    flavor: "Banana gives it the bakery smell, hazelnut stands in for the nuts, and the mocha base adds chocolate. The result reads more like chocolate-chip banana bread than a plain loaf.",
    change: "Check the size before you pick a chiller. A medium iced has 340 calories and 120 mg of caffeine, but a medium frozen chiller has 620 calories and 260 mg. The sugar-free medium iced cuts sugar from 53 g to 6 g, although its calories are slightly higher at 380.",
    compare: "The Brunette shares the hazelnut and mocha but uses caramel in place of banana. If banana is the part you want, the menu also has a strawberry smoothie with banana.",
    more: [
      { title: "Banana Bread or Banana Bread Blondie?", text: "These are two different orders. The official Banana Bread is a mocha with banana and hazelnut, so it has chocolate. What fans call a Banana Bread Blondie keeps the Blondie's vanilla and caramel and adds banana and hazelnut instead. If you don't want chocolate, ask for the second one by its flavors." },
      { title: "Which size makes sense?", text: "Sizes climb quickly. A regular iced goes from 220 calories in a small to 450 in a large, and sugar goes from 38 g to 76 g. Caffeine is the same 120 mg in a small and a medium, then doubles to 240 mg in a large. A small therefore gives you the same listed caffeine as a medium with about a third fewer calories. If you want it as dessert, a kids' iced is listed at 160 calories." },
    ],
  },
  "brunette": {
    flavor: "Hazelnut and caramel over a mocha put this close to a chocolate-hazelnut spread. Caramel adds a buttery sweetness that a plain hazelnut mocha would miss.",
    change: "The guide lists a sugar-free Brunette. A medium iced has 380 calories and 6 g of sugar. We could not read the regular Brunette figures reliably, so we leave them out. For a stronger coffee taste against the chocolate, ask for an extra shot.",
    compare: "The Blondie is its lighter partner, with vanilla and caramel in a breve. Banana Bread keeps the hazelnut and adds fruit.",
  },
  "blood-orange": {
    flavor: "The name describes the effect, not a separate syrup: orange for sweetness and pomegranate for the darker, tart side. Bubbles make both seem sharper.",
    change: "Regular sizes run from 80 calories for a kids' cup to 340 for a large, and all of them are listed with 0 mg of caffeine. A medium has 63 g of sugar, so a kids' or small is the simplest way to cut back. You can also ask for reduced sweetness.",
    compare: "Pixie Stick is almost the same idea with almond on 7 Energy. For citrus without the pomegranate, try the fan-made Lemon Drop Fizz.",
  },
  "pink-mermaid": {
    flavor: "Strawberry and watermelon are both mild, sweet fruits, so coconut does the work of making this taste like more than pink candy. It has no citrus, which keeps it soft.",
    change: "If it sounds too sweet, add lime for contrast. A medium has 61 g of sugar and 0 mg of caffeine, and iced and frozen versions are listed with the same calories. You can also ask for these three flavors in 7 Energy, but that is a custom order with caffeine.",
    compare: "Some fan lists call Pink Mermaid an energy drink. The official menu lists it under Fizz, so say which base you want. Brew Lagoon is the blue, more tart coconut soda.",
    more: [
      { title: "Fizz or Energy: say it out loud", text: "This is the detail that causes mix-ups. A stand may know the name but still ask for the base. Say Pink Mermaid Fizz for the caffeine-free soda. Say 7 Energy with strawberry, watermelon and coconut if you want the caffeinated custom drink. The figures on this page are only for the Fizz." },
      { title: "Choosing a size", text: "A kids' iced is listed at 80 calories and 20 g of sugar, a small at 160 and 41 g, and a large at 320 and 81 g. Each step up adds roughly the same amount, so the size you choose matters more than iced or frozen. The guide doesn't name a sugar-free Pink Mermaid. If you want less sugar, order smaller or ask for reduced sweetness. You can also ask whether the stand has sugar-free versions of all three flavors, since swapping only one won't take the total to zero." },
    ],
  },
  "peaches-n-cream": {
    flavor: "Vanilla supplies the cream in the name. It turns peach soda into something close to a float, without a sour note to balance it.",
    change: "This is the only Fizz we found with a sugar-free build in the guide. A medium goes from 270 calories and 69 g of sugar to 0 and 0 g. In the regular version it is the sweetest of the four official Fizz drinks here, so consider half sweetness. The menu also offers cream as a topping if you want it richer.",
    compare: "Sunrise is the peach drink to order when you want raspberry and caffeine. Stay with this one for a dessert-style soda.",
  },
  "brew-lagoon": {
    flavor: "Lime is what separates this from other blue drinks. It cuts across the sweetness of blue raspberry and coconut and gives the soda a cleaner finish.",
    change: "A medium has 250 calories and 64 g of sugar, with 0 mg of caffeine listed. Ask for extra lime if you like it tart, or drop the lime for a softer coconut drink. A kids' size is available at 80 calories.",
    compare: "Without lime and on 7 Energy, you are at Ocean Breeze. Without coconut, you are at Stargazer Fizz, which fans order as blue raspberry and lime.",
  },
  "brew-frost": {
    flavor: "Vanilla is the reason to choose this one. Blue raspberry and coconut already work together, and vanilla pushes them toward a melted sherbet style.",
    change: "Cold foam or cream is on the menu as a topping and suits the vanilla. It adds dairy, and the guide also lists soy in cold foam. If the drink sounds too sweet, reduce the vanilla first, since the blue raspberry is the only tart part.",
    compare: "Take out the vanilla and you have Ocean Breeze, which is an official drink with published nutrition. That makes it the safer order when a stand is busy.",
  },
  "black-mamba": {
    flavor: "Passion fruit gives this its bite. Strawberry and blue raspberry are the sweet base, so the drink should land between a berry mix and a tropical punch.",
    change: "Say all three flavors in order, because this name is not on the menu. For something sharper, ask for more passion fruit. For something milder, make strawberry the main flavor.",
    compare: "Brewberry is the official drink built on the same two berries. Razorberry Fizz is another three-fruit order, but it is all berries and uses soda.",
  },
  "bahama-mama": {
    flavor: "Cherry and coconut sit at opposite ends, one bold and one creamy. With no third flavor, how you like coconut will decide whether you like this drink.",
    change: "Pineapple is a natural third flavor if you want it closer to the cocktail that shares its name. Lime works too, and makes it less sweet. Either way it is a custom order, so name each flavor.",
    compare: "Tropic Thunder covers the fruit-juice side of tropical with mango and pineapple. Cherry Limeade Fizz is the one to pick if cherry is what you came for.",
  },
  "midnight-rain": {
    flavor: "Blackberry has an earthier, jam-like character that tones down blue raspberry. It is a berry drink for people who find Brewberry too bright.",
    change: "With only two flavors, there is room for one more. Lavender takes it in a floral direction, and lemon makes the berries taste fresher. Ask for a small if you are trying a change for the first time.",
    compare: "Nightshade is the official drink in the same dark-berry mood, using pomegranate and lavender. Razorberry Fizz keeps the blackberry and leaves out the energy base.",
    more: [
      { title: "How to order it without the name", text: "Say it in this order: size, iced, 7 Energy, blue raspberry and blackberry. That is all a stand needs. Fan names travel unevenly, and someone at the window may never have heard this one or may know it with a different third flavor. Repeating the two flavors settles it." },
      { title: "If they don't have blackberry", text: "Blackberry appears on the official menu in the Blackberry Cobbler smoothie, so it is a fair flavor to ask for. If it has run out, raspberry is the closest swap for tartness, while pomegranate gets nearer to the dark color and flavor. With pomegranate and lavender you have more or less ordered a Nightshade, which is an official drink with published nutrition. For the same two berries without caffeine, ask for them in a 7 Fizz. The soda makes them taste brighter. If you are ordering for someone else, write down the flavors instead of the name, since that is the part the stand needs." },
    ],
  },
  "snickerdoodle-latte": {
    flavor: "Brown sugar cinnamon does nearly everything here. Vanilla fills in the cookie-dough side so the spice doesn't take over the coffee.",
    change: "Hot is the cozier way to order it, even though our copy line starts with iced. For a closer match to the cookie, ask for whipped cream. For less sugar, ask for half sweetness and keep both flavors.",
    compare: "The official Cinnamon Roll breve uses brown sugar cinnamon with white chocolate, so it is richer and sweeter. Choose the latte when you want spice in a lighter milk drink.",
  },
  "raspberry-truffle-latte": {
    flavor: "This follows the filled-chocolate idea: raspberry in the middle, chocolate around it. White chocolate adds sweetness and creaminess, and raspberry keeps the drink from feeling heavy.",
    change: "If you prefer dark chocolate desserts, ask for less white chocolate. It also works as a mocha order if you want more chocolate than flavoring. White chocolate sauce is listed with milk in the guide, so a milk alternative alone won't make this dairy-free.",
    compare: "The nutrition guide also has a Raspberry Truffle listed as a macchiato, which is a different build from this fan latte. Say latte if that is what you want.",
  },
  "smores-latte": {
    flavor: "Each part of the snack has a stand-in: toasted marshmallow for itself, dark chocolate for the bar, and brown sugar cinnamon for the graham cracker.",
    change: "A dark chocolate drizzle adds to the campfire effect. Skip the cinnamon if you want a plain chocolate-marshmallow drink. Important for gluten: the guide lists barley in the toasted marshmallow syrup.",
    compare: "Cookie Butter is the official breve with toasted marshmallow, plus hazelnut and white chocolate. For chocolate without marshmallow, look at the Brunette.",
    more: [
      { title: "Hot or iced?", text: "Hot suits the idea best, since warmth brings out toasted marshmallow and cinnamon. Iced is easier to drink on a warm day but mutes the spice, so ask for a little more cinnamon. The menu also has frozen chillers. If you go that way, describe it as a chiller with these flavors, because a latte is normally poured, not blended." },
      { title: "S'mores cocoa is a different drink", text: "The nutrition guide has a S'mores Cocoa, which is a hot chocolate drink with no caffeine listed in the sugar-free large we could read. It is a better match if you want the campfire flavor without coffee. Say cocoa or latte clearly, since the name alone could mean either. Neither one tells you anything about the calories in the other, so we don't borrow the cocoa's numbers for this page. If you like the idea but want something colder and thicker, the official Rocky Road shake also uses toasted marshmallow, with hazelnut and caramel." },
    ],
  },
  "cookies-and-cream-latte": {
    flavor: "Dark chocolate plays the cookie, white chocolate plays the filling, and cupcake flavor adds a baked, vanilla-frosting note. It is among the sweeter-sounding coffee ideas in this guide.",
    change: "An extra shot helps if three dessert flavors bury the coffee. You can also ask for half sweetness. Order it by flavors, because staff may think of the shake when they hear the name.",
    compare: "The official Cookies & Cream is a shake with the same three flavors. This latte version is the fan take for coffee drinkers.",
  },
  "razorberry-fizz": {
    flavor: "Raspberry and blackberry bring tartness, and strawberry smooths them out. Since every flavor is a berry, the soda tastes like one mixed fruit instead of three separate ones.",
    change: "Lemon is an easy way to brighten it. If you prefer a sweeter drink, make strawberry the lead flavor. Asking for two flavors instead of three also makes the order quicker to say.",
    compare: "Midnight Rain is the blackberry pick on 7 Energy. Pink Mermaid is a gentler official soda, with strawberry, watermelon and coconut.",
  },
  "stargazer-fizz": {
    flavor: "Lime takes the lead over blue raspberry, so this drinks closer to a blue limeade than a candy soda. It is the shortest Fizz order in our fan list.",
    change: "Coconut is the obvious addition and turns it into the official Brew Lagoon. For a sourer soda, add lemon instead. Keep it to two flavors if you want the lime to stay clear.",
    compare: "Cherry Limeade Fizz also uses lime, but with cherry and lemon. Heatwave has more citrus, but on 7 Energy.",
  },
  "cherry-limeade-fizz": {
    flavor: "Using both lemon and lime keeps the cherry from tasting like cough-drop syrup. The citrus comes first, and cherry follows as the sweet part.",
    change: "Drop the lemon for a stricter cherry-lime. Some fan lists make it with lemonade instead of soda, which gives a still, sourer drink, so name the base clearly when you order.",
    compare: "Lemon Drop Fizz is the all-lemon option. On the official lemonade list, Pink Paradise pairs cherry with watermelon and raspberry.",
  },
  "lemon-drop-fizz": {
    flavor: "Cane sugar isn't there for flavor so much as balance. It takes the edge off the lemon and gives the soda the sweet-then-sour order of the candy.",
    change: "You control this one through sweetness: ask for a quarter or half if you want a sharp lemon soda. Add lavender or strawberry if plain lemon sounds too simple.",
    compare: "Heatwave spreads the sour across lemon, lime and orange with 7 Energy. If you don't need bubbles, a plain lemonade order may suit you better.",
  },
};

// Only drink pages with enough original writing are offered to search engines. The rest stay
// reachable for visitors as noindex, follow, and are left out of the sitemap.
const MIN_ORIGINAL_WORDS = 250;
export function originalWordCount(slug: string): number {
  const guide = drinkGuides[slug];
  if (!guide) return 0;
  return [cardTips[slug] ?? "", guide.flavor, guide.change, guide.compare, ...(guide.more ?? []).flatMap((block) => [block.title, block.text])].join(" ").split(/\s+/).length;
}
export const isIndexable = (slug: string) => originalWordCount(slug) >= MIN_ORIGINAL_WORDS;
