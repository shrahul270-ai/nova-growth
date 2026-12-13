"use client";

import React from "react";
import { BookOpen, Sparkles, Terminal } from "lucide-react";

interface VexorBlogHeroProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function VexorBlogHero({}: VexorBlogHeroProps) {
  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[540px] bg-[#EAF3FA] text-[#020C21] flex flex-col justify-center items-center text-center overflow-hidden border-b border-white pt-32 pb-16 px-4 sm:px-8 lg:px-12 font-satoshi">
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold shadow-xs">
          <BookOpen className="w-3.5 h-3.5" />
          <span>TECHNICAL SEARCH &amp; WEB ARCHITECTURE JOURNAL</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#020C21] tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4">
          Jaipur SEO, Local Growth &amp; <br className="hidden sm:inline" />
          <span className="text-[#4A78B0]">
            Web Development Guides
          </span>
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#4D5B77] text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2">
          Practical local SEO checklists, Next.js performance notes, schema guides, and Search Console tips by Balaji Prime Media, Jaipur.
        </p>

        {/* Quick Topics */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-[#020C21]">
          <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs">#JAIPUR_SEO</span>
          <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs">#GOOGLE_MAPS</span>
          <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs">#NEXTJS16</span>
          <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs">#CORE_WEB_VITALS</span>
        </div>
      </div>
    </section>
  );
}
