import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ — SEO, Web Development & Pricing | Balaji Prime Media",
  description:
    "Answers to frequently asked questions about Balaji Prime Media SEO campaigns, Next.js web development, guest posting, turnaround times, and pricing.",
  keywords: [
    "Balaji Prime Media FAQ",
    "SEO agency FAQ",
    "Web development pricing FAQ",
    "Guest posting questions",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://balajiprimemedia.in/faq",
  },
  openGraph: {
    title: "FAQ | Balaji Prime Media",
    description:
      "Frequently asked questions about our SEO, web development, digital PR, and pricing.",
    url: "https://balajiprimemedia.in/faq",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/bpm-og-banner.png", width: 1200, height: 630, alt: "FAQ | Balaji Prime Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ | Balaji Prime Media",
    description:
      "Frequently asked questions about our SEO, web development, digital PR, and pricing.",
    images: ["/images/bpm-og-banner.png"],
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
