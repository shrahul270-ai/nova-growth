import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Jaipur SEO, Local Search & Web Development Blog | Balaji Prime Media",
  description:
    "Practical guides on Jaipur local SEO, Google Business Profile optimization, technical Search Console audits, and fast Next.js web development.",
  alternates: {
    canonical: "https://balajiprimemedia.in/blog",
  },
  openGraph: {
    title: "Jaipur SEO, Local Search & Web Development Blog | Balaji Prime Media",
    description:
      "Practical guides on Jaipur local SEO, Google Business Profile optimization, technical Search Console audits, and fast Next.js web development.",
    url: "https://balajiprimemedia.in/blog",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://balajiprimemedia.in/images/blog/ecommerce-seo-scaling.jpg",
        secureUrl: "https://balajiprimemedia.in/images/blog/ecommerce-seo-scaling.jpg",
        width: 1200,
        height: 630,
        alt: "Balaji Prime Media SEO & Web Development Blog",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaipur SEO, Local Search & Web Development Blog | Balaji Prime Media",
    description:
      "Practical guides on Jaipur local SEO, Google Business Profile optimization, technical Search Console audits, and fast Next.js web development.",
    site: "@balajiprimemedia",
    creator: "@balajiprimemedia",
    images: ["https://balajiprimemedia.in/images/blog/ecommerce-seo-scaling.jpg"],
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
