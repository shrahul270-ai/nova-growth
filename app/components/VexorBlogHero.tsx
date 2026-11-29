"use client";

import React from "react";

interface VexorBlogHeroProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function VexorBlogHero({}: VexorBlogHeroProps) {
  const scrollToArticles = () => {
    const el = document.getElementById("articles-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-[500px] lg:min-h-[560px] bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] text-white flex flex-col justify-end overflow-hidden selection:bg-[#5b9bd5] selection:text-white pt-32 pb-12 border-b border-blue-200/60">
      {/* Decorative Blueprint Background Lines */}
      <div className="absolute inset-0 bg-grid-white-240 opacity-20 pointer-events-none" />

      {/* Hero Content Positioned with Modern Blueprint Precision */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-12 flex flex-col justify-end items-start text-left">
        <div className="max-w-4xl space-y-6">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <span>BALAJI PRIME MEDIA // EDITORIAL DISPATCH</span>
            <span className="text-white/40">|</span>
            <span className="text-blue-100">FIELD MANUALS</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl tracking-[0.06em] text-white uppercase leading-[0.9] drop-shadow-sm">
            THE GROWTH <br />
            <span className="text-[#172554]">JOURNAL.</span>
          </h1>

          {/* Subcopy */}
          <p className="font-satoshi text-blue-50/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal">
            Actionable search engine optimization field manuals, international digital PR frameworks, and technical Core Web Vitals blueprints tested across growing enterprise brands.
          </p>

          {/* Quick Metrics / Quality Proof Tags */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-white/90">
            <span className="flex items-center gap-2">
              <span className="text-[#172554]">■</span> Enterprise Growth Case Studies
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[#172554]">■</span> White-Hat Editorial Digital PR
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[#172554]">■</span> Google Core Update Blueprints
            </span>
          </div>
        </div>
      </div>

      {/* Seamless Transition Border to Articles Section */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-12 pt-8">
        <div className="flex items-center justify-between border-t border-white/25 pt-4 text-xs font-mono text-white/80">
          <span className="text-white tracking-[0.2em] uppercase font-bold">// EDITORIAL ARCHIVE</span>
          <button
            onClick={scrollToArticles}
            className="text-white hover:text-[#172554] bg-white/20 hover:bg-white px-3 py-1 rounded-full transition-all cursor-pointer flex items-center gap-1.5 uppercase font-mono font-bold"
          >
            <span>SCROLL DOWN TO READ</span>
            <span>↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
