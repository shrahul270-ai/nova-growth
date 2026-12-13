"use client";

import React from "react";
import { ShieldCheck, Zap, Globe, MessageSquare } from "lucide-react";

export default function NextLayerContactHero() {
  return (
    <section className="relative pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 text-center overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center min-h-[420px] sm:min-h-[480px] border-b border-blue-200/50 font-satoshi shadow-inner">
      {/* Organic fluid waves in background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/15 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-1/3 -right-24 w-[600px] h-[600px] bg-blue-300/25 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto my-auto select-none">
        
        {/* Trust Badge Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span>Balaji Prime Media Contact</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          Engineering Your Next{" "}
          <span className="bg-gradient-to-r from-[#fef08a] via-[#bae6fd] to-[#ffffff] bg-clip-text text-transparent">
            Digital Growth Engine.
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-blue-50 font-normal text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-sm">
          Schedule a direct 30-minute architecture session with our lead strategist. Unpack high-intent SEO opportunities, Next.js headless migration blueprints, and verified ROI forecasts.
        </p>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-white/90">
          <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
            <Zap className="w-3.5 h-3.5 text-white" />
            <span>12-Hour SLA Response</span>
          </div>
          <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
            <Globe className="w-3.5 h-3.5 text-white" />
            <span>US • UK • Canada • UAE • Australia</span>
          </div>
          <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
            <span>Mutual NDA Guaranteed</span>
          </div>
        </div>

      </div>
    </section>
  );
}
