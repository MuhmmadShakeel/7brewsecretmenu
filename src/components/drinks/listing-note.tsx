import Link from "next/link";

// Shown once per listing so cards don't repeat it.
export function ListingNote() {
  return <p className="listing-note">Availability varies by stand. Nutrition is for the standard recipe in 7 Brew&apos;s November 2026 guide and appears only for official drinks we could match. “Order by flavors” means the name isn&apos;t on the official menu. <Link className="source-link" href="/sources">How we verify drinks</Link></p>;
}
