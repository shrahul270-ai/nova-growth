import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "SEO, Web Development & Digital Services in Jaipur | Balaji Prime Media",
  description:
    "Explore our SEO, Next.js and WordPress website development, editorial digital PR, and website maintenance services from our Mansarovar, Jaipur office.",
  alternates: {
    canonical: "https://balajiprimemedia.in/services",
  },
  openGraph: {
    title: "SEO, Web Development & Digital Services in Jaipur | Balaji Prime Media",
    description:
      "Local & technical SEO, fast Next.js website development, editorial digital PR, and maintenance services from Mansarovar, Jaipur.",
    url: "https://balajiprimemedia.in/services",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO, Web Development & Digital Services in Jaipur | Balaji Prime Media",
    description:
      "Local & technical SEO, fast Next.js website development, editorial digital PR, and maintenance services from Mansarovar, Jaipur.",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
