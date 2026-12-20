import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "SEO, Web Development & Growth Services | Balaji Prime Media",
  description:
    "Explore our full-funnel digital growth services: Data-Driven SEO, ultra-fast Next.js web development, editorial link building, and digital PR for global brands.",
  keywords: [
    "SEO Agency & Web Development Jaipur",
    "Technical & Semantic SEO",
    "Next.js web architecture",
    "E-Commerce SEO",
    "Programmatic SEO",
    "Local SEO Jaipur",
    "Core Web Vitals optimization",
    "Flutter mobile engineering",
    "Full-stack PHP applications",
    "24/7 SLA website maintenance",
    "Balaji Prime Media services",
  ],
  alternates: {
    canonical: "https://balajiprimemedia.in/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "SEO, Web Development & Growth Services | Balaji Prime Media",
    description:
      "Full-funnel digital growth services: Data-Driven SEO, ultra-fast Next.js web development, editorial link building, and digital PR.",
    url: "https://balajiprimemedia.in/services",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "SEO, Web Development & Growth Services | Balaji Prime Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO, Web Development & Growth Services | Balaji Prime Media",
    description:
      "Full-funnel digital growth services: Data-Driven SEO, ultra-fast Next.js web development, editorial link building, and digital PR.",
    images: ["/images/bpm-og-banner.png"],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
