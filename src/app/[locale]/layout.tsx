import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { ConsentManager } from "@/components/ConsentManager";
import { DecemberTheme } from "@/components/DecemberTheme";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { defaultLocale, locales } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";
import "../globals.css";

const display = localFont({
  src: "../../assets/fonts/roboto-condensed.ttf",
  weight: "700",
  variable: "--font-display"
});

const body = localFont({
  src: "../../assets/fonts/ibm-plex-sans.ttf",
  weight: "400 700",
  variable: "--font-body"
});

const mono = localFont({
  src: "../../assets/fonts/jetbrains-mono.ttf",
  weight: "400 700",
  variable: "--font-mono"
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale = defaultLocale } = await params;
  return {
    ...createMetadata({ locale }),
    metadataBase: new URL(siteConfig.baseUrl),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" }
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
    }
  };
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWorkSeries",
    name: isEn ? "Rap Sta Bam" : siteConfig.name,
    description: isEn
      ? "Independent DIY hip-hop documentary and studio session series from Heraklion, Crete."
      : siteConfig.description,
    inLanguage: locale,
    locationCreated: {
      "@type": "Place",
      name: isEn ? "Heraklion, Crete" : siteConfig.location
    }
  };

  return (
    <html lang={locale} className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="antialiased">
        <DecemberTheme />
        <Script
          id="project-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main-content" className="skip-link">
          {isEn ? "Skip to content" : "Μετάβαση στο περιεχόμενο"}
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <ConsentManager />
      </body>
    </html>
  );
}
