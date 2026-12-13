"use client";

import React from "react";
import { BookOpen, Sparkles, Terminal } from "lucide-react";

interface VexorBlogHeroProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function VexorBlogHero({}: VexorBlogHeroProps) {
  return (
    <section className="relative w-full min-h-[500px] sm:min-h-[580px] bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center items-center text-center overflow-hidden border-b border-blue-200/50 shadow-inner pt-32 pb-16 px-4 sm:px-8 lg:px-12 font-satoshi">
      {/* Background Blueprint Grid & Waves */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-white/15 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-1/4 -right-24 w-[700px] h-[700px] bg-blue-300/25 rounded-full blur-3xl transform -rotate-12" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>TECHNICAL SEARCH &amp; WEB ARCHITECTURE JOURNAL</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-white tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          Engineering Intelligence &amp; <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-blue-200 underline decoration-white/40 underline-offset-8">
            Algorithm Debriefs
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-blue-50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2 drop-shadow-sm">
          Unfiltered technical guides, Next.js performance benchmarks, schema architecture deep-dives, and algorithm breakdown by practitioners.
        </p>

        {/* Quick Topics */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-white/90">
          <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#NEXTJS16</span>
          <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#TECHNICAL_SEO</span>
          <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#TOPICAL_AUTHORITY</span>
          <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#CORE_WEB_VITALS</span>
        </div>
      </div>
    </section>
  );
}
