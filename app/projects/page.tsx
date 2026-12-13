import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Web Architecture & SEO Blueprints | Balaji Prime Media Jaipur",
  description:
    "Explore Balaji Prime Media's solution blueprints for local Jaipur businesses, e-commerce storefronts, mobile apps, and technical SEO.",
  alternates: {
    canonical: "https://balajiprimemedia.in/projects",
  },
  openGraph: {
    title: "Web Architecture & SEO Blueprints | Balaji Prime Media Jaipur",
    description:
      "Explore solution blueprints for local Jaipur SEO, Next.js e-commerce storefronts, and SaaS search architecture.",
    url: "https://balajiprimemedia.in/projects",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Architecture & SEO Blueprints | Balaji Prime Media Jaipur",
    description:
      "Explore solution blueprints for local Jaipur SEO, Next.js e-commerce storefronts, and SaaS search architecture.",
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
