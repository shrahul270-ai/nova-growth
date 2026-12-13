"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, FileText, Newspaper } from "lucide-react";

export default function EditorialPrHero() {
  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[580px] pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#EAF3FA] text-[#020C21] border-b border-white overflow-hidden flex flex-col justify-center items-center text-center font-satoshi">
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white/85 text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold shadow-[0_2px_10px_rgba(28,52,92,0.05)]">
          <Newspaper className="w-3.5 h-3.5" />
          <span>DIGITAL PR &amp; EDITORIAL OUTREACH</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-[#020C21] tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4">
          Editorial PR &amp; <br className="hidden sm:inline" />
          <span className="text-[#4A78B0]">
            Brand Media Outreach
          </span>
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#4D5B77] text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2">
          Manual outreach, contributed editorial articles, and brand mentions on relevant publications—managed strictly in line with Google Search Essentials and proper disclosure standards.
        </p>

        {/* Quick Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#020C21]">
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-[0_2px_10px_rgba(28,52,92,0.05)] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>GOOGLE SEARCH ESSENTIALS</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-[0_2px_10px_rgba(28,52,92,0.05)] flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>ORIGINAL EDITORIAL ARTICLES</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-[0_2px_10px_rgba(28,52,92,0.05)] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>NO LINK-FARM SCHEMES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
