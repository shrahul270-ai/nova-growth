import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO, Web Development & Digital PR FAQs | Balaji Prime Media Jaipur",
  description:
    "Clear answers about SEO services in Jaipur, Next.js website development timelines, white-hat editorial PR outreach, pricing, and Search Console reporting.",
  alternates: {
    canonical: "https://balajiprimemedia.in/faq",
  },
  openGraph: {
    title: "SEO, Web Development & Digital PR FAQs | Balaji Prime Media",
    description:
      "Clear answers about our SEO methodology, website development timelines, white-hat editorial outreach, and transparent reporting.",
    url: "https://balajiprimemedia.in/faq",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
