import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { business } from "@/config/business";
import { fullAddress } from "@/lib/utils";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ChatWidget from "@/components/layout/ChatWidget";
import MobileBar from "@/components/layout/MobileBar";
import DayClock from "@/components/layout/DayClock";
import JsonLd from "@/components/layout/JsonLd";

// Self-hosted fonts (Young Serif + Figtree, both SIL Open Font License). Swap files in /app/fonts to rebrand.
const heading = localFont({ src: "./fonts/YoungSerif-Regular.woff2", weight: "400", variable: "--font-heading", display: "swap" });
const body = localFont({ src: "./fonts/Figtree-Variable.woff2", weight: "300 900", variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: business.seo.title, template: `%s | ${business.name}` },
  description: business.seo.description,
  keywords: business.seo.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: business.locale,
    url: business.siteUrl,
    siteName: business.name,
    title: business.seo.title,
    description: business.seo.description,
    images: [{ url: business.seo.ogImage, width: 1200, height: 630, alt: business.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: business.seo.title,
    description: business.seo.description,
    images: [business.seo.ogImage],
  },
  other: { "business:contact_data:street_address": fullAddress() },
};

export const viewport: Viewport = {
  themeColor: business.colors.cream,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const c = business.colors;
const brandVars = {
  "--brand-cream": c.cream,
  "--brand-paper": c.paper,
  "--brand-ink": c.ink,
  "--brand-roast": c.roast,
  "--brand-line": c.line,
  "--brand-accent": c.accent,
  "--brand-accent-ink": c.accentInk,
  "--g-dawn": c.dawn,
  "--g-morning": c.morning,
  "--g-noon": c.noon,
  "--g-golden": c.golden,
  "--g-dusk": c.dusk,
  "--g-night": c.night,
  "--g-evening": c.evening,
} as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={brandVars} className={`${heading.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-paper focus:px-4 focus:py-2">
          Skip to content
        </a>
        <JsonLd />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <DayClock />
        <WhatsAppButton />
        <ChatWidget />
        <MobileBar />
      </body>
    </html>
  );
}
