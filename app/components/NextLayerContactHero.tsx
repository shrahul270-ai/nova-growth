"use client";

import React from "react";
import { ShieldCheck, Zap, Globe } from "lucide-react";
import PageHeaderBackdrop, { HeaderVisualCard } from "./PageHeaderBackdrop";

export default function NextLayerContactHero() {
  return (
    <section className="relative pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center min-h-[420px] sm:min-h-[480px] border-b border-blue-200/50 font-satoshi shadow-inner">
      <PageHeaderBackdrop imageSrc="/images/headers/contact-header.jpg" variant="blue" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center select-none">
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          {/* Trust Badge Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>Balaji Prime Media Contact</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white [text-shadow:0_2px_12px_rgba(15,23,42,0.18)] tracking-tight leading-[1.15] max-w-2xl mb-4">
            Engineering Your Next{" "}
            <span className="text-[#0f172a] [text-shadow:none]">
              Digital Growth Engine.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-blue-50 font-normal text-[13px] sm:text-[15px] max-w-2xl mb-7 leading-relaxed drop-shadow-sm">
            Schedule a direct 30-minute architecture session with our lead strategist. Unpack high-intent SEO opportunities, Next.js headless migration blueprints, and verified ROI forecasts.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/90">
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
              <Zap className="w-3.5 h-3.5 text-white" />
              <span>12-Hour SLA Response</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
              <Globe className="w-3.5 h-3.5 text-white" />
              <span>US • UK • Canada • UAE • Australia</span>
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>Mutual NDA Guaranteed</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeaderVisualCard
            imageSrc="/images/headers/contact-header.jpg"
            alt="Global digital strategy and direct consultation network visual"
            badge="Direct Strategist Access"
            variant="blue"
          />
        </div>
      </div>
    </section>
  );
}
