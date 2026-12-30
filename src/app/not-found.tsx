import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "Page Not Found | Drive Thru Sips" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-page">
        <h1>Page not found<span className="title-period">.</span></h1>
        <p className="editorial-lead">That page doesn&apos;t exist or has moved.</p>
        <p><Link className="source-link" href="/">Browse the secret menu</Link> or see the <Link className="source-link" href="/regular-menu">regular menu guide</Link>.</p>
      </main>
      <SiteFooter />
    </>
  );
}
