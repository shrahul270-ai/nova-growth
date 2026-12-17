"use client";

import React from "react";
import { CheckCircle2, Cpu, Zap, FolderGit2 } from "lucide-react";
import PageHeaderBackdrop from "./PageHeaderBackdrop";

export default function DesignProHero() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8 bg-[#f8fafc] text-[#0f172a] border-b border-[#bfdbfe] overflow-hidden flex flex-col justify-center items-center text-center font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/guest-posting-header.jpg" />

      <div className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold shadow-xs">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Digital PR &amp; Guest Posting DR 50–90+</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] tracking-tight leading-[1.15] max-w-4xl mx-auto mb-4">
          White-Hat Digital PR &amp;{" "}
          <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
            Editorial Guest Posting.
          </span>
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#334155] text-[13px] sm:text-[15px] max-w-2xl mx-auto mt-1 leading-relaxed font-medium px-2">
          Secure high-authority editorial backlinks (DR 50–90+) on real traffic publications complying strictly with Google Search Essentials.
        </p>

        {/* Quick Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#0f172a]">
          <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] flex items-center gap-1.5 shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>&lt;0.8s LCP SPEED</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] flex items-center gap-1.5 shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>TOPICAL REVENUE CLUSTERS</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] flex items-center gap-1.5 shadow-xs">
            <Cpu className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>ZERO ALGO PENALTIES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
