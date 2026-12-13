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
    <section className="relative w-full min-h-[560px] sm:min-h-[620px] pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden bg-[#EAF3FA] text-[#020C21] border-b border-white select-none font-satoshi">
      {/* Floating Regional & Service Badges */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden hidden sm:block">
        {GLOBAL_COUNTRIES.map((country) => (
          <div
            key={country.code}
            className={`absolute ${country.pos} flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-white shadow-sm text-[#020C21] transition-all`}
          >
            <span className="text-base">{country.flag}</span>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold tracking-wider text-[#020C21] uppercase leading-tight">
                {country.name}
              </span>
              <span className="text-[10px] text-[#4D5B77] font-mono leading-tight">
                {country.city}
              </span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#4A78B0] animate-pulse ml-0.5" />
          </div>
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white/85 text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold shadow-xs">
          <Globe2 className="w-3.5 h-3.5" />
          <span>MANSAROVAR, JAIPUR // SEO &amp; WEB SERVICES</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase text-[#020C21] tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4">
          SEO &amp; Website Development <br className="hidden sm:inline" />
          <span className="text-[#4A78B0]">
            Services in Jaipur
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#4D5B77] text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2">
          Transparent INR &amp; international packages for Local SEO, Google Business Profile optimization, fast Next.js &amp; WordPress websites, editorial digital PR, and ongoing site support.
        </p>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#020C21]">
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-xs flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>MOBILE-FIRST SPEED</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-xs flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>GOOGLE SEARCH ESSENTIALS</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-xs flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>NEXT.JS + WORDPRESS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
