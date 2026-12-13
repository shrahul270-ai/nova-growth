import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Feedback & Service Commitments | Balaji Prime Media Jaipur",
  description:
    "Share feedback on your SEO or website development project with Balaji Prime Media in Mansarovar, Jaipur and review our service transparency standards.",
  alternates: {
    canonical: "https://balajiprimemedia.in/feedback",
  },
  openGraph: {
    title: "Client Feedback & Service Commitments | Balaji Prime Media",
    description:
      "Share your experience with Balaji Prime Media's SEO, Google Maps, and web development services in Jaipur.",
    url: "https://balajiprimemedia.in/feedback",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
