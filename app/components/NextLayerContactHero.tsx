"use client";

import React from "react";
import { ShieldCheck, Zap, Globe } from "lucide-react";
import PageHeaderBackdrop from "./PageHeaderBackdrop";

export default function NextLayerContactHero() {
  return (
    <section className="relative pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 text-center overflow-hidden bg-[#f8fafc] text-[#0f172a] flex flex-col justify-center min-h-[420px] sm:min-h-[480px] border-b border-[#bfdbfe] font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/contact-header.jpg" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto my-auto select-none">
        {/* Trust Badge Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-ping" />
          <span>Balaji Prime Media Contact</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] tracking-tight leading-[1.15] max-w-4xl mx-auto mb-4">
          Engineering Your Next{" "}
          <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
            Digital Growth Engine.
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-[#334155] font-medium text-[13px] sm:text-[15px] max-w-2xl mx-auto mb-7 leading-relaxed">
          Schedule a direct 30-minute architecture session with our lead strategist. Unpack high-intent SEO opportunities, Next.js headless migration blueprints, and verified ROI forecasts.
        </p>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono text-[#0f172a]">
          <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bfdbfe] shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>12-Hour SLA Response</span>
          </div>
          <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bfdbfe] shadow-xs">
            <Globe className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>US • UK • Canada • UAE • Australia</span>
          </div>
          <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bfdbfe] shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>Mutual NDA Guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
