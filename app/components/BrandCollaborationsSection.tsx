"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Globe2,
  Handshake,
  Layers,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface BrandCollaboration {
  id: string;
  brand: string;
  sector: string;
  region: string;
  scope: string;
  impact: string;
  summary: string;
  initials: string;
  accentGradient: string;
  pillColor: string;
  deliverables: string[];
  icon: React.ReactNode;
}

const BRAND_COLLABORATIONS: BrandCollaboration[] = [
  {
    id: "nordhaus-estates",
    brand: "Nordhaus Estates",
    sector: "Luxury Real Estate",
    region: "Zurich & Munich",
    scope: "Next.js Architecture + Digital PR",
    impact: "+663% Inbound Leads",
    summary:
      "Rebuilt their European showcase into a sub-second multilingual platform paired with 45+ editorial media features.",
    initials: "NE",
    accentGradient: "from-[#0f172a] via-[#1e3a8a] to-[#0284c7]",
    pillColor: "text-[#1d4ed8]",
    deliverables: ["Next.js SSR", "DA 64 Scaled", "Editorial PR"],
    icon: <Building2 className="w-3.5 h-3.5" />,
  },
  {
    id: "luxe-fashion-us",
    brand: "Luxe Fashion US",
    sector: "D2C Apparel & E-Commerce",
    region: "Los Angeles, USA",
    scope: "Headless Storefront + Product SEO",
    impact: "+340% Organic Revenue",
    summary:
      "Migrated 1,800+ SKUs to an edge-cached storefront with automated product schema and conversion-tuned mobile checkout.",
    initials: "LF",
    accentGradient: "from-[#0f172a] via-[#1d4ed8] to-[#3b82f6]",
    pillColor: "text-[#2563eb]",
    deliverables: ["Headless Commerce", "99/100 CWV", "Schema JSON-LD"],
    icon: <ShoppingBag className="w-3.5 h-3.5" />,
  },
  {
    id: "hotel-mira-zermatt",
    brand: "Hotel Mira Zermatt",
    sector: "Hospitality & Resorts",
    region: "Swiss Alps",
    scope: "Direct Booking + Local Map SEO",
    impact: "+240% Direct Bookings",
    summary:
      "Engineered a direct reservation engine in English, German, and French to cut third-party OTA commissions.",
    initials: "HM",
    accentGradient: "from-[#0f172a] via-[#0e7490] to-[#0891b2]",
    pillColor: "text-[#0e7490]",
    deliverables: ["0.4s Load", "Multilingual SEO", "Direct Booking"],
    icon: <Globe2 className="w-3.5 h-3.5" />,
  },
  {
    id: "vesper-cloud-ai",
    brand: "Vesper Cloud AI",
    sector: "B2B SaaS & AI Platform",
    region: "London & San Francisco",
    scope: "AI Search (GEO) + Demo Funnel",
    impact: "4.2x Qualified Demos",
    summary:
      "Structured comparison hubs and entity authority signals to capture buyer intent across Google, ChatGPT, and Perplexity.",
    initials: "VC",
    accentGradient: "from-[#090d1f] via-[#0369a1] to-[#0ea5e9]",
    pillColor: "text-[#0284c7]",
    deliverables: ["GEO & AEO", "SaaS Funnels", "DR 80+ Links"],
    icon: <Layers className="w-3.5 h-3.5" />,
  },
  {
    id: "finvault-global",
    brand: "FinVault Global",
    sector: "Fintech & Payments",
    region: "Singapore & UAE",
    scope: "Security-Hardened Portal + PR",
    impact: "92 Top-3 Rankings",
    summary:
      "Built high-trust product documentation and secured authoritative financial media placements for enterprise credibility.",
    initials: "FV",
    accentGradient: "from-[#090d1f] via-[#1e40af] to-[#0284c7]",
    pillColor: "text-[#1e40af]",
    deliverables: ["Enterprise Web", "Authority PR", "Technical SEO"],
    icon: <TrendingUp className="w-3.5 h-3.5" />,
  },
];

const PARTNER_PILLS = [
  "Nordhaus Estates",
  "Luxe Fashion US",
  "Hotel Mira Zermatt",
  "Vesper Cloud AI",
  "FinVault Global",
  "40,850+ Media Publishers",
];

export default function BrandCollaborationsSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="brand-collaborations"
      className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] border-y border-blue-100 relative overflow-hidden font-satoshi"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold tracking-wider uppercase mb-2.5 shadow-2xs">
            <Handshake className="w-3.5 h-3.5" />
            <span>Trusted Brand Partnerships</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#0f172a] mb-2 leading-snug">
            Brand Collaborations
          </h2>
          <p className="text-[13px] sm:text-[15px] text-[#475569] max-w-xl mx-auto leading-relaxed font-normal">
            Co-building high-speed digital platforms, organic search dominance, and global media authority with ambitious brands across 18+ countries.
          </p>
        </div>

        {/* Partner Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-7">
          {PARTNER_PILLS.map((partner) => (
            <span
              key={partner}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-blue-100 text-[11px] sm:text-xs font-bold text-[#0f172a] shadow-2xs"
            >
              <Sparkles className="w-3 h-3 text-[#2563eb]" />
              <span>{partner}</span>
            </span>
          ))}
        </div>

        {/* Continuous Horizontal Brand Collaborations Marquee */}
        <div className="relative w-full overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent_0%,#000_4%,#000_96%,transparent_100%)]">
          <div
            className="animate-marquee-scroll [animation-duration:38s] flex items-stretch"
            style={{ animationPlayState: isPaused ? "paused" : undefined }}
          >
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-stretch gap-4 sm:gap-6 shrink-0 pr-4 sm:pr-6"
              >
                {BRAND_COLLABORATIONS.map((item) => (
                  <article
                    key={`${dupIdx}-${item.id}`}
                    className="group relative w-[296px] sm:w-[368px] shrink-0 rounded-[22px] bg-white border border-slate-200/90 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.12)] hover:-translate-y-1.5 hover:border-blue-400/90 hover:shadow-[0_24px_54px_-12px_rgba(37,99,235,0.2)] transition-all duration-300 flex flex-col justify-between overflow-hidden text-left"
                  >
                    <div>
                      {/* Card Top Banner */}
                      <div
                        className={`relative h-[84px] w-full bg-gradient-to-br ${item.accentGradient} px-5 pt-3.5 overflow-hidden`}
                      >
                        <div
                          className="absolute inset-0 bg-grid-white-240 opacity-30 pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[10.5px] font-bold tracking-wide uppercase">
                            {item.icon}
                            <span>{item.sector}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#090d1f]/55 border border-white/15 text-blue-100 font-mono text-[10px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>{item.region}</span>
                          </span>
                        </div>
                      </div>

                      {/* Brand Monogram + Details */}
                      <div className="px-5 sm:px-6 pb-4">
                        <div className="relative flex items-end justify-between -mt-8 mb-3">
                          <div
                            className={`w-[64px] h-[64px] rounded-2xl bg-gradient-to-br ${item.accentGradient} ring-4 ring-white shadow-lg flex items-center justify-center border border-white/20 group-hover:scale-[1.03] transition-transform duration-300`}
                          >
                            <span className="text-lg font-extrabold tracking-tight text-white font-mono">
                              {item.initials}
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10.5px] font-extrabold text-emerald-700">
                            <TrendingUp className="w-3 h-3" />
                            <span>{item.impact}</span>
                          </span>
                        </div>

                        <div className="mb-1.5">
                          <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors tracking-tight leading-snug flex items-center gap-1.5">
                            <span>{item.brand}</span>
                            <BadgeCheck className="w-4 h-4 text-[#2563eb] shrink-0" aria-hidden="true" />
                          </h3>
                          <p className={`text-[11.5px] font-bold mt-0.5 ${item.pillColor}`}>
                            {item.scope}
                          </p>
                        </div>

                        <p className="text-[12.5px] text-[#475569] leading-[1.45] font-normal">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    {/* Deliverables Footer */}
                    <div className="bg-[#f8fafc] border-t border-slate-100 px-5 sm:px-6 py-2.5 flex flex-wrap items-center gap-1.5">
                      {item.deliverables.map((deliv) => (
                        <span
                          key={deliv}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-[#0f172a] shadow-2xs group-hover:border-blue-300 group-hover:text-[#1d4ed8] transition-colors"
                        >
                          {deliv}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Controls + CTA */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-[#0f172a] font-semibold shadow-2xs hover:border-blue-300 hover:text-[#1d4ed8] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Resume Slide</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" />
                <span>Pause Slide</span>
              </>
            )}
          </button>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold shadow-sm transition-colors"
          >
            <span>Explore Collaboration Case Studies</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#bfdbfe] hover:border-blue-400 text-[#1d4ed8] font-bold shadow-2xs transition-colors"
          >
            <span>Partner With Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
