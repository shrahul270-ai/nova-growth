import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";
import SeoAuditWidget from "../components/SeoAuditWidget";

export const metadata: Metadata = {
  title: "Free Instant Website SEO, Speed & Ranking Audit | Balaji Prime Media",
  description:
    "Analyze any website's SEO health, Google SERP ranking potential, TTFB speed, and indexing status in 30 seconds for free.",
  alternates: {
    canonical: "https://balajiprimemedia.in/audit",
  },
  openGraph: {
    title: "Free Instant Website SEO, Speed & Ranking Audit | Balaji Prime Media",
    description:
      "Analyze any website's SEO health, Google SERP ranking potential, TTFB speed, and indexing status in 30 seconds for free.",
    url: "https://balajiprimemedia.in/audit",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
  },
};

export default function AuditPage() {
  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] overflow-hidden font-satoshi bg-grid-white-240">
      <Navbar activePage="services" />

      {/* 1. Header Banner */}
      <section className="relative w-full pt-24 sm:pt-28 pb-12 px-4 sm:px-6 md:px-12 z-10 overflow-hidden border-b border-[#bfdbfe]">
        <PageHeaderBackdrop imageSrc="/images/headers/audit-header.jpg" variant="light" />
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Top Back Navigation Bar */}
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-normal uppercase text-[#475569] hover:text-[#0f172a] transition-colors bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] px-3.5 py-1.5 rounded-lg cursor-pointer"
            >
              <span>← Back to Home</span>
            </Link>
            <div className="text-[11px] font-mono text-[#64748b]">
              <Link href="/" className="hover:underline text-[#475569]">Home</Link> / <span className="text-[#1d4ed8] font-semibold">Free SEO Audit</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-mono tracking-normal text-[#1d4ed8] font-bold uppercase mb-4">
                <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-pulse" />
                <span>Real-Time Technical &amp; On-Page Audit</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] tracking-tight leading-[1.15] mb-3">
                Instant Website &amp;{" "}
                <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                  SEO Health Diagnostic
                </span>
              </h1>
              <p className="text-[13px] sm:text-[15px] text-[#475569] mt-2 max-w-xl leading-relaxed font-normal">
                Scan page speed, metadata, Core Web Vitals, and indexing health in seconds.
              </p>
            </div>
            <div className="lg:col-span-5">
              <HeaderVisualCard
                imageSrc="/images/headers/audit-header.jpg"
                alt="Instant SEO health diagnostic and Core Web Vitals radar"
                badge="20-Point Live Audit"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Tool Section */}
      <main className="relative py-10 sm:py-14 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto z-10">
        {/* Audit Tool Section */}
        <div className="my-2">
          <SeoAuditWidget />
        </div>

        {/* Feature Highlights */}
        <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#bfdbfe] shadow-xl">
            <span className="text-2xl mb-2 block">🏆</span>
            <h3 className="text-base font-bold text-[#0f172a] tracking-tight mb-1">Google Ranking Forecast</h3>
            <p className="text-xs text-[#475569] leading-relaxed font-normal">
              Calculates your live SERP placement tier based on on-page depth, schema structured data, and technical indexing signals.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#bfdbfe] shadow-xl">
            <span className="text-2xl mb-2 block">⚡</span>
            <h3 className="text-base font-bold text-[#0f172a] tracking-tight mb-1">Live Server Latency (TTFB)</h3>
            <p className="text-xs text-[#475569] leading-relaxed font-normal">
              Measures real millisecond Time to First Byte across global infrastructure to identify server and hosting bottlenecks.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#bfdbfe] shadow-xl">
            <span className="text-2xl mb-2 block">🔍</span>
            <h3 className="text-base font-bold text-[#0f172a] tracking-tight mb-1">Technical Crawlability</h3>
            <p className="text-xs text-[#475569] leading-relaxed font-normal">
              Live checks for robots.txt files, XML sitemaps, canonical tags, and mobile-friendly responsive viewports.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
