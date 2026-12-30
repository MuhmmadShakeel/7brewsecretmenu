import type { Metadata } from "next";
import "./globals.css";
import { siteOrigin } from "@/lib/site";

// Vercel preview deployments duplicate the live site, so keep them out of search.
const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Drive Thru Sips",
  description: "Find drinks and see what to say at the drive-thru with Drive Thru Sips, an independent 7 Brew guide.",
  applicationName: "Drive Thru Sips",
  openGraph: { type: "website", siteName: "Drive Thru Sips", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: isPreviewDeployment ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-US"><body>{children}</body></html>;
}
