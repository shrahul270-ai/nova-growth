import type { Metadata } from "next";
import HomeClient, { HomeFaqItem } from "./components/HomeClient";

export const metadata: Metadata = {
  title: "SEO & Web Development Company in Jaipur | Balaji Prime Media",
  description:
    "Balaji Prime Media is an SEO and website development company in Mansarovar, Jaipur helping local businesses rank on Google Search & Maps and launch fast websites.",
  alternates: {
    canonical: "https://balajiprimemedia.in",
  },
  openGraph: {
    title: "SEO & Web Development Company in Jaipur | Balaji Prime Media",
    description:
      "Balaji Prime Media helps Jaipur and Indian businesses rank higher on Google Search & Maps and launch fast, mobile-first websites.",
    url: "https://balajiprimemedia.in",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "Balaji Prime Media - SEO & Web Development Company in Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO & Web Development Company in Jaipur | Balaji Prime Media",
    description:
      "Balaji Prime Media helps Jaipur and Indian businesses rank higher on Google Search & Maps and launch fast, mobile-first websites.",
    images: ["/images/bpm-og-banner.png"],
  },
};

const faqs: HomeFaqItem[] = [
  {
    q: "HOW LONG DOES IT TAKE TO SEE SEO RESULTS IN JAIPUR?",
    a: "Technical fixes, Google Business Profile cleanup, and on-page improvements are completed within 2 to 4 weeks. Steady ranking and inquiry growth typically builds over 3 to 6 months depending on local competition and domain history.",
  },
  {
    q: "WHAT DO SEO AND WEBSITE SERVICES COST IN JAIPUR?",
    a: "Local Jaipur SEO retainers start from ₹12,000/month, and business websites start from ₹18,000 depending on page count and custom features. All pricing is shared upfront with zero hidden lock-ins.",
  },
  {
    q: "WHY DO YOU BUILD WITH NEXT.JS AND MODERN WORDPRESS?",
    a: "We recommend the right stack for your business: Next.js gives custom websites fast server-rendered speed and clean technical SEO, while optimized WordPress works well when teams want familiar content editing.",
  },
  {
    q: "DO YOUR DIGITAL PR & OUTREACH SERVICES FOLLOW GOOGLE GUIDELINES?",
    a: "Yes. We focus strictly on white-hat editorial outreach and digital PR with genuine publications. Where a placement is sponsored or paid, we follow Google Search Essentials with proper rel=\"sponsored\" attributes—we never sell PageRank or offer guaranteed do-follow link schemes.",
  },
  {
    q: "HOW DO WE TRACK PROGRESS AND RESULTS?",
    a: "You get direct visibility into your own Google Search Console, Google Analytics, and Google Business Profile insights, plus clear monthly task and lead reports from our Jaipur team.",
  },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient faqs={faqs} />
    </>
  );
}
