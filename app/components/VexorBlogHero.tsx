"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import PageHeaderBackdrop, { HeaderVisualCard } from "./PageHeaderBackdrop";

interface VexorBlogHeroProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function VexorBlogHero({}: VexorBlogHeroProps) {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center overflow-hidden border-b border-blue-200/50 shadow-inner pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/blog-header.jpg" variant="blue" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Technical Search &amp; Web Journal</span>
          </div>

          {/* Master Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white [text-shadow:0_2px_12px_rgba(15,23,42,0.18)] tracking-tight leading-[1.15] max-w-2xl mb-4">
            Engineering Intelligence &amp;{" "}
            <span className="text-[#0f172a] [text-shadow:none]">
              Algorithm Debriefs.
            </span>
          </h1>

          {/* Descriptive Subtitle */}
          <p className="text-blue-50 text-[13px] sm:text-[15px] max-w-2xl mt-1 leading-relaxed font-normal drop-shadow-sm">
            Unfiltered technical guides, Next.js performance benchmarks, schema architecture deep-dives, and algorithm breakdown by practitioners.
          </p>

          {/* Quick Topics */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5 text-xs font-mono text-white/90">
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#NEXTJS16</span>
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#TECHNICAL_SEO</span>
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#TOPICAL_AUTHORITY</span>
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">#CORE_WEB_VITALS</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeaderVisualCard
            imageSrc="/images/headers/blog-header.jpg"
            alt="Technical SEO engineering and Next.js journal artwork"
            badge="Engineering Debriefs"
            variant="blue"
          />
        </div>
      </div>
    </section>
  );
}
