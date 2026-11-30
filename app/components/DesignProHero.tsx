"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ShieldCheck, CheckCircle2, Cpu, Zap, FolderGit2 } from "lucide-react";

export default function DesignProHero() {
  return (
    <section className="relative w-full min-h-[560px] sm:min-h-[620px] pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white border-b border-blue-200/50 shadow-inner overflow-hidden flex flex-col justify-center items-center text-center font-satoshi">
      {/* Background Blueprint Grid & Waves */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-white/15 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-1/4 -right-24 w-[700px] h-[700px] bg-blue-300/25 rounded-full blur-3xl transform -rotate-12" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>PRODUCTION ARCHITECTURE REGISTRY</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-white tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          Client Case Studies &amp; <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-blue-200 underline decoration-white/40 underline-offset-8">
            Engineering Sprints
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-blue-50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2 drop-shadow-sm">
          Explore real-world production architectures, sub-second headless storefronts, and topical SEO cluster deployments scaling client revenues globally.
        </p>

        {/* Quick Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-white/90">
          <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-white" />
            <span>&lt;0.8s LCP SPEED</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            <span>TOPICAL REVENUE CLUSTERS</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-white" />
            <span>ZERO ALGO PENALTIES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
