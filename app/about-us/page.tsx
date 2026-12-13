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
  title: "About Us | Balaji Prime Media — Jaipur SEO & Web Development",
  description:
    "Meet Rahul Swami and the Balaji Prime Media team in Mansarovar, Jaipur. We build fast Next.js and WordPress websites and run white-hat SEO campaigns.",
  alternates: {
    canonical: "https://balajiprimemedia.in/about-us",
  },
  openGraph: {
    title: "About Us | Balaji Prime Media — Jaipur SEO & Web Development",
    description:
      "Meet Rahul Swami and the Balaji Prime Media team in Mansarovar, Jaipur. Fast websites and white-hat local & technical SEO.",
    url: "https://balajiprimemedia.in/about-us",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Balaji Prime Media — Jaipur SEO & Web Development",
    description:
      "Meet Rahul Swami and the Balaji Prime Media team in Mansarovar, Jaipur. Fast websites and white-hat local & technical SEO.",
  },
};

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen bg-[#EAF3FA] text-[#020C21] overflow-x-clip selection:bg-[#4A78B0] selection:text-white font-satoshi bg-grid-white-240">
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
      <section id="founders" className="relative py-12 sm:py-16 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto">
        <Leadership3DCards />
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 md:px-12 z-10 text-center">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-14 rounded-2xl border border-[#DDE4EE] shadow-xl text-[#020C21]">
          <span className="font-bebas text-xs sm:text-sm tracking-[0.24em] text-[#4A78B0] uppercase block mb-3">
            Accelerate Your Growth
          </span>
          <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#020C21] mb-4 tracking-[0.16em] uppercase leading-tight">
            READY TO ACCELERATE YOUR BRAND?
          </h2>
          <p className="font-satoshi text-xs sm:text-sm text-[#4D5B77] max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            Schedule a conversation with our growth team and discover how we can help you capture international market share.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#4A78B0] hover:bg-[#3B659A] text-white font-bebas text-sm sm:text-base tracking-[0.16em] uppercase px-8 py-4 rounded-2xl shadow-[0_10px_25px_rgba(74, 120, 176,0.35)] transition-all cursor-pointer"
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
