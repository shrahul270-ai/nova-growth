"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BrandPartner {
  num: string;
  id: string;
  brand: string;
  sector: string;
  scope: string;
  outcome: string;
  image: string;
  imageAlt: string;
  mark: React.ReactNode;
}

const BRAND_PARTNERS: BrandPartner[] = [
  {
    num: "01",
    id: "verve-atelier",
    brand: "Verve Atelier",
    sector: "Luxury D2C Lifestyle",
    scope: "Global Brand Architecture & Organic Growth",
    outcome: "3.4x International Storefront Reach",
    image: "/images/collaborations/luxe-fashion.jpg",
    imageAlt: "Verve Atelier minimalist glass podium and luxury linen packaging studio showcase",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6l8 13L20 6" />
        <path d="M9 6l3 5 3-5" />
      </svg>
    ),
  },
  {
    num: "02",
    id: "solstice-developments",
    brand: "Solstice Developments",
    sector: "Architectural Real Estate",
    scope: "Flagship Digital Presence & Media Authority",
    outcome: "Top Organic Share Across 4 Markets",
    image: "/images/collaborations/luxury-estates.jpg",
    imageAlt: "Solstice Developments sunlit architectural glass tower scale model",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21h18" />
        <path d="M6 21V7l6-4 6 4v14" />
        <path d="M12 3v18" />
      </svg>
    ),
  },
  {
    num: "03",
    id: "kinetix-treasury",
    brand: "Kinetix Treasury",
    sector: "Enterprise Fintech",
    scope: "AI Search Visibility & Trust Infrastructure",
    outcome: "4.2x Qualified Enterprise Inquiries",
    image: "/images/collaborations/fintech-saas.jpg",
    imageAlt: "Kinetix Treasury translucent frosted glass cube and brushed metallic sculpture",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 12h6M12 9v6" />
      </svg>
    ),
  },
  {
    num: "04",
    id: "alpen-retreats",
    brand: "Alpen Retreats",
    sector: "Boutique Hospitality",
    scope: "Direct Experience Platform & Local Discovery",
    outcome: "240% Surge in Direct Guest Bookings",
    image: "/images/collaborations/alpine-resort.jpg",
    imageAlt: "Alpen Retreats modern glass chalet terrace overlooking alpine mountains",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 19l6-11 4 6 3-4 5 9H3z" />
      </svg>
    ),
  },
  {
    num: "05",
    id: "kanso-wellness",
    brand: "Kanso Wellness",
    sector: "Connected Health & Wearables",
    scope: "Product Launch Experience & Search Scaling",
    outcome: "18+ Countries Launch Visibility",
    image: "/images/collaborations/apex-wellness.jpg",
    imageAlt: "Kanso Wellness brushed aluminum wearable ring and frosted bottle on white pedestal",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

const WORDMARK_STRIP = [
  { name: "VERVE ATELIER", mark: "◇" },
  { name: "SOLSTICE", mark: "△" },
  { name: "KINETIX", mark: "▣" },
  { name: "ALPEN RETREATS", mark: "◈" },
  { name: "KANSO LABS", mark: "◎" },
  { name: "MAISON LUMIÈRE", mark: "✦" },
  { name: "NORDIC FORM", mark: "⬡" },
  { name: "AETHER CLOUD", mark: "❖" },
];

export default function BrandCollaborationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRAND_PARTNERS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = BRAND_PARTNERS[activeIndex] || BRAND_PARTNERS[0];

  return (
    <section
      id="brand-collaborations"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white text-[#0f172a] border-y border-slate-200/70 overflow-hidden font-satoshi"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. Minimalist Editorial Header Band (No boxes or pills) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#2563eb] block mb-2">
              Brand Collaborations
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.08]">
              Co-Creating With{" "}
              <span className="text-[#2563eb]">Category-Defining</span> Brands
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-xs sm:text-[14px] text-[#475569] max-w-sm md:text-right leading-relaxed">
              Independent brand partnerships built on architectural design, organic search authority, and global reach.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0f172a] hover:text-[#2563eb] transition-colors group w-fit"
            >
              <span>Collaborate With Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* 2. Interactive Hairline Brand Runway Selector (Pure horizontal tabs, zero cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-b border-slate-200">
          {BRAND_PARTNERS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPaused(true);
                }}
                className={`relative text-left py-4 sm:py-5 px-3 sm:px-4 transition-all cursor-pointer group border-r last:border-r-0 border-slate-100 ${
                  isSelected ? "bg-[#f8fbff]" : "bg-white hover:bg-slate-50/70"
                }`}
              >
                {/* Animated Top Active Hairline Bar */}
                <span
                  className={`absolute top-0 left-0 right-0 h-[2.5px] transition-all duration-300 ${
                    isSelected ? "bg-[#2563eb] opacity-100" : "bg-transparent opacity-0 group-hover:bg-slate-300 group-hover:opacity-100"
                  }`}
                />

                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-widest ${
                      isSelected ? "text-[#2563eb]" : "text-slate-400"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span
                    className={`transition-colors ${
                      isSelected ? "text-[#2563eb]" : "text-slate-400 group-hover:text-[#0f172a]"
                    }`}
                  >
                    {item.mark}
                  </span>
                </div>

                <div
                  className={`text-sm sm:text-[15px] font-extrabold tracking-tight truncate transition-colors ${
                    isSelected ? "text-[#0f172a]" : "text-slate-600 group-hover:text-[#0f172a]"
                  }`}
                >
                  {item.brand}
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {item.sector}
                </div>
              </button>
            );
          })}
        </div>

        {/* 3. Full-Width Panoramic Exhibition Stage (Not a card grid, not left-text/right-image) */}
        <div className="relative mt-6 sm:mt-8 rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#f8fafc] border border-slate-200/80">
          <div className="relative w-full h-[290px] sm:h-[390px] lg:h-[460px]">
            <Image
              key={active.image}
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover transition-all duration-700"
            />
            {/* Minimal Subtle Bottom Scrim for Caption Contrast */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/15 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Minimalist Bottom Editorial Caption Strip */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest text-[#2563eb] font-bold mb-1">
                  <span>{active.num} / 05</span>
                  <span className="text-slate-300">•</span>
                  <span>{active.sector}</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a]">
                  {active.brand}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                  {active.scope}
                </p>
              </div>

              <div className="sm:text-right border-l-2 sm:border-l-0 sm:border-r-2 border-[#2563eb] pl-3 sm:pl-0 sm:pr-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 block">
                  Collaboration Impact
                </span>
                <span className="text-sm sm:text-lg font-extrabold text-[#0f172a]">
                  {active.outcome}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Pure Typographic Partner Wordmark Runway (No cards, no pill boxes) */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-slate-200/80">
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_8%,#000_92%,transparent_100%)]">
            <div className="animate-marquee-scroll [animation-duration:28s] flex items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-10 sm:gap-14 shrink-0 pr-10 sm:pr-14"
                >
                  {WORDMARK_STRIP.map((item) => (
                    <div
                      key={`${dup}-${item.name}`}
                      className="flex items-center gap-2.5 text-slate-400 hover:text-[#0f172a] transition-colors select-none shrink-0"
                    >
                      <span className="text-base text-[#2563eb]">{item.mark}</span>
                      <span className="text-xs sm:text-sm font-extrabold tracking-[0.18em] whitespace-nowrap">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
