import type { Metadata } from "next";
import ContactClient from "../contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Balaji Prime Media Jaipur | Free SEO Audit & Quote",
  description:
    "Contact Balaji Prime Media in Mansarovar, Jaipur (+91 76908 68932). Request a website quote, Google Business Profile audit, or SEO consultation.",
  alternates: {
    canonical: "https://balajiprimemedia.in/contact-us",
  },
  openGraph: {
    title: "Contact Balaji Prime Media Jaipur | Free SEO Audit & Quote",
    description:
      "Contact Balaji Prime Media in Mansarovar, Jaipur to audit your website, improve Google Maps rankings, or plan a website build.",
    url: "https://balajiprimemedia.in/contact-us",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Balaji Prime Media Jaipur | Free SEO Audit & Quote",
    description:
      "Contact Balaji Prime Media in Mansarovar, Jaipur to audit your website, improve Google Maps rankings, or plan a website build.",
  },
};

export default function ContactUsPage() {
  return <ContactClient />;
}
