import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { flavorIndex, type FlavorUse } from "@/lib/drinks/flavors";

export const metadata: Metadata = {
  alternates: { canonical: "/flavors" },
  title: "7 Brew Flavors List: A to Z | Drive Thru Sips",
  description: "An A to Z list of 7 Brew flavors found in official drinks and fan combinations. Look up a flavor and see which drinks use it.",
};

function Uses({ label, uses }: { label: string; uses: FlavorUse[] }) {
  if (!uses.length) return null;
  return <p><strong>{label}:</strong> {uses.map((use, index) => <span key={`${use.base}-${use.name}`}>{index > 0 && ", "}{use.slug ? <Link className="source-link" href={`/drinks/${use.slug}`}>{use.name}</Link> : use.name} ({use.base})</span>)}</p>;
}

export default function Flavors() {
  const flavors = flavorIndex();
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Flavors", path: "/flavors" }]} />
        <p className="section-label">Flavor lookup</p>
        <h1>7 Brew Flavors<span className="title-period">.</span></h1>
        <p className="editorial-lead">Look up a flavor to see where it already appears. This list covers {flavors.length} flavors from the drinks in this guide, so it isn&apos;t a complete syrup list.</p>
        <nav className="directory-links" aria-label="Flavors A to Z">{flavors.map((entry) => <a key={entry.id} href={`#${entry.id}`}>{entry.flavor}</a>)}</nav>
        <section className="flavor-list" aria-labelledby="flavor-list-title">
          <h2 id="flavor-list-title" className="flavor-list-title">Drinks by flavor</h2>
          {flavors.map((entry) => <article id={entry.id} key={entry.id}><h3>{entry.flavor}</h3><Uses label="Official drinks" uses={entry.official} /><Uses label="Fan combinations" uses={entry.fan} /></article>)}
        </section>
        <section className="editorial-copy">
          <h2>How to use a flavor in your own order</h2>
          <p>Name the size, preparation and base first, then the flavors. For example: “Can I get a medium iced 7 Fizz with strawberry and lime flavors, please?” Flavors can vary by stand, especially ones we found only in fan combinations.</p>
          <h2>Sugar-free flavors</h2>
          <p>The official menu says sugar-free flavor options are available, but we don&apos;t have a confirmed list of every one. The <Link className="source-link" href="/sugar-free">sugar-free page</Link> shows the drinks we could check.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
