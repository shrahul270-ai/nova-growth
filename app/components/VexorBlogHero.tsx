"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import PageHeaderBackdrop from "./PageHeaderBackdrop";

interface VexorBlogHeroProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function VexorBlogHero({}: VexorBlogHeroProps) {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] bg-[#f8fafc] text-[#0f172a] flex flex-col justify-center items-center text-center overflow-hidden border-b border-[#bfdbfe] pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/blog-header.jpg" />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold shadow-xs">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Technical Search &amp; Web Journal</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] tracking-tight leading-[1.15] max-w-4xl mx-auto mb-4">
          Engineering Intelligence &amp;{" "}
          <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
            Algorithm Debriefs.
          </span>
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#334155] text-[13px] sm:text-[15px] max-w-2xl mx-auto mt-1 leading-relaxed font-medium px-2">
          Unfiltered technical guides, Next.js performance benchmarks, schema architecture deep-dives, and algorithm breakdown by practitioners.
        </p>

        {/* Quick Topics */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-[#1d4ed8]">
          <span className="px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] shadow-xs">#NEXTJS16</span>
          <span className="px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] shadow-xs">#TECHNICAL_SEO</span>
          <span className="px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] shadow-xs">#TOPICAL_AUTHORITY</span>
          <span className="px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] shadow-xs">#CORE_WEB_VITALS</span>
        </div>
      </div>
    </section>
  );
}
