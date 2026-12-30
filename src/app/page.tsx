import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DrinkBrowser } from "@/components/drinks/drink-browser";
import { JsonLd } from "@/components/json-ld";
import { PrintButton } from "@/components/print-button";
import { drinks, isFan } from "@/lib/drinks";
import { homeFaqs } from "@/lib/faq";
import { absoluteSiteUrl, editorName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "7 Brew Secret Menu: Drinks List by Flavor | Drive Thru Sips",
  description: "Browse the 7 Brew Secret Menu by flavor or base. See fan combinations, labeled official drinks and an order line you can copy for the drive-thru.",
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <JsonLd data={{ "@type": "WebSite", name: "Drive Thru Sips", url: absoluteSiteUrl("/"), inLanguage: "en-US", publisher: { "@type": "Organization", name: editorName, url: absoluteSiteUrl("/about") } }} />
      <JsonLd data={{ "@type": "FAQPage", mainEntity: homeFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }} />
      <main id="main-content">
        <section className="drinks-section" id="drinks" aria-label="Browse drinks"><DrinkBrowser drinks={drinks} /></section>
        <section className="editorial-section" id="more-categories" aria-labelledby="categories-title">
          <div className="page-width">
            <p className="section-label">Not coffee, energy or soda?</p>
            <h2 id="categories-title">Chai, matcha, lemonade and shakes</h2>
            <p className="section-note">We don&apos;t have verified fan combinations for these yet, so each link goes to the official drinks with help choosing one.</p>
            <div className="guide-grid">
              <Link href="/regular-menu#chai"><strong>Chai</strong><span>Brewchata, Sugar Cookie and Salted Honey, plus what sugar-free really means here →</span></Link>
              <Link href="/regular-menu#matcha"><strong>Matcha</strong><span>Strawberry, Cereal Milk and Cloud 9, with tips for a first matcha →</span></Link>
              <Link href="/regular-menu#lemonade"><strong>Lemonade</strong><span>Four flavor mixes, from floral Fruit Roll-Up to creamy Key Lime Pie →</span></Link>
              <Link href="/regular-menu#shakes"><strong>Shakes</strong><span>Rocky Road, Cookies &amp; Cream, Orange Sherbet and Birthday Cake →</span></Link>
            </div>
          </div>
        </section>
        <section className="editorial-section" aria-labelledby="ordering-guide-title">
          <div className="page-width">
            <p className="section-label">First time?</p>
            <h2 id="ordering-guide-title">Order it in three steps</h2>
            <ol className="ordering-steps">
              <li><h3>Choose your drink</h3><p>Find a flavor combination you like and check its documented base.</p></li>
              <li><h3>Make it yours</h3><p>Pick a documented size and preparation, along with any available option.</p></li>
              <li><h3>Bring your order</h3><p>Read or show the order line at the drive-thru. Your stand can confirm what&apos;s available.</p></li>
            </ol>
            <p className="section-more"><Link className="source-link" href="/guides/how-to-order">Read the full guide to ordering at 7 Brew</Link></p>
          </div>
        </section>
        <section className="editorial-section" aria-labelledby="verify-title">
          <div className="page-width">
            <p className="section-label">Where this comes from</p>
            <h2 id="verify-title">How we verify drinks</h2>
            <p className="verify-note">We check official drinks against 7 Brew&apos;s printed menu and November 2026 nutrition guide. Fan combinations come from a public fan list and are always labeled. We haven&apos;t taste-tested the drinks or confirmed them at a stand, and we say so. <Link className="source-link" href="/sources">Read our full method</Link> or <Link className="source-link" href="/about">learn who we are</Link>.</p>
          </div>
        </section>
        <section className="editorial-section" aria-labelledby="explore-title">
          <div className="page-width">
            <p className="section-label">Keep exploring</p>
            <h2 id="explore-title">More ways to choose</h2>
            <div className="guide-grid">
              <Link href="/flavors"><strong>7 Brew flavors list</strong><span>Look up a flavor and see which drinks use it →</span></Link>
              <Link href="/regular-menu"><strong>Official 7 Brew menu</strong><span>Originals, lemonades, smoothies, shakes and more →</span></Link>
              <Link href="/sugar-free"><strong>Sugar-free drinks</strong><span>Compare builds named in the official guide →</span></Link>
              <Link href="/drink-ideas"><strong>Drinks to try</strong><span>Short picks by taste, including non-coffee →</span></Link>
            </div>
          </div>
        </section>
        <section className="editorial-section print-section" id="order-sheet" aria-labelledby="order-sheet-title">
          <div className="page-width">
            <p className="section-label">Take it with you</p>
            <h2 id="order-sheet-title">Printable secret menu order sheet</h2>
            <p className="section-note">Print this page or save it as a PDF. At the speaker, say your size, iced or hot, the base, then the flavors. These are fan combinations, not official menu items. Your stand can confirm what it can make.</p>
            <PrintButton />
            <div className="table-scroll"><table className="data-table"><thead><tr><th scope="col">Drink</th><th scope="col">Base</th><th scope="col">Flavors to ask for</th></tr></thead><tbody>
              {drinks.filter(isFan).map((drink) => <tr key={drink.slug}><th scope="row">{drink.name}</th><td>{drink.bases[0]}</td><td>{drink.flavors.join(", ")}</td></tr>)}
            </tbody></table></div>
          </div>
        </section>
        <section className="editorial-section faq-section" aria-labelledby="faq-title">
          <div className="page-width faq-layout">
            <div><p className="section-label">Good to know</p><h2 id="faq-title">Secret menu questions</h2></div>
            <div className="faq-list">{homeFaqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}{faq.link && <> <Link href={faq.link.href}>{faq.link.label}</Link></>}</p></div>)}</div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
