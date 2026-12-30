import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { absoluteSiteUrl } from "@/lib/site";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ trail }: { trail: readonly Crumb[] }) {
  const crumbs = [{ name: "Secret menu", path: "/" }, ...trail];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>{crumbs.map((crumb, index) => <li key={crumb.path}>{index === crumbs.length - 1 ? <span aria-current="page">{crumb.name}</span> : <Link href={crumb.path}>{crumb.name}</Link>}</li>)}</ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: absoluteSiteUrl(crumb.path) })) }} />
    </nav>
  );
}
