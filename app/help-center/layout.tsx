import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Help Center & Support Desk | Balaji Prime Media Jaipur",
  description:
    "Access onboarding guides, Google Search Console setup steps, billing FAQs, and direct support from Balaji Prime Media in Jaipur.",
  alternates: {
    canonical: "https://balajiprimemedia.in/help-center",
  },
  openGraph: {
    title: "Client Help Center & Support Desk | Balaji Prime Media",
    description:
      "Onboarding documentation, Search Console access instructions, billing support, and direct contact channels.",
    url: "https://balajiprimemedia.in/help-center",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
};

export default function HelpCenterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
