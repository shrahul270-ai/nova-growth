"use client";

import React from "react";
import { Globe2 } from "lucide-react";
import PageHeaderBackdrop, { HeaderVisualCard } from "./PageHeaderBackdrop";

export default function CinematicIdentityHero() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] overflow-hidden select-none bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center px-4 sm:px-8 lg:px-12 border-b border-blue-200/50 shadow-inner font-satoshi pt-24 sm:pt-28 pb-12">
      <PageHeaderBackdrop imageSrc="/images/headers/about-header.jpg" variant="blue" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold">
            <Globe2 className="w-3.5 h-3.5" />
            <span>About Balaji Prime Media</span>
          </div>

          {/* Master Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white [text-shadow:0_2px_12px_rgba(15,23,42,0.18)] tracking-tight leading-[1.15] max-w-2xl mb-4">
            Balaji Prime Media{" "}
            <span className="text-[#0f172a] [text-shadow:none]">
              Global Growth Firm.
            </span>
          </h1>

          {/* Descriptive Subtitle */}
          <p className="text-blue-50 text-[13px] sm:text-[15px] max-w-2xl mt-1 leading-relaxed font-normal drop-shadow-sm">
            Built to replace bloated agency retainers with mathematical search architecture, high-authority digital PR, and headless Next.js web applications worldwide.
          </p>

          {/* Quick Stats Pill */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-mono text-white flex items-center gap-2">
              <span className="text-white font-bold text-xs">850+</span> VERIFIED MEDIA PUBLICATIONS
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-mono text-white flex items-center gap-2">
              <span className="text-white font-bold text-xs">7+ YEARS</span> SEARCH ARCHITECTURE
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-mono text-white flex items-center gap-2">
              <span className="text-white font-bold text-xs">100%</span> DIRECT STRATEGIST ACCESS
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeaderVisualCard
            imageSrc="/images/headers/about-header.jpg"
            alt="Balaji Prime Media global growth and search architecture visual"
            badge="Global Growth Firm"
            variant="blue"
          />
        </div>
      </div>
    </section>
  );
}
