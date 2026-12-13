import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import FloatingConnect from "./components/FloatingConnect";
import GoogleAnalytics from "./components/GoogleAnalytics";
import CookieConsent from "./components/CookieConsent";
import AnimatedBackground from "./components/AnimatedBackground";
import AutoLoginPopup from "./components/AutoLoginPopup";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-var",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#EAF3FA",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://balajiprimemedia.in"),
  title: "SEO & Web Development Company in Jaipur | Balaji Prime Media",
  description:
    "Balaji Prime Media is an SEO and website development company in Mansarovar, Jaipur helping local businesses rank on Google Search & Maps and launch fast websites.",
  verification: {
    google: "eeg9kD9YKpMbiK9peLhAiYLzjjS7nDfw3sonfKdFrrU",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/logo-symbol.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "SEO & Web Development Company in Jaipur | Balaji Prime Media",
    description:
      "Balaji Prime Media helps Jaipur and Indian businesses rank higher on Google Search & Maps and launch fast, mobile-first Next.js websites.",
    url: "https://balajiprimemedia.in",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "Balaji Prime Media - SEO & Web Development Company in Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO & Web Development Company in Jaipur | Balaji Prime Media",
    description:
      "Balaji Prime Media helps Jaipur and Indian businesses rank higher on Google Search & Maps and launch fast, mobile-first Next.js websites.",
    images: ["/images/bpm-og-banner.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
      "@id": "https://balajiprimemedia.in/#organization",
      name: "Balaji Prime Media",
      legalName: "Balaji Prime Media",
      alternateName: ["BPM Digital Agency", "Balaji Prime Media Jaipur", "Balaji Prime Media Global"],
      url: "https://balajiprimemedia.in",
      logo: {
        "@type": "ImageObject",
        url: "https://balajiprimemedia.in/images/bpm-complete-logo.png",
        width: 1015,
        height: 377,
        caption: "Balaji Prime Media Logo",
      },
      image: "https://balajiprimemedia.in/images/bpm-og-banner.png",
      description:
        "SEO and website development company in Mansarovar, Jaipur helping local businesses and Indian brands rank on Google Search & Maps and launch fast websites.",
      telephone: "+917690868932",
      email: "support@balajiprimemedia.in",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mansarovar",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302020",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.8549,
        longitude: 75.7623,
      },
      hasMap: "https://maps.google.com/?q=Mansarovar,+Jaipur,+Rajasthan+302020",
      sameAs: [
        "https://www.linkedin.com/company/balajiprimemedia",
        "https://x.com/balajiprimemedia",
        "https://wa.me/917690868932",
        "https://t.me/balajiprimemedia",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+917690868932",
          contactType: "customer support",
          email: "support@balajiprimemedia.in",
          availableLanguage: ["English", "Hindi"],
          areaServed: ["IN", "US", "GB", "CA", "AU", "AE"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://balajiprimemedia.in/#website",
      url: "https://balajiprimemedia.in",
      name: "Balaji Prime Media",
      publisher: {
        "@id": "https://balajiprimemedia.in/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://balajiprimemedia.in/blog?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://balajiprimemedia.in/#professionalservice",
      name: "Balaji Prime Media - SEO & Web Development Company in Jaipur",
      url: "https://balajiprimemedia.in",
      telephone: "+917690868932",
      email: "support@balajiprimemedia.in",
      priceRange: "₹₹",
      image: "https://balajiprimemedia.in/images/bpm-complete-logo.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mansarovar",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302020",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.8549,
        longitude: 75.7623,
      },
      hasMap: "https://maps.google.com/?q=Mansarovar,+Jaipur,+Rajasthan+302020",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Jaipur" },
        { "@type": "State", name: "Rajasthan" },
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SEO & Web Development Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Local & Technical SEO Services in Jaipur",
              description: "Google Business Profile optimization, technical site audits, and transparent Google Search Console reporting.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Website Development in Jaipur (Next.js & WordPress)",
              description: "Fast, mobile-first business websites and custom web applications built with clean SEO foundations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital PR & Editorial Outreach",
              description: "White-hat editorial outreach and brand features aligned with Google Search Essentials.",
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable} overflow-x-hidden max-w-full light`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Unified Plus Jakarta Sans Font Scale */}
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {/* Google & Multi-Platform Official Favicon Specifications */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Google Official Preferred Sources Script */}
        <script async src="https://news.google.com/swg/js/v1/publisher.js" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{document.documentElement.classList.remove("dark");document.documentElement.classList.add("light");document.documentElement.classList.add("localhost-tech-theme");}catch(e){}})()`,
          }}
        />
      </head>
      <body className="bg-[#EAF3FA] text-[#020C21] antialiased overflow-x-hidden max-w-full w-full font-sans">
        <GoogleAnalytics />
        {children}
        {/* Consolidated Single Floating Action (Fixes Issue 4: visual noise & overlap) */}
        <FloatingConnect />
        {/* GDPR/CCPA Compliant Cookie Consent Banner */}
        <CookieConsent />
        {/* 10-Second Automatic Sign In / Client Portal Popup */}
        <AutoLoginPopup />
      </body>
    </html>
  );
}