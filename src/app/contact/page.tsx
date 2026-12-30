import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactEmail } from "@/components/contact-email";
import { JsonLd } from "@/components/json-ld";
import { absoluteSiteUrl, contactEmail, editorName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us & Report a Correction | Drive Thru Sips",
  description: "Contact the Drive Thru Sips Editorial Team to report a menu correction, suggest a drink or ask about the site.",
  ...(contactEmail ? {} : { robots: { index: false, follow: true } }),
};

const topics = [
  { subject: "Correction", title: "Report a correction", text: "A flavor, base, size or nutrition figure that looks wrong." },
  { subject: "Drink suggestion", title: "Suggest a drink", text: "A fan combination you think belongs in the guide." },
  { subject: "Site question", title: "Ask about the site", text: "How we check drinks, privacy, or a page that isn\u2019t working." },
];

export default function Contact() {
  return (
    <>
      <SiteHeader />
      <JsonLd data={{ "@type": "ContactPage", name: "Contact Drive Thru Sips", url: absoluteSiteUrl("/contact"), inLanguage: "en-US", ...(contactEmail ? { mainEntity: { "@type": "Organization", name: editorName, url: absoluteSiteUrl("/about"), contactPoint: { "@type": "ContactPoint", contactType: "editorial", email: contactEmail, availableLanguage: "English" } } } : {}) }} />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Contact", path: "/contact" }]} />
        <p className="section-label">Get in touch</p>
        <h1>Contact Us<span className="title-period">.</span></h1>
        <p className="editorial-lead">Send corrections, drink suggestions and questions about this site to <ContactEmail />.</p>
        <aside className="unofficial-notice" aria-label="Unofficial site notice"><p><strong>This is not 7 Brew.</strong> For orders, refunds, rewards, jobs or a problem at a stand, use <a className="source-link" href="https://7brew.com/support">7 Brew&apos;s support page</a>.</p></aside>
        <section className="editorial-copy">
          <h2>What can we help with?</h2>
          <ul className="variant-list">{topics.map((topic) => <li key={topic.subject}><strong>{contactEmail ? <a className="source-link" href={`mailto:${contactEmail}?subject=${encodeURIComponent(topic.subject)}`}>{topic.title}</a> : topic.title}</strong><span>{topic.text}</span></li>)}</ul>
          <h2>Reporting a correction</h2>
          <p>It helps to include:</p>
          <ul className="source-list">
            <li>the drink name or page address</li>
            <li>what looks wrong</li>
            <li>where you saw the right information, such as a menu photo with its date and city</li>
          </ul>
          <p>We check corrections against <Link className="source-link" href="/sources">our sources</Link> before changing a page.</p>
          <h2>Suggesting a fan combination</h2>
          <p>Send the base, every flavor and where the recipe came from. We can only add drinks we can describe clearly.</p>
          <h2>Before you email</h2>
          <p>See <Link className="source-link" href="/guides/how-to-order">how to order</Link> or <Link className="source-link" href="/sources">how we verify drinks</Link>. Your question may already be answered there.</p>
          <p>If you email us, please leave out sensitive personal information. Our <Link className="source-link" href="/privacy-policy">privacy policy</Link> explains how we use what you send.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
