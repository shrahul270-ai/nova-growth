"use client";

import React from "react";
import { CheckCircle2, Globe2, Cpu, Zap } from "lucide-react";
import PageHeaderBackdrop, { HeaderVisualCard } from "./PageHeaderBackdrop";

const GLOBAL_COUNTRIES = [
  { code: "US", name: "United States", flag: "🇺🇸", city: "New York • SF" },
  { code: "UK", name: "United Kingdom", flag: "🇬🇧", city: "London" },
  { code: "CA", name: "Canada", flag: "🇨🇦", city: "Toronto" },
  { code: "EU", name: "Germany & EU", flag: "🇪🇺", city: "Berlin • Zurich" },
  { code: "AU", name: "Australia", flag: "🇦🇺", city: "Sydney" },
  { code: "AE", name: "UAE & Gulf", flag: "🇦🇪", city: "Dubai" },
  { code: "IN", name: "India HQ", flag: "🇮🇳", city: "Global Delivery" },
];

export default function SellixServicesHeader() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white border-b border-blue-200/50 shadow-inner select-none font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/services-header.jpg" variant="blue" />

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Global SEO &amp; Engineering Services</span>
          </div>

          {/* Master Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white [text-shadow:0_2px_12px_rgba(15,23,42,0.18)] tracking-tight leading-[1.15] max-w-2xl mb-4">
            Precision Engineering{" "}
            <span className="text-[#0f172a] [text-shadow:none]">
              Digital Services.
            </span>
          </h1>

          {/* Descriptive Subtitle */}
          <p className="text-blue-50 text-[13px] sm:text-[15px] max-w-2xl mt-1 leading-relaxed font-normal drop-shadow-sm">
            Full-funnel organic search growth, Next.js headless web engineering, editorial digital PR, and technical SLA maintenance serving enterprises across the US, UK, Europe, Australia, and worldwide.
          </p>

          {/* Trust Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-mono text-white/95">
            <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-white" />
              <span>SUB-SECOND CWV</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
              <span>100% WHITE-HAT PROTOCOLS</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-white" />
              <span>HEADLESS NEXT.JS 16</span>
            </div>
          </div>

          {/* Global Delivery Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {GLOBAL_COUNTRIES.map((country) => (
              <div
                key={country.code}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[11px] text-white"
              >
                <span>{country.flag}</span>
                <span className="font-bold">{country.code}</span>
                <span className="text-blue-100 font-mono hidden sm:inline">• {country.city}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeaderVisualCard
            imageSrc="/images/headers/services-header.jpg"
            alt="Precision Next.js web engineering and global SEO services interface"
            badge="Engineering & SEO Suite"
            variant="blue"
          />
        </div>
      </div>
    </section>
  );
}
