"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowDown, CreditCard, CheckCircle2, Globe2, Cpu, Zap } from "lucide-react";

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
    <section className="relative w-full min-h-[560px] sm:min-h-[620px] pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white border-b border-blue-200/50 shadow-inner select-none font-satoshi">
      {/* Background Blueprint Grid & Waves */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-white/15 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-1/4 -right-24 w-[700px] h-[700px] bg-blue-300/25 rounded-full blur-3xl transform -rotate-12" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      {/* Floating Global Network Badges */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden hidden sm:block">
        {GLOBAL_COUNTRIES.map((country) => (
          <div
            key={country.code}
            className={`absolute ${country.pos} flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 shadow-md text-white transition-all`}
          >
            <span className="text-base">{country.flag}</span>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold tracking-wider text-white uppercase leading-tight">
                {country.name}
              </span>
              <span className="text-[10px] text-blue-100 font-mono leading-tight">
                {country.city}
              </span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse ml-0.5" />
          </div>
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold">
          <Globe2 className="w-3.5 h-3.5" />
          <span>GLOBAL CROSS-BORDER DIGITAL SERVICES DIRECTORY</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-white tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          Precision Engineering <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-blue-200 underline decoration-white/40 underline-offset-8">
            Digital Services
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-blue-50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2 drop-shadow-sm">
          Full-funnel organic search growth, Next.js headless web engineering, editorial digital PR, and technical SLA maintenance serving enterprises across the US, UK, Europe, Australia, and worldwide.
        </p>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-white/90">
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
      </div>
    </section>
  );
}
