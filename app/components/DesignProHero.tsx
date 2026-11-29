"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function DesignProHero() {
  const handleScroll = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("marketplace");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-[580px] pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] text-white border-b border-[#bfdbfe] overflow-hidden flex flex-col justify-center">
      {/* Background Soft Blobs */}
      <div
        className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-[#172554]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center flex flex-col items-center">
        {/* Top Trust Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-xs font-bold tracking-wider text-white mb-6 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>VETTED EDITORIAL MEDIA // HIGH-AUTHORITY DIGITAL PR NETWORK</span>
        </div>

        {/* Category Pill */}
        <span className="text-xs sm:text-sm font-bold tracking-widest text-[#172554] uppercase block mb-3 bg-[#edf5fd]/90 px-4 py-1 rounded-full border border-white/50">
          WHITE-HAT DIGITAL PR &amp; EDITORIAL OUTREACH PLATFORM
        </span>

        {/* Primary Page Heading (H1) */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[1.05] max-w-5xl mx-auto mb-6">
          ELEVATE BRAND AUTHORITY WITH <br />
          <span className="text-[#172554]">HIGH-IMPACT DIGITAL PR</span>
        </h1>

        {/* Subtitle */}
        <p className="font-satoshi text-blue-50 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
          Secure genuine editorial features, expert brand mentions, and thought-leadership articles on vetted high-trust media outlets. 100% manual outreach strictly adhering to Google Search Essentials.
        </p>

        {/* Dual Primary Call-to-Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14">
          <a
            href="#marketplace"
            onClick={handleScroll}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 text-xs sm:text-sm font-bold tracking-wider px-8 py-4 rounded-full bg-[#172554] hover:bg-[#0f172a] text-white shadow-lg transition-all cursor-pointer uppercase"
          >
            <span>EXPLORE 850+ CURATED MEDIA SITES</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <Link
            href="/contact-us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold tracking-wider px-7 py-4 rounded-full bg-white text-[#172554] hover:bg-[#f0f7ff] transition-all uppercase shadow-md"
          >
            <ShieldCheck className="w-4 h-4 text-[#2563eb]" />
            <span>REQUEST CUSTOM OUTREACH BRIEF</span>
          </Link>
        </div>

        {/* Trust & Guarantee Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 max-w-4xl w-full text-left font-satoshi">
          <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-[#172554] uppercase">Editorial Outreach</div>
              <div className="text-xs text-slate-600 mt-0.5">Manual journalist pitches</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-[#172554] uppercase">Verified Media</div>
              <div className="text-xs text-slate-600 mt-0.5">High authority publications</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-[#172554] uppercase">Real Audiences</div>
              <div className="text-xs text-slate-600 mt-0.5">Verified organic readership</div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-[#172554] uppercase">Google Compliant</div>
              <div className="text-xs text-slate-600 mt-0.5">Strict Search Essentials safety</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
