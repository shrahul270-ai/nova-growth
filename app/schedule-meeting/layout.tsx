import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule an SEO & Website Consultation | Balaji Prime Media Jaipur",
  description:
    "Book a 30-minute consultation with Rahul Swami at Balaji Prime Media, Mansarovar, Jaipur to review your website's SEO, Google Maps profile, and speed.",
  alternates: {
    canonical: "https://balajiprimemedia.in/schedule-meeting",
  },
  openGraph: {
    title: "Schedule an SEO & Website Consultation | Balaji Prime Media",
    description:
      "Book a 30-minute SEO and website strategy call with our Jaipur team.",
    url: "https://balajiprimemedia.in/schedule-meeting",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
};

export default function ScheduleMeetingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
