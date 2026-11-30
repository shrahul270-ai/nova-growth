"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Globe2 } from "lucide-react";

export default function CinematicIdentityHero() {
  return (
    <section className="relative w-full min-h-[580px] sm:min-h-[660px] overflow-hidden select-none bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center items-center text-center px-4 sm:px-8 lg:px-12 border-b border-blue-200/50 shadow-inner font-satoshi pt-32 pb-16">
      {/* Background Blueprint Grid & Waves */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-white/15 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-1/4 -right-24 w-[700px] h-[700px] bg-blue-300/25 rounded-full blur-3xl transform -rotate-12" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold">
          <Globe2 className="w-3.5 h-3.5" />
          <span>[ DIGITAL IDENTITY &amp; AGENCY HISTORY // V4.8 ]</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-white tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          Balaji Prime Media <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-blue-200 underline decoration-white/40 underline-offset-8">
            Global Growth Firm
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-blue-50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2 drop-shadow-sm">
          Founded in Jaipur to replace bloated agency retainers with mathematical search architecture, high-authority digital PR, and headless Next.js web applications.
        </p>

        {/* Quick Stats Pill */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono text-white flex items-center gap-2">
            <span className="text-white font-bold text-sm">850+</span> VERIFIED MEDIA PUBLICATIONS
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono text-white flex items-center gap-2">
            <span className="text-white font-bold text-sm">7+ YEARS</span> SEARCH ARCHITECTURE
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono text-white flex items-center gap-2">
            <span className="text-white font-bold text-sm">100%</span> DIRECT FOUNDER ACCESS
          </div>
        </div>
      </div>
    </section>
  );
}
