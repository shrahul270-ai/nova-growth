import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Center & Support | Balaji Prime Media",
  description:
    "Get support, onboarding guides, billing help, and technical answers from the Balaji Prime Media team.",
  keywords: [
    "Balaji Prime Media support",
    "Help center",
    "Client onboarding guide",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://balajiprimemedia.in/help-center",
  },
  openGraph: {
    title: "Help Center | Balaji Prime Media",
    description:
      "Support, onboarding guides, and technical answers from Balaji Prime Media.",
    url: "https://balajiprimemedia.in/help-center",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/bpm-og-banner.png", width: 1200, height: 630, alt: "Help Center | Balaji Prime Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help Center | Balaji Prime Media",
    description:
      "Support, onboarding guides, and technical answers from Balaji Prime Media.",
    images: ["/images/bpm-og-banner.png"],
  },
};

export default function HelpCenterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
