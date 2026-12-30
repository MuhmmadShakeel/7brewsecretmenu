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
    more: [
      { title: "Picking a size", text: "The regular iced version is listed at 180 calories and 45 g of sugar in a small, 240 and 58 g in a medium, and 360 and 91 g in a large. Caffeine rises from 67 mg to 105 mg to 133 mg. Going from medium to large adds 33 g of sugar for 28 mg more caffeine, so a medium is the better stop if you mainly want the lift. A small keeps both numbers lowest." },
      { title: "Iced or frozen chiller?", text: "The chiller is listed lower than the iced drink for this one. A regular medium has 180 calories, 46 g of sugar and 55 mg of caffeine frozen, which is about half the caffeine of the iced cup. Choose iced when you want the energy, and frozen when you want a slushy treat. The sugar-free chiller is different again, at 86 mg of caffeine for a medium." },
      { title: "How to say the order", text: "Ocean Breeze is on the printed menu, so the name should be enough. If you want the sugar-free build, put those words first: a medium iced sugar-free Ocean Breeze. If there is any doubt, add the flavors, blue raspberry and coconut, on 7 Energy." },
    ],
  },
  "brewberry": {
    flavor: "Strawberry does the softening in this pair. It makes blue raspberry taste more like mixed berries and less like a blue slush, with no citrus or cream to distract from the fruit.",
    change: "Ask for the sugar-free build if sugar is your concern: a medium iced goes from 57 g to 0 g and from 230 calories to 10. As a frozen chiller, the regular medium has less caffeine than the iced one, 55 mg against 105 mg.",
    compare: "Black Mamba starts with the same two berries and adds passion fruit for extra tartness. Go with Brewberry when you want the simpler, rounder berry drink.",
    more: [
      { title: "Sizes and caffeine", text: "An iced Brewberry is listed with 67 mg of caffeine in a small, 105 mg in a medium and 133 mg in a large. Sugar in the regular version goes from 44 g to 57 g to 87 g. The jump to large is mostly sugar, so think twice if you only want a little more energy. In the sugar-free build, all three iced sizes are listed at 10 calories and 0 g." },
      { title: "Ways to change it", text: "Keep the two berries and adjust the balance. More strawberry makes it rounder, while more blue raspberry pushes it toward candy. A squeeze of citrus is another route: ask for lemon or lime as a third flavor, and expect the published figures to no longer match exactly. If you would rather skip the energy base, the same two flavors can be ordered in a 7 Fizz as a custom soda." },
      { title: "Who it suits", text: "This is a sensible pick for a first 7 Energy order, since both flavors are familiar and neither is floral, nutty or creamy. At the speaker, the name plus your size and iced or frozen is all you should need." },
    ],
  },
  "pixie-stick": {
    flavor: "Almond is the surprise. Orange and pomegranate would be a plain tart-fruit pairing on their own, and almond adds a sweet, marzipan-like note behind them.",
    change: "If almond flavor isn't for you, leave it out and ask for orange and pomegranate in a 7 Energy. That gives you a straightforward citrus drink. Anyone avoiding tree nuts should ask the stand about the almond flavoring before ordering.",
    compare: "Blood Orange uses orange and pomegranate over soda with no almond, so it is the closest caffeine-free relative. Heatwave stays with 7 Energy but is all citrus.",
    more: [
      { title: "Sizes in the guide", text: "Iced, a small is listed at 170 calories and 43 g of sugar, a medium at 230 and 56 g, and a large at 350 and 86 g. Caffeine is 67, 105 and 133 mg. As a frozen chiller the medium drops to 180 calories, 43 g of sugar and 55 mg of caffeine. The guide doesn't name a sugar-free build for this drink." },
      { title: "Where the flavors show up", text: "Orange and pomegranate also make up Blood Orange on the Fizz side, so you can try the fruit pairing there first. Almond is what sets Pixie Stick apart in this guide. It is not the same request as almond milk, which is a milk alternative for coffee drinks. Say almond flavor so nobody mixes the two up." },
      { title: "If you want less sweetness", text: "The menu lists quarter, half, regular and extra sweetness. Half sweet is a good place to start if 56 g of sugar in a medium sounds like a lot. Changing sweetness also changes the nutrition, so treat the published numbers as the standard recipe only. You could also order a small, which keeps the recipe as it is." },
    ],
  },
  "nightshade": {
    flavor: "Lavender makes this the most floral drink in the energy group. Pomegranate keeps it tart, and blue raspberry supplies the familiar fruit so the floral note doesn't stand alone.",
    change: "New to lavender? Ask for it light, or try a small first. A small iced has 180 calories and 67 mg of caffeine, against 230 and 105 mg for a medium. The guide doesn't name a sugar-free Nightshade, so check each flavor if you want to swap.",
    compare: "For the dark-fruit side without flowers, look at Midnight Rain, a fan pairing of blue raspberry and blackberry. For lavender away from energy, the official menu has the Fruit Roll-Up lemonade.",
    more: [
      { title: "Iced or frozen", text: "A regular medium iced Nightshade is listed at 230 calories, 57 g of sugar and 105 mg of caffeine. The frozen chiller is listed at 180 calories, 44 g and 55 mg. A large iced reaches 350 calories and 88 g of sugar with 133 mg of caffeine. If you want the floral flavor with less of everything, a small chiller is the lightest listed choice at 150 calories." },
      { title: "Adjusting the three flavors", text: "You can name which flavor leads. More pomegranate makes the drink more tart and buries the lavender a bit. More blue raspberry makes it taste closer to other blue drinks. Dropping lavender leaves you with blue raspberry and pomegranate, a plainer fruit order that you should describe by its flavors, because it is no longer a Nightshade." },
      { title: "How to order it", text: "Use the name first, since it is printed on the menu. If the person taking your order hesitates, say 7 Energy with blue raspberry, lavender and pomegranate." },
    ],
  },
  "tropic-thunder": {
    flavor: "Mango carries the body and pineapple adds the sharp edge. With no coconut in the mix, it comes across as juice-like fruit instead of a creamy piña colada.",
    change: "Want the creamier beach-drink style? Ask to add coconut. That makes it a custom order, so the listed 230 calories for a medium iced no longer apply exactly. The frozen chiller suits these fruits if you prefer a slushier texture.",
    compare: "Bahama Mama goes tropical through cherry and coconut. If you want mango without an energy base, the menu's Tiki Tango is a mango smoothie with passion fruit and pineapple.",
    more: [
      { title: "What each size carries", text: "Iced, the guide lists 180 calories and 44 g of sugar for a small, 230 and 57 g for a medium, and 350 and 88 g for a large. Caffeine is 67, 105 and 133 mg. The frozen medium is 180 calories, 44 g of sugar and 55 mg of caffeine, so choosing the chiller cuts the caffeine roughly in half. No sugar-free version is named." },
      { title: "Small changes that make sense", text: "Ask for extra pineapple if you like a sharper fruit drink, or extra mango if you want it rounder and sweeter. Lime is an easy third flavor when you want more contrast. Peach is another, though it makes an already sweet pairing sweeter. Once you add anything, tell the stand every flavor, not only the name." },
      { title: "Ordering it", text: "Tropic Thunder is printed on the menu under 7 Energy. Say your size, iced or frozen, and the name. The backup line is a 7 Energy with mango and pineapple." },
    ],
  },
  "sunrise": {
    flavor: "Peach is the soft, sweet half and raspberry is the bright one. It is a gentle entry point if blue raspberry drinks taste too much like candy to you.",
    change: "The guide lists a sugar-free Sunrise. In a large iced, that takes sugar from 88 g to 0 g, and caffeine is 133 mg either way. For a lighter regular order, a small iced has 44 g of sugar.",
    compare: "Peaches N' Cream keeps the peach but swaps raspberry for vanilla and energy for soda. Choose Sunrise when you want fruit with some tartness and a lift.",
    more: [
      { title: "Regular or sugar-free", text: "A medium iced regular Sunrise is listed at 230 calories and 57 g of sugar. The sugar-free build is listed at 10 calories and 0 g. Both show 105 mg of caffeine, so the swap changes sweetness sources and calories, not the lift. Say sugar-free before the name, and confirm the stand has both sugar-free flavors that day." },
      { title: "The frozen version", text: "As a regular chiller, a small is listed with 36 mg of caffeine, a medium with 55 mg and a large with 71 mg, well under the iced numbers. The sugar-free chiller keeps more: a medium is listed at 86 mg. That difference matters if you are counting caffeine, so say iced or frozen clearly and check which figure applies." },
      { title: "Making it your own", text: "Lemon adds a sour edge to the peach, and vanilla takes it in a creamier direction. Both make it a custom order. If you only want one of the fruits, say peach or raspberry in a 7 Energy and skip the name." },
    ],
  },
  "heatwave": {
    flavor: "Three citrus fruits and nothing creamy. Lemon and lime set the sour tone, then orange brings enough sweetness to stop it from tasting like straight lemonade.",
    change: "To push it sharper, ask for more lime. To soften it, ask for extra orange. A medium iced still has 57 g of sugar even though the flavors are sour, so ask for half sweetness if you expect something light. No sugar-free Heatwave is named in the guide.",
    compare: "Lemon Drop Fizz gives you lemon over soda. If you want one berry in with your citrus, Stargazer Fizz combines lime with blue raspberry.",
    more: [
      { title: "How the sizes compare", text: "Iced Heatwave is listed at 180 calories in a small, 230 in a medium and 350 in a large, with 44, 57 and 88 g of sugar. Caffeine runs 67, 105 and 133 mg. The frozen chiller medium is listed at 180 calories, 44 g of sugar and 55 mg of caffeine, so the chiller is the milder option on all three counts." },
      { title: "Sour is not the same as low sugar", text: "Lemon and lime can make a drink sound light, but the listed sugar matches the sweeter fruit drinks on 7 Energy. If that matters, the choices are a smaller size, a lower sweetness level, or a different drink with a sugar-free build in the guide, such as Sunrise, Brewberry or Ocean Breeze. Don't assume a citrus flavor has a sugar-free version at your stand." },
      { title: "Saying the order", text: "Give the size, iced or frozen, then Heatwave. If the name doesn't land, ask for 7 Energy with lemon, lime and orange, in that order." },
    ],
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
    more: [
      { title: "Sugar-free sizes and styles", text: "For the sugar-free build, iced is listed at 150 calories for kids, 230 for small, 380 for medium and 460 for large, with 2 to 7 g of sugar. Caffeine is 60 mg in the kids' cup, 120 mg in a small or medium and 240 mg in a large. Hot runs higher in calories, at 460 for a medium. The frozen chiller is listed much lower, at 170 for a medium with the same 120 mg of caffeine." },
      { title: "How to order it", text: "Brunette is printed on the menu, so give your size, iced, hot or frozen, and the name. Put sugar-free first if you want that build. The backup line is a mocha with hazelnut and caramel. Those last three words are worth remembering, since a stand can make it from them even if the name is missed." },
      { title: "Before you order", text: "Hazelnut is worth asking about if you avoid tree nuts, and caramel may involve dairy, so check the official guide for allergens. Changing the milk to oat, coconut or almond is possible according to the menu, but the listed figures apply only to the standard recipe. If you want less sweetness without losing the flavors, ask for half sweet." },
    ],
  },
  "blood-orange": {
    flavor: "The name describes the effect, not a separate syrup: orange for sweetness and pomegranate for the darker, tart side. Bubbles make both seem sharper.",
    change: "Regular sizes run from 80 calories for a kids' cup to 340 for a large, and all of them are listed with 0 mg of caffeine. A medium has 63 g of sugar, so a kids' or small is the simplest way to cut back. You can also ask for reduced sweetness.",
    compare: "Pixie Stick is almost the same idea with almond on 7 Energy. For citrus without the pomegranate, try the fan-made Lemon Drop Fizz.",
    more: [
      { title: "Iced or frozen chiller", text: "The guide lists the same calories, sugar and caffeine for both styles at every size, so choose by texture. Iced keeps the bubbles and the tart pomegranate clear. The chiller is the slushy choice. A small is listed at 170 calories and 42 g of sugar, about two thirds of the medium." },
      { title: "Changing the fruit", text: "Ask for extra pomegranate to make it darker and more tart, or extra orange for something closer to a classic orange soda. Lime is a simple third flavor if you want it sharper. If you want the caffeine that the soda doesn't have, ask for orange and pomegranate in a 7 Energy and describe it that way. That is a custom order, and the figures on this page apply only to the Fizz." },
      { title: "At the speaker", text: "The name can mislead, so it helps to say Blood Orange Fizz. If the stand asks what is in it, the answer is orange and pomegranate over 7 Fizz. No sugar-free build is named for this drink in the guide." },
    ],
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
    more: [
      { title: "Every size, both builds", text: "Regular iced sizes are listed at 90 calories and 23 g of sugar for kids, 180 and 46 g for small, 270 and 69 g for medium, and 360 and 92 g for large. The sugar-free build is listed at 0 calories and 0 g in every size. Caffeine is 0 mg throughout, iced or frozen, so this is an easy evening order either way." },
      { title: "About the word cream", text: "The listed flavors are peach and vanilla. The menu doesn't print cream as part of the drink, so if you want real cream or cold foam on top, ask for it as a topping. That adds dairy and changes the numbers, including the zero in the sugar-free build. The guide lists soy in cold foam, which is worth knowing if you avoid it." },
      { title: "How to order", text: "Say the size, iced or frozen, then Peaches N' Cream Fizz. For the lighter build, start with sugar-free. The fallback is a 7 Fizz with peach and vanilla flavors." },
    ],
  },
  "brew-lagoon": {
    flavor: "Lime is what separates this from other blue drinks. It cuts across the sweetness of blue raspberry and coconut and gives the soda a cleaner finish.",
    change: "A medium has 250 calories and 64 g of sugar, with 0 mg of caffeine listed. Ask for extra lime if you like it tart, or drop the lime for a softer coconut drink. A kids' size is available at 80 calories.",
    compare: "Without lime and on 7 Energy, you are at Ocean Breeze. Without coconut, you are at Stargazer Fizz, which fans order as blue raspberry and lime.",
    more: [
      { title: "Choosing a size", text: "A kids' Brew Lagoon is listed at 80 calories and 21 g of sugar, a small at 170 and 43 g, a medium at 250 and 64 g, and a large at 340 and 85 g. All sizes show 0 mg of caffeine. The frozen chiller is listed with the same figures as iced, so the size is what moves the numbers. No sugar-free build is named for it." },
      { title: "Balancing three flavors", text: "Blue raspberry is the loudest of the three, coconut is the soft one and lime is the sharp one. Ask for more of whichever you want to notice. If you find coconut heavy in soda, leaving it out gives you the same pair fans call Stargazer Fizz." },
      { title: "How to order", text: "The name is printed on the menu under 7 Fizz. Say your size, iced or frozen, then Brew Lagoon. If needed, list blue raspberry, coconut and lime over 7 Fizz. If you want caffeine with these flavors, say 7 Energy instead and treat it as a custom order." },
    ],
  },
  "brew-frost": {
    flavor: "Vanilla is the reason to choose this one. Blue raspberry and coconut already work together, and vanilla pushes them toward a melted sherbet style.",
    change: "Cold foam or cream is on the menu as a topping and suits the vanilla. It adds dairy, and the guide also lists soy in cold foam. If the drink sounds too sweet, reduce the vanilla first, since the blue raspberry is the only tart part.",
    compare: "Take out the vanilla and you have Ocean Breeze, which is an official drink with published nutrition. That makes it the safer order when a stand is busy.",
    more: [
      { title: "How to order it without the name", text: "Brew Frost is a fan name, so lead with the parts: a medium iced 7 Energy with blue raspberry, vanilla and coconut. Say all three, because leaving out vanilla gets you a different drink. If the person at the window knows Ocean Breeze, you can also ask for one with vanilla added." },
      { title: "Adjusting the balance", text: "Three flavors leave room to steer. For a creamier direction, ask for more vanilla and coconut and consider cream as a topping. For a brighter drink, ask for more blue raspberry and go lighter on the vanilla. Half sweetness is on the menu if the whole thing sounds like too much. The menu also offers frozen chillers, so you can ask for these flavors blended." },
      { title: "Caffeine and sugar", text: "There are no official figures for this combination. The plain 7 Energy base is listed with caffeine, so treat it as an energy drink, not a soda. If you want published numbers, order the official Ocean Breeze and skip the vanilla." },
    ],
  },
  "black-mamba": {
    flavor: "Passion fruit gives this its bite. Strawberry and blue raspberry are the sweet base, so the drink should land between a berry mix and a tropical punch.",
    change: "Say all three flavors in order, because this name is not on the menu. For something sharper, ask for more passion fruit. For something milder, make strawberry the main flavor.",
    compare: "Brewberry is the official drink built on the same two berries. Razorberry Fizz is another three-fruit order, but it is all berries and uses soda.",
    more: [
      { title: "How to order it", text: "Ask for a medium iced 7 Energy with passion fruit, strawberry and blue raspberry. Fan lists don't always agree on names, so the flavors matter more than Black Mamba. If your stand is out of passion fruit, pineapple or lemon can supply a tart note, though it will be a different drink." },
      { title: "Sizes and styles", text: "Our copy line suggests a medium iced, but you can ask for small or large, or for a frozen chiller. A small is a sensible way to try an unfamiliar three-flavor mix. Frozen drinks usually hide some sharpness, so keep it iced if the passion fruit is what you are after." },
      { title: "If you want published numbers", text: "This recipe has no matching entry in the nutrition guide, and we don't estimate one. Brewberry uses the same base with strawberry and blue raspberry and has figures for every listed size, including a sugar-free build. Ordering a Brewberry and adding passion fruit gets you close to this idea, but the added flavor means those numbers no longer apply exactly." },
    ],
  },
  "bahama-mama": {
    flavor: "Cherry and coconut sit at opposite ends, one bold and one creamy. With no third flavor, how you like coconut will decide whether you like this drink.",
    change: "Pineapple is a natural third flavor if you want it closer to the cocktail that shares its name. Lime works too, and makes it less sweet. Either way it is a custom order, so name each flavor.",
    compare: "Tropic Thunder covers the fruit-juice side of tropical with mango and pineapple. Cherry Limeade Fizz is the one to pick if cherry is what you came for.",
    more: [
      { title: "How to order it", text: "The line to say is a medium iced 7 Energy with cherry and coconut. It is short enough that you hardly need the nickname. That is useful, because Bahama Mama is also the name of a mixed drink and staff may not connect it to anything on their side of the counter." },
      { title: "Iced, frozen or soda", text: "Iced keeps the two flavors distinct. A frozen chiller turns them into more of a vacation-style slush. If you don't want caffeine, ask for cherry and coconut in a 7 Fizz instead. Each of those is a custom order, so confirm size and price with the stand." },
      { title: "Setting the sweetness", text: "Both flavors lean sweet and nothing here is sour. Start at half sweetness if that is a concern, or add lime for contrast. The nutrition guide has no entry for this mix, so we list no calories or sugar for it. The plain 7 Energy base does contain caffeine, so count it as an energy drink even though the flavors sound like a soda." },
    ],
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
    more: [
      { title: "How to order it", text: "Say the size, iced or hot, then latte with brown sugar cinnamon and vanilla. Brown sugar cinnamon is one flavor, not two separate ones, so say it as a single phrase. If the stand only knows the nickname for some other mix, the two flavors settle it." },
      { title: "Milk and toppings", text: "Because only two flavors are involved, your milk choice stays noticeable. The menu offers oat, coconut and almond as alternatives. Oat is a natural match for a cookie idea, while coconut adds its own taste. Whipped cream or cold foam can go on top. The guide lists soy in cold foam, and a milk alternative doesn't remove dairy from a topping." },
      { title: "Coffee strength", text: "A latte lets the coffee come through more than a breve with sauce does. Ask for an extra shot if you want it bolder. For a gentler cup, choose a smaller size or ask your stand what it can do about caffeine. We have no matching nutrition row for this fan drink, so we don't quote figures." },
    ],
  },
  "raspberry-truffle-latte": {
    flavor: "This follows the filled-chocolate idea: raspberry in the middle, chocolate around it. White chocolate adds sweetness and creaminess, and raspberry keeps the drink from feeling heavy.",
    change: "If you prefer dark chocolate desserts, ask for less white chocolate. It also works as a mocha order if you want more chocolate than flavoring. White chocolate sauce is listed with milk in the guide, so a milk alternative alone won't make this dairy-free.",
    compare: "The nutrition guide also has a Raspberry Truffle listed as a macchiato, which is a different build from this fan latte. Say latte if that is what you want.",
    more: [
      { title: "How to order it", text: "Ask for a latte with raspberry, chocolate and white chocolate, and give the size and iced or hot first. If the stand asks which chocolate, you can choose dark chocolate for a deeper taste, keeping white chocolate as the second sauce. Say the word latte so it isn't taken as a macchiato." },
      { title: "Hot, iced or frozen", text: "Hot suits a truffle idea, since warmth brings the two chocolates forward. Iced makes the raspberry stand out more. The menu also has frozen chillers; describe it as a chiller with these flavors if you want it blended. A chiller reads more like dessert than a morning coffee." },
      { title: "Keeping it from getting too sweet", text: "Three sweet flavors add up quickly. Half or quarter sweetness is the simplest fix, and an extra shot gives the chocolate something bitter to lean on. Another option is to drop plain chocolate and keep only raspberry with white chocolate, which makes a lighter-tasting order. We have no official nutrition for this combination." },
    ],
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
    more: [
      { title: "How to order it", text: "Name the size, iced or hot, latte, then dark chocolate, white chocolate and cupcake. Cupcake is a flavor name here, not a bakery item, so say cupcake flavor if the order sounds confusing. Leading with the word latte matters, because the shake of the same name is a different drink." },
      { title: "Adjusting the three flavors", text: "For a stronger cookie effect, ask for more dark chocolate. For more of the creamy filling, lean on the white chocolate. If cupcake sounds like too much, leave it out and you have a plain dark and white chocolate latte. Whipped cream is the obvious topping if you want it closer to dessert." },
      { title: "Things to check", text: "The guide lists milk in white chocolate sauce, so swapping the milk won't make this dairy-free. There is no matching nutrition entry for the latte, and figures for a shake or another chocolate drink would not transfer, so we show none. If you are watching sugar, ask for a smaller size and lower sweetness." },
    ],
  },
  "razorberry-fizz": {
    flavor: "Raspberry and blackberry bring tartness, and strawberry smooths them out. Since every flavor is a berry, the soda tastes like one mixed fruit instead of three separate ones.",
    change: "Lemon is an easy way to brighten it. If you prefer a sweeter drink, make strawberry the lead flavor. Asking for two flavors instead of three also makes the order quicker to say.",
    compare: "Midnight Rain is the blackberry pick on 7 Energy. Pink Mermaid is a gentler official soda, with strawberry, watermelon and coconut.",
    more: [
      { title: "How to order it", text: "Ask for a medium iced 7 Fizz with blackberry, strawberry and raspberry. Some people may picture a different red-fruit drink when they hear Razorberry, so the three flavors are the safest way to say it. Add 7 Fizz clearly, or you might be offered it on the energy base." },
      { title: "Choosing a style", text: "Iced is our suggested version and keeps the soda lively. A frozen chiller gives you a mixed-berry slush. A smaller cup is enough if you just want to see whether you like the combination. Stands may run out of one berry; with any two of the three you still have a working order, so decide in advance which one you would give up." },
      { title: "Sugar and caffeine", text: "Plain 7 Fizz is listed with no sugar and no caffeine. The three flavors are what add sweetness, and we have no official total for this mix. Ask for lower sweetness or about sugar-free flavors, and don't assume all three berries come that way." },
    ],
  },
  "stargazer-fizz": {
    flavor: "Lime takes the lead over blue raspberry, so this drinks closer to a blue limeade than a candy soda. It is the shortest Fizz order in our fan list.",
    change: "Coconut is the obvious addition and turns it into the official Brew Lagoon. For a sourer soda, add lemon instead. Keep it to two flavors if you want the lime to stay clear.",
    compare: "Cherry Limeade Fizz also uses lime, but with cherry and lemon. Heatwave has more citrus, but on 7 Energy.",
    more: [
      { title: "How to order it", text: "Say the size, iced, 7 Fizz, then blue raspberry and lime. With only two flavors, this is one of the easiest fan drinks to order without using the nickname at all. If you do say Stargazer and get a blank look, go straight to the flavors." },
      { title: "Setting the lime", text: "Ask for extra lime if you want a sharper, limeade-style soda. Ask for light lime if you mostly want blue raspberry with a fresh finish. Sweetness can be set at quarter, half, regular or extra, which changes how sour the lime seems." },
      { title: "Related orders", text: "The same pair on 7 Energy gives you a caffeinated version, which is a custom order. The official Brew Lagoon adds coconut to these two flavors and has published figures, so it is the better pick if you want to know calories and sugar before you buy. We don't list numbers for Stargazer itself, since no guide entry matches it. A frozen chiller is another way to take it if you prefer a slush." },
    ],
  },
  "cherry-limeade-fizz": {
    flavor: "Using both lemon and lime keeps the cherry from tasting like cough-drop syrup. The citrus comes first, and cherry follows as the sweet part.",
    change: "Drop the lemon for a stricter cherry-lime. Some fan lists make it with lemonade instead of soda, which gives a still, sourer drink, so name the base clearly when you order.",
    compare: "Lemon Drop Fizz is the all-lemon option. On the official lemonade list, Pink Paradise pairs cherry with watermelon and raspberry.",
    more: [
      { title: "How to order it", text: "Ask for a medium iced 7 Fizz with cherry, lime and lemon. Say Fizz if you want bubbles, since limeade can sound like a lemonade-based drink. If you do want the still version, ask for those flavors with lemonade and expect a sweeter, fuller result." },
      { title: "Tuning the citrus", text: "For more bite, ask for extra lime. For more candy-like fruit, ask for extra cherry. Dropping to one citrus makes the order simpler and the cherry clearer. The menu lists four sweetness levels, so half sweetness is an option if you want the sourness to lead." },
      { title: "Frozen and other options", text: "A frozen chiller works well for a drive-in style cherry-lime slush. If you are after caffeine, the same three flavors can go in a 7 Energy as a custom order. The nutrition guide has no entry for this combination, so we don't publish calories or sugar, and we don't borrow numbers from another Fizz drink with different flavors." },
      { title: "Choosing a size", text: "Our copy line suggests a medium, which leaves room to taste all three flavors. A small is a fair first try, and a large suits sharing or a long drive. Whatever you pick, say the size before the flavors so the order is clear the first time." },
    ],
  },
  "lemon-drop-fizz": {
    flavor: "Cane sugar isn't there for flavor so much as balance. It takes the edge off the lemon and gives the soda the sweet-then-sour order of the candy.",
    change: "You control this one through sweetness: ask for a quarter or half if you want a sharp lemon soda. Add lavender or strawberry if plain lemon sounds too simple.",
    compare: "Heatwave spreads the sour across lemon, lime and orange with 7 Energy. If you don't need bubbles, a plain lemonade order may suit you better.",
    more: [
      { title: "How to order it", text: "Say the size, iced, 7 Fizz, then lemon and cane sugar. Cane sugar is listed as a flavor in this recipe, so mention it; lemon alone gives a sharper soda. If your stand doesn't carry cane sugar as an add-in, ask what it uses to sweeten and set the level from there." },
      { title: "Making it sweeter or sharper", text: "Regular sweetness keeps it close to the candy idea. Extra pushes it further. Quarter sweetness turns it into something closer to sparkling lemon water with a hint of sugar. Asking for more lemon is the other way to add bite without changing anything else." },
      { title: "Sugar and caffeine", text: "This order is built around sugar, so it is not the pick if you are cutting back, and asking for a sugar-free swap would change the whole idea. Plain 7 Fizz is listed with 0 mg of caffeine. The finished recipe has no official entry, so we show no calorie or sugar figures. Ask the stand if you need more detail." },
    ],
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
