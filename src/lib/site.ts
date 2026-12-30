const PREVIEW_ORIGIN = "https://7brewsecretmenu.vercel.app";

// Configure only with a confirmed public HTTPS origin for the deployed site.
function getSiteOrigin(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || PREVIEW_ORIGIN;
  const url = new URL(configured);
  const hostname = url.hostname.toLowerCase();
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash || hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local") || hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "7brewdrinks.com" || hostname.endsWith(".7brewdrinks.com")) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be the confirmed public HTTPS site origin, with no path, credentials, query, or fragment.");
  }
  return new URL(url.origin);
}
export const siteOrigin = getSiteOrigin();
export const editorName = "Drive Thru Sips Editorial Team";
// Set NEXT_PUBLIC_CONTACT_EMAIL to a mailbox someone reads. Until then /contact stays out of search.
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined;
export const publicPaths: readonly string[] = ["/", "/regular-menu", "/energy-drinks", "/fizz-drinks", "/flavors", "/sugar-free", "/drink-ideas", "/nutrition", "/sources", "/guides/how-to-order", "/guides/energy-vs-fizz", "/about", "/privacy-policy", ...(contactEmail ? ["/contact"] : [])];
export function absoluteSiteUrl(path: string): string { return new URL(path, siteOrigin).toString(); }
