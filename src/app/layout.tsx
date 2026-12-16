import type { Metadata } from "next";
import { ViewTransition } from "react";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { site } from "@/config/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} (AGA)`, template: `%s | ${site.shortName}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    description: site.description,
    sameAs: Object.values(site.social).filter(Boolean),
  };
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Show the AGA cover once per browser session, so a reload or remount never replays it. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('aga-loader'))document.documentElement.classList.add('no-loader');else sessionStorage.setItem('aga-loader','1')}catch(e){}" }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Loader />
        <Header />
        <div className="page-settle flex flex-1 flex-col">
          <ViewTransition enter="page-in" exit="page-out" default="none">
            <main id="main" className="flex-1">{children}</main>
          </ViewTransition>
          <Footer />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {plausible && (
          <Script defer data-domain={plausible} src="https://plausible.io/js/script.tagged-events.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
