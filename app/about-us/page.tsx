import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CinematicIdentityHero from "../components/CinematicIdentityHero";
import Leadership3DCards from "../components/Leadership3DCards";
import OurPurpose3DSection from "../components/OurPurpose3DSection";
import OurPrinciples3DSection from "../components/OurPrinciples3DSection";

export const metadata: Metadata = {
  title: "About Us | Balaji Prime Media Global Digital Growth Agency",
  description:
    "Learn about Balaji Prime Media — our mission, high-authority media network, and how we combine engineering-grade web development with international search strategy.",
  keywords: [
    "Balaji Prime Media",
    "SEO agency in Jaipur",
    "SEO Agency & Web Development Jaipur",
    "White-Hat Digital PR",
    "Next.js web engineering",
    "SEO Services USA",
    "Web Development UK",
  ],
  alternates: {
    canonical: "https://balajiprimemedia.in/about-us",
  },
  openGraph: {
    title: "About Us | Balaji Prime Media Global Digital Growth Agency",
    description:
      "Learn about Balaji Prime Media — our mission, high-authority media network, and how we combine engineering-grade web development with international search strategy.",
    url: "https://balajiprimemedia.in/about-us",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Balaji Prime Media Global Digital Growth Agency",
    description:
      "Learn about Balaji Prime Media — our mission, high-authority media network, and how we combine engineering-grade web development with international search strategy.",
  },
};

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] overflow-x-clip selection:bg-[#5b9bd5] selection:text-white font-satoshi bg-grid-white-240">
      {/* 100% Transparent Navbar Overlay */}
      <div className="absolute top-0 left-0 right-0 z-40 bg-transparent pointer-events-auto">
        <Navbar activePage="about" />
      </div>

      {/* Cinematic Identity Hero Header */}
      <CinematicIdentityHero />

      {/* Modern Industrial Our Purpose Section */}
      <OurPurpose3DSection />

      {/* Modern Industrial Our Core Principles Section */}
      <OurPrinciples3DSection />

      {/* Leadership Showcase */}
      <section id="founders" className="relative py-10 sm:py-14 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto">
        <Leadership3DCards />
      </section>

      {/* CTA Section */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 md:px-12 z-10 text-center">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-[#bfdbfe] shadow-xl text-[#0f172a]">
          <span className="text-xs font-mono font-bold tracking-wide text-[#2563eb] uppercase block mb-2">
            Accelerate Your Growth
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mb-3 tracking-tight leading-tight">
            Ready to Accelerate Your Brand?
          </h2>
          <p className="font-satoshi text-sm text-[#475569] max-w-xl mx-auto mb-7 leading-relaxed font-normal">
            Schedule a conversation with our growth team and discover how we can help you capture international market share.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide uppercase px-8 py-4 rounded-xl shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer"
          >
            <span>TALK TO OUR STRATEGISTS</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
