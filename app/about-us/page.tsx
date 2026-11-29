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
    <div className="relative min-h-screen bg-[#f0f7ff] text-[#0f172a] overflow-x-clip selection:bg-[#5b9bd5] selection:text-white font-satoshi bg-grid-white-240">
      {/* Top Navbar */}
      <div className="relative z-40 bg-white/95 backdrop-blur-md border-b border-blue-100">
        <Navbar activePage="about" />
      </div>

      {/* Cinematic Identity Hero Header */}
      <CinematicIdentityHero />

      {/* Our Purpose Section */}
      <OurPurpose3DSection />

      {/* Our Core Principles Section */}
      <OurPrinciples3DSection />

      {/* Leadership Showcase */}
      <Leadership3DCards />

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 md:px-12 z-10 text-center">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-14 rounded-2xl border border-[#bfdbfe] shadow-xl text-[#0f172a]">
          <span className="font-bold text-xs sm:text-sm tracking-widest text-[#3b82f6] uppercase block mb-3">
            Accelerate Your Growth
          </span>
          <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#172554] mb-4 tracking-[0.06em] uppercase leading-tight">
            READY TO ACCELERATE YOUR BRAND?
          </h2>
          <p className="font-satoshi text-xs sm:text-sm text-[#475569] max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            Schedule a conversation with our growth team and discover how we can help you capture international market share.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#172554] hover:bg-[#1e3a8a] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full shadow-md transition-all cursor-pointer"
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
