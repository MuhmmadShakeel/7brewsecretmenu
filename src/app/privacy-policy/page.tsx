import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactEmail } from "@/components/contact-email";
import { editorName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy | Drive Thru Sips",
  description: "What information Drive Thru Sips handles, including hosting logs, search links and email, and what the site does not collect.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page"><Breadcrumbs trail={[{ name: "Privacy policy", path: "/privacy-policy" }]} />
        <p className="section-label">Your information</p>
        <h1>Privacy Policy<span className="title-period">.</span></h1>
        <p className="editorial-lead">You can use Drive Thru Sips without an account. We don&apos;t run ads, analytics or tracking cookies on this site.</p>
        <p className="detail-small">Effective December 30, 2026. Maintained by the {editorName}.</p>
        <section className="editorial-copy">
          <h2>The short version</h2>
          <ul className="source-list">
            <li>No account, sign-up or payment.</li>
            <li>No ads, analytics or tracking cookies.</li>
            <li>Our host processes basic technical data to deliver pages.</li>
            <li>If you email us, we use your message to reply and check corrections.</li>
          </ul>
          <h2>Who this policy covers</h2>
          <p>This policy covers Drive Thru Sips, an unofficial and independent guide. It is not a 7 Brew website and does not cover 7 Brew&apos;s websites, app, rewards program or stands.</p>
          <h2>What we don&apos;t collect</h2>
          <p>The site has no sign-up, checkout or contact form. Our pages don&apos;t set cookies or save information in your browser&apos;s storage. We don&apos;t sell personal information.</p>
          <h2>Hosting logs</h2>
          <p>The site is hosted by Vercel. Like most hosts, Vercel may process technical details when you load a page, such as your IP address, browser type, the page requested and the time. This is used to deliver and protect the site. See <a className="source-link" href="https://vercel.com/legal/privacy-policy">Vercel&apos;s privacy policy</a>.</p>
          <h2>Search and filters</h2>
          <p>Drink search runs in your browser. Your search words and filters are added to the page address so you can share or reload the results. If you reload or share that address, it is sent to our host like any other page request. Please don&apos;t type personal information in the search box.</p>
          <h2>Copy order button</h2>
          <p>This button places the order line on your device&apos;s clipboard. It doesn&apos;t read your clipboard or send us what you copied.</p>
          <h2>Do Not Track</h2>
          <p>We don&apos;t track visitors across other websites, so the site works the same way whether or not your browser sends a Do Not Track signal.</p>
          <h2>If you email us</h2>
          <p>We receive your email address and whatever you include. We use it to reply and to check corrections. You can ask us to delete your message.</p>
          <h2>How long we keep messages</h2>
          <p>We keep an email only as long as we need it to reply, check a correction or meet a legal duty.</p>
          <h2>Your choices and rights</h2>
          <p>You can ask what information we hold from your messages, and ask us to correct or delete it. Depending on where you live, such as California and some other US states, you may have further privacy rights. Contact us to make a request.</p>
          <h2>Security</h2>
          <p>The site is served over HTTPS. No method of sending or storing information is completely secure, so please don&apos;t email sensitive details.</p>
          <h2>Links to other sites</h2>
          <p>We link to 7 Brew and other sources. Those sites have their own privacy practices.</p>
          <h2>Children</h2>
          <p>This site is for a general audience. We don&apos;t knowingly collect personal information from children under 13.</p>
          <h2>Changes</h2>
          <p>If we add analytics, advertising or anything else that changes how information is handled, we&apos;ll update this page and its date first.</p>
          <h2>Privacy questions</h2>
          <p>Contact us at <ContactEmail />, or see the <Link className="source-link" href="/contact">contact page</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
