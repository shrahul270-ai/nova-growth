import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule a Strategy Call | Balaji Prime Media",
  description:
    "Book a free strategy discovery call with Balaji Prime Media for SEO, Next.js web development, or digital PR growth.",
  keywords: [
    "Schedule SEO consultation",
    "Book strategy call",
    "Balaji Prime Media consultation",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://balajiprimemedia.in/schedule-meeting",
  },
  openGraph: {
    title: "Schedule a Strategy Call | Balaji Prime Media",
    description:
      "Book a free strategy discovery call with our SEO and web engineering team.",
    url: "https://balajiprimemedia.in/schedule-meeting",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/bpm-og-banner.png", width: 1200, height: 630, alt: "Schedule a Strategy Call | Balaji Prime Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schedule a Strategy Call | Balaji Prime Media",
    description:
      "Book a free strategy discovery call with our SEO and web engineering team.",
    images: ["/images/bpm-og-banner.png"],
  },
};

export default function ScheduleMeetingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
