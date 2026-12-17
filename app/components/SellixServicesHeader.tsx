"use client";

import React from "react";
import { CheckCircle2, Globe2, Cpu, Zap } from "lucide-react";
import PageHeaderBackdrop from "./PageHeaderBackdrop";

const GLOBAL_COUNTRIES = [
  { code: "US", name: "United States", flag: "🇺🇸", city: "New York • SF", pos: "top-[14%] left-[4%] sm:left-[8%]" },
  { code: "UK", name: "United Kingdom", flag: "🇬🇧", city: "London", pos: "top-[18%] right-[4%] sm:right-[10%]" },
  { code: "CA", name: "Canada", flag: "🇨🇦", city: "Toronto • Vancouver", pos: "bottom-[24%] left-[4%] sm:left-[8%]" },
  { code: "EU", name: "Germany & EU", flag: "🇪🇺", city: "Berlin • Zurich", pos: "bottom-[20%] right-[4%] sm:right-[10%]" },
  { code: "AU", name: "Australia", flag: "🇦🇺", city: "Sydney • Melbourne", pos: "top-[46%] left-[2%] sm:left-[5%]" },
  { code: "AE", name: "UAE & Gulf", flag: "🇦🇪", city: "Dubai • Abu Dhabi", pos: "top-[44%] right-[2%] sm:right-[6%]" },
  { code: "IN", name: "India HQ", flag: "🇮🇳", city: "Global Delivery", pos: "bottom-[6%] left-1/2 -translate-x-1/2" },
];

export default function SellixServicesHeader() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] pt-24 sm:pt-28 pb-12 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden bg-[#f8fafc] text-[#0f172a] border-b border-[#bfdbfe] select-none font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/services-header.jpg" />

      {/* Floating Global Network Badges */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden hidden sm:block">
        {GLOBAL_COUNTRIES.map((country) => (
          <div
            key={country.code}
            className={`absolute ${country.pos} flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 backdrop-blur-md border border-[#bfdbfe] shadow-md text-[#0f172a] transition-all`}
          >
            <span className="text-base">{country.flag}</span>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold tracking-wider text-[#0f172a] uppercase leading-tight">
                {country.name}
              </span>
              <span className="text-[10px] text-[#475569] font-mono leading-tight">
                {country.city}
              </span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse ml-0.5" />
          </div>
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold shadow-xs">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Global SEO &amp; Engineering Services</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0f172a] tracking-tight leading-[1.15] max-w-4xl mx-auto mb-4">
          Precision Engineering{" "}
          <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
            Digital Services.
          </span>
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#334155] text-[13px] sm:text-[15px] max-w-2xl mx-auto mt-1 leading-relaxed font-medium px-2">
          Full-funnel organic search growth, Next.js headless web engineering, editorial digital PR, and technical SLA maintenance serving enterprises across the US, UK, Europe, Australia, and worldwide.
        </p>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#0f172a]">
          <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] flex items-center gap-1.5 shadow-xs">
            <Zap className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>SUB-SECOND CWV</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] flex items-center gap-1.5 shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>100% WHITE-HAT PROTOCOLS</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] flex items-center gap-1.5 shadow-xs">
            <Cpu className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>HEADLESS NEXT.JS 16</span>
          </div>
        </div>
      </div>
    </section>
  );
}
