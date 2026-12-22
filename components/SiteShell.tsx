import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "@/app/globals.css";
import Sprite from "@/components/Sprite";
import Header from "@/components/Header";
import LegacyHashRedirect from "@/components/LegacyHashRedirect";
import FooterView from "@/components/views/FooterView";
import ProtoBannerView from "@/components/views/ProtoBannerView";
import MobileCtaView from "@/components/views/MobileCtaView";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

// Self-hosted font files (the prototype loaded these from Google Fonts). Latin subset, OFL licensed.
const montserrat = localFont({
  src: [
    { path: "../app/fonts/montserrat-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/montserrat-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});
const openSans = localFont({
  src: [
    { path: "../app/fonts/open-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/open-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/open-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/open-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-open-sans",
  display: "swap",
});

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "SurgeonFinder.co — The Connected Surgical Ecosystem", template: `%s | ${SITE_NAME}` },
  description: "Find surgical specialists, navigate professional referrals and access education and practice resources in one connected platform.",
  openGraph: { siteName: SITE_NAME, locale: "en_AU", type: "website" },
};

/* Shared page shell for the two root layouts, app/(ads) and app/(private).
   Moving between two root layouts makes the browser do a full page load, so Google's ad script
   never carries over from an (ads) page to a (private) one. Pages that handle patient, referral
   or enquiry details (including surgeon profiles, which have an enquiry form) belong in (private). */
export default function SiteShell({ children, ads }: { children: ReactNode; ads: boolean }) {
  return (
    <html lang="en-AU" className={`${montserrat.variable} ${openSans.variable}`}>
      {ads && (
        <head>
          {/* Google AdSense. The matching seller line is in public/ads.txt. */}
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4176965706668961"
            crossOrigin="anonymous"
          />
        </head>
      )}
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Sprite />
        <ProtoBannerView />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <FooterView />
        <MobileCtaView />
        <LegacyHashRedirect />
        <Analytics />
      </body>
    </html>
  );
}
