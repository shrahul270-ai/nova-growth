import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import FloatingConnect from "./components/FloatingConnect";
import AIVoiceWidget from "./components/AIVoiceWidget";
import GoogleAnalytics from "./components/GoogleAnalytics";
import CookieConsent from "./components/CookieConsent";
import AnimatedBackground from "./components/AnimatedBackground";
import AutoLoginPopup from "./components/AutoLoginPopup";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#5b9bd5",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://balajiprimemedia.in"),
  title: "SEO Agency & Web Development Jaipur | Balaji Prime Media",
  description:
    "Balaji Prime Media is an SEO and Next.js web agency in Jaipur driving organic traffic, white-hat digital PR, and high-performance websites.",
  keywords: [
    "Balaji Prime Media",
    "SEO Agency Jaipur",
    "SEO Agency & Web Development Jaipur",
    "SEO agency in Jaipur",
    "Next.js web development",
    "Next.js web architecture",
    "Technical & Semantic SEO",
    "White-Hat Digital PR",
    "Editorial Media Outreach",
    "Guest Posting DR 50-90+",
    "Editorial Backlinks",
    "Core Web Vitals optimization",
    "Programmatic SEO",
    "E-Commerce SEO",
    "Local SEO Jaipur",
    "Flutter mobile engineering",
    "Full-stack PHP applications",
    "24/7 SLA website maintenance",
    "Free Instant Website SEO Audit",
    "SEO Services USA",
    "Web Development UK",
  ],
  verification: {
    google: "eeg9kD9YKpMbiK9peLhAiYLzjjS7nDfw3sonfKdFrrU",
  },
  alternates: {
    canonical: "https://balajiprimemedia.in",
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
    title: "SEO Agency & Web Development Jaipur | Balaji Prime Media",
    description:
      "Scale organic search rankings, white-hat digital PR, and sub-second Next.js web applications with Balaji Prime Media.",
    url: "https://balajiprimemedia.in",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "Balaji Prime Media - SEO Agency & Web Development Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Agency & Web Development Jaipur | Balaji Prime Media",
    description:
      "Scale organic search rankings, white-hat digital PR, and sub-second Next.js web applications with Balaji Prime Media.",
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
        url: "https://balajiprimemedia.in/images/logo-symbol.png",
        width: 512,
        height: 512,
        caption: "Balaji Prime Media Logo",
      },
      image: "https://balajiprimemedia.in/images/bpm-og-banner.png",
      description:
        "Premier technical SEO, Next.js web development, and white-hat digital PR agency in Jaipur driving organic revenue growth for international and domestic enterprises.",
      telephone: "+917690868932",
      email: "support@balajiprimemedia.in",
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302029",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.8037,
        longitude: 75.8065,
      },
      hasMap: "https://www.google.com/search?sca_esv=8526718378b2d644&sxsrf=AKL5yDjf7ti54iYzfM7v-_60SrSNIp36XQ:1797170325869&q=mmoc+teach+address&ludocid=4876225974114397552&sa=X&ved=2ahUKEwiI5_6WxdCYAxVZluEIHbK6MSkQ6BN6BAg2EAI",
      sameAs: [
        "https://www.facebook.com/balajiprimemedia",
        "https://www.instagram.com/balajiprimemedia",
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
          areaServed: ["US", "GB", "CA", "AU", "AE", "IN", "DE"],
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
      name: "Balaji Prime Media - SEO, Digital PR & Web Development Agency",
      url: "https://balajiprimemedia.in",
      telephone: "+917690868932",
      email: "support@balajiprimemedia.in",
      priceRange: "$$$",
      image: "https://balajiprimemedia.in/images/logo-symbol.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302029",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.8037,
        longitude: 75.8065,
      },
      hasMap: "https://www.google.com/search?sca_esv=8526718378b2d644&sxsrf=AKL5yDjf7ti54iYzfM7v-_60SrSNIp36XQ:1797170325869&q=mmoc+teach+address&ludocid=4876225974114397552&sa=X&ved=2ahUKEwiI5_6WxdCYAxVZluEIHbK6MSkQ6BN6BAg2EAI",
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
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Germany" },
        { "@type": "Country", name: "India" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Core Digital Growth Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Technical SEO & Organic Revenue Scaling",
              description: "Full-funnel keyword clustering, Core Web Vitals optimization, and international SERP domination.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital PR & Editorial Authority Outreach",
              description: "Manual white-hat editorial outreach and brand features on vetted authoritative media.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Next.js & Full-Stack Web Development",
              description: "Headless, sub-second web applications and conversion-optimized digital platforms.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Guest Posting DR 50-90+ & Editorial Backlinks",
              description: "Editorial media outreach, niche-relevant placements, and white-hat link building.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "E-Commerce, Programmatic & Local SEO Jaipur",
              description: "Technical & Semantic SEO, Local SEO Jaipur, Core Web Vitals optimization, and scalable growth.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Flutter Mobile Engineering, PHP & 24/7 SLA Maintenance",
              description: "Cross-platform Flutter mobile apps, full-stack PHP applications, and managed 24/7 SLA uptime.",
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
    <html lang="en" className={`${plusJakarta.variable} overflow-x-hidden max-w-full light`}>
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
      <body className="bg-white text-slate-900 antialiased overflow-x-hidden max-w-full w-full font-sans">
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