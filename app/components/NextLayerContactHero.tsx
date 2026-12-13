"use client";

import React from "react";
import { ShieldCheck, Zap, Globe, MessageSquare } from "lucide-react";

export default function NextLayerContactHero() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 text-center overflow-hidden bg-[#EAF3FA] text-[#020C21] flex flex-col justify-center min-h-[440px] sm:min-h-[500px] border-b border-white font-satoshi">
      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto my-auto select-none">
        
        {/* Trust Badge Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-white text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-ping" />
          <span>BALAJI PRIME MEDIA // MANSAROVAR, JAIPUR</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase text-[#020C21] tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4">
          Book Your SEO &amp; Website <br className="hidden sm:inline" />
          <span className="text-[#4A78B0]">
            Strategy Consultation
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-[#4D5B77] font-normal text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Speak directly with Rahul Swami at our Mansarovar, Jaipur office or online. Get a clear website SEO audit, Google Maps plan, and honest pricing within 12 hours.
        </p>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-[#020C21]">
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>12-Hour Response Time</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white shadow-xs">
            <Globe className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>Jaipur, India &amp; Remote Support</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>Clear Scope &amp; NDA Available</span>
          </div>
        </div>

      </div>
    </section>
  );
}
