"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Globe2 } from "lucide-react";

export default function CinematicIdentityHero() {
  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[600px] overflow-hidden select-none bg-[#EAF3FA] text-[#020C21] flex flex-col justify-center items-center text-center px-4 sm:px-8 lg:px-12 border-b border-white font-satoshi pt-32 pb-16">
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white/85 text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold shadow-xs">
          <Globe2 className="w-3.5 h-3.5" />
          <span>ABOUT BALAJI PRIME MEDIA // MANSAROVAR, JAIPUR</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-[#020C21] tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4">
          Balaji Prime Media <br className="hidden sm:inline" />
          <span className="text-[#4A78B0]">
            Jaipur SEO &amp; Web Studio
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#4D5B77] text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2">
          Founded in Jaipur by Rahul Swami to help local Rajasthan businesses and growing Indian brands rank on Google Search &amp; Maps and launch fast, conversion-ready websites without bloated retainers.
        </p>

        {/* Quick Stats Pill */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-white/85 shadow-xs text-xs font-mono text-[#020C21] flex items-center gap-2">
            <span className="text-[#4A78B0] font-bold text-sm">JAIPUR HQ</span> MANSAROVAR 302020
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-white/85 shadow-xs text-xs font-mono text-[#020C21] flex items-center gap-2">
            <span className="text-[#4A78B0] font-bold text-sm">WHITE-HAT</span> GOOGLE SEARCH ESSENTIALS
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-white/85 shadow-xs text-xs font-mono text-[#020C21] flex items-center gap-2">
            <span className="text-[#4A78B0] font-bold text-sm">DIRECT</span> FOUNDER ACCOUNTABILITY
          </div>
        </div>
      </div>
    </section>
  );
}
