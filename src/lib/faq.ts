// Shown on the homepage and used for its FAQPage structured data, so both always match.
export type Faq = { question: string; answer: string; link?: { label: string; href: string } };

export const homeFaqs: readonly Faq[] = [
  { question: "Does 7 Brew have an official secret menu?", answer: "Not that we could find. The names here labeled as fan combinations are flavor mixes shared by customers. Official drinks are labeled separately and match 7 Brew's printed menu.", link: { label: "How we verify drinks", href: "/sources" } },
  { question: "What if the stand doesn't recognize a drink name?", answer: "Leave out the name. Say your size, iced or hot, the base, and then the flavors. Every order line on this site includes them.", link: { label: "How to order at 7 Brew", href: "/guides/how-to-order" } },
  { question: "How do I check which sugar-free options are available?", answer: "Use the Sugar-Free Options button to see drinks with a sugar-free build named in the nutrition guide. The label doesn't always mean 0 g of sugar, and stands can run out of a flavor, so confirm when you order.", link: { label: "Compare sugar-free drinks", href: "/sugar-free" } },
  { question: "Where does the nutrition information come from?", answer: "It comes from 7 Brew's nutrition guide dated November 24, 2026. We show a figure only when the drink, size, preparation and build match. We don't estimate numbers for fan combinations.", link: { label: "See the nutrition table", href: "/nutrition" } },
];
