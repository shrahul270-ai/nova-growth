"use client";

import React from "react";

export default function NextLayerContactHero() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-20 px-6 md:px-16 lg:px-24 text-center overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#4a8ed2] text-white flex flex-col justify-center min-h-[460px] sm:min-h-[520px] border-b border-blue-200/50 font-satoshi shadow-sm">
      {/* Soft Blueprint Ambient Waves and Shapes */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[400px] bg-blue-300/20 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto my-auto select-none">
        
        {/* Trust Badge Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bebas tracking-[0.2em] uppercase mb-4 sm:mb-5 backdrop-blur-md shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#172554] animate-pulse" />
          <span>BALAJI PRIME MEDIA // DIRECT FOUNDER STRATEGY</span>
        </div>

        {/* Heading */}
        <h1 className="font-bebas text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white tracking-[0.16em] leading-[0.92] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          YOUR NEXT WEBSITE <span className="text-[#172554] drop-shadow-none">STARTS HERE</span>.
        </h1>

        {/* Subtext */}
        <p className="font-satoshi text-white/95 font-medium text-sm md:text-base max-w-xl mx-auto mb-6 leading-relaxed">
          Book a free strategy call. See what high-intent organic SEO, modern Next.js development, and AI-powered growth can do. No commitment, no pressure. Just compounding revenue.
        </p>

        {/* Trust Indicators */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs font-bebas tracking-[0.14em] text-white/90 uppercase">
          <div className="flex items-center gap-2">
            <span className="text-[#172554]">⚡</span>
            <span>12-Hour SLA Response</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#172554]">🌍</span>
            <span>US • UK • Canada • UAE • Australia</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#172554]">🔒</span>
            <span>Mutual NDA Guaranteed</span>
          </div>
        </div>

      </div>
    </section>
  );
}
