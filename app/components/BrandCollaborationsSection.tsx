"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Handshake,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type CollabCategory = "all" | "commerce" | "tech" | "property";

interface BrandCollaboration {
  id: string;
  slug: string;
  brand: string;
  sector: string;
  region: string;
  category: Exclude<CollabCategory, "all">;
  metric: string;
  metricLabel: string;
  headline: string;
  image: string;
  imageAlt: string;
  tags: string[];
  mark: React.ReactNode;
}

const BRAND_COLLABORATIONS: BrandCollaboration[] = [
  {
    id: "luxe-fashion",
    slug: "fashion-brand",
    brand: "Luxe Fashion US",
    sector: "D2C Apparel & E-Commerce",
    region: "Los Angeles, USA",
    category: "commerce",
    metric: "+340%",
    metricLabel: "Organic Revenue",
    headline: "Headless Next.js storefront & 1,800+ SKU product SEO scaling.",
    image: "/images/collaborations/luxe-fashion.jpg",
    imageAlt: "Minimalist glass podium with luxury D2C fashion packaging in daylight studio",
    tags: ["Next.js Storefront", "99/100 CWV", "Digital PR"],
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12l3 6-9 12L3 9l3-6z" />
        <path d="M3 9h18" />
      </svg>
    ),
  },
  {
    id: "aurelia-estates",
    slug: "dubai-real-estate",
    brand: "Aurelia Luxury Estates",
    sector: "Global Real Estate",
    region: "Dubai & Zurich",
    category: "property",
    metric: "+663%",
    metricLabel: "Investor Leads",
    headline: "Multilingual architectural showcase & 45+ editorial media placements.",
    image: "/images/collaborations/luxury-estates.jpg",
    imageAlt: "Sunlit architectural glass skyscraper scale model on white studio surface",
    tags: ["Multilingual SSR", "DA 64 Authority", "45+ PR Links"],
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    id: "vesper-finvault",
    slug: "fintech-app",
    brand: "FinVault & Vesper AI",
    sector: "Fintech & B2B SaaS",
    region: "London & Singapore",
    category: "tech",
    metric: "4.2x",
    metricLabel: "Demo & Signups",
    headline: "AI search visibility (GEO/AEO) and sub-second enterprise web hub.",
    image: "/images/collaborations/fintech-saas.jpg",
    imageAlt: "Translucent frosted glass cube and brushed metallic sculpture in white studio",
    tags: ["GEO & AEO", "0.4s Edge TTFB", "DR 80+ PR"],
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
  },
  {
    id: "hotel-mira",
    slug: "local-growth",
    brand: "Hotel Mira Zermatt",
    sector: "Luxury Hospitality",
    region: "Swiss Alps",
    category: "property",
    metric: "+240%",
    metricLabel: "Direct Bookings",
    headline: "Zero-commission direct reservation engine & multilingual map rankings.",
    image: "/images/collaborations/alpine-resort.jpg",
    imageAlt: "Sunlit modern glass chalet terrace overlooking misty alpine mountains",
    tags: ["Direct Booking", "#1 Map Pack", "3 Languages"],
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 20l6-10 4 6 3-4 5 8H3z" />
      </svg>
    ),
  },
  {
    id: "apex-pulse",
    slug: "fitness-app",
    brand: "Apex Pulse Studio",
    sector: "Wellness & Mobile App",
    region: "UK & North America",
    category: "commerce",
    metric: "4.9★",
    metricLabel: "App & Web Growth",
    headline: "Cross-platform mobile launch paired with high-converting local funnels.",
    image: "/images/collaborations/apex-wellness.jpg",
    imageAlt: "Minimalist brushed-aluminum smart ring and frosted bottle on white pedestal",
    tags: ["Flutter + Web", "Local SEO", "CRO Funnels"],
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h4l3-7 4 14 3-7h4" />
      </svg>
    ),
  },
];

const FILTER_TABS: { id: CollabCategory; label: string }[] = [
  { id: "all", label: "All Collaborations (5)" },
  { id: "commerce", label: "D2C & Lifestyle" },
  { id: "property", label: "Real Estate & Hospitality" },
  { id: "tech", label: "SaaS & Fintech" },
];

export default function BrandCollaborationsSection() {
  const [activeCategory, setActiveCategory] = useState<CollabCategory>("all");

  const visibleItems =
    activeCategory === "all"
      ? BRAND_COLLABORATIONS
      : BRAND_COLLABORATIONS.filter((item) => item.category === activeCategory);

  const getDesktopSpanClass = (idx: number, total: number) => {
    if (total === 5) {
      // Signature 2 + 3 architectural visual gallery
      if (idx === 0) return "lg:col-span-7";
      if (idx === 1) return "lg:col-span-5";
      return "lg:col-span-4";
    }
    if (total === 2) return "lg:col-span-6";
    if (total === 1) return "lg:col-span-12 max-w-3xl mx-auto w-full";
    return "lg:col-span-4";
  };

  return (
    <section
      id="brand-collaborations"
      className="relative py-16 sm:py-22 px-4 sm:px-8 lg:px-12 bg-white text-[#0f172a] border-y border-slate-100 overflow-hidden font-satoshi"
    >
      {/* Subtle Light Architectural Blueprint Texture */}
      <div
        className="absolute inset-0 bg-grid-ink-240 opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Handshake className="w-3.5 h-3.5" />
            <span>Brand Collaborations • Global Showcase</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-[#0f172a] leading-[1.12]">
            Brands We{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">
              Collaborate &amp; Scale
            </span>{" "}
            With
          </h2>

          <p className="text-[13px] sm:text-[15px] text-[#475569] mt-2.5 leading-relaxed max-w-2xl mx-auto font-normal">
            From luxury D2C storefronts and Swiss hospitality to enterprise SaaS and fintech — explore the brands we co-build with across 18+ countries.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#0f172a] text-white border-[#0f172a] shadow-md"
                    : "bg-[#f8fafc] text-[#475569] border-slate-200 hover:border-[#3b82f6] hover:text-[#1d4ed8] hover:bg-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Full-Bleed Architectural Gallery Grid (Zero left-text / right-image split) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {visibleItems.map((item, idx) => {
            const isTopFeatured = visibleItems.length === 5 && idx < 2;
            return (
              <Link
                key={item.id}
                href={`/projects/${item.slug}`}
                className={`group relative rounded-[28px] overflow-hidden border border-slate-200/90 hover:border-[#3b82f6] bg-white shadow-[0_18px_45px_-28px_rgba(15,23,42,0.22)] hover:shadow-[0_28px_60px_-22px_rgba(37,99,235,0.28)] transition-all duration-500 flex flex-col justify-end ${
                  isTopFeatured ? "min-h-[340px] sm:min-h-[380px]" : "min-h-[320px] sm:min-h-[350px]"
                } ${getDesktopSpanClass(idx, visibleItems.length)}`}
              >
                {/* Full-Bleed Studio Photograph */}
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={
                    isTopFeatured
                      ? "(max-width: 1024px) 100vw, 720px"
                      : "(max-width: 1024px) 100vw, 440px"
                  }
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Soft Light-to-Clear Readability Scrim (only bottom so top bright studio photography shines) */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/35 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Top Floating Pill Row */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11px] font-bold text-[#0f172a] shadow-xs">
                    <span className="text-[#2563eb]">{item.mark}</span>
                    <span>{item.sector}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0f172a]/90 backdrop-blur-md text-white text-[11px] font-extrabold font-mono shadow-xs">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    <span>{item.metric}</span>
                  </span>
                </div>

                {/* Bottom Floating Frosted White Glass Card */}
                <div className="relative z-10 m-3.5 sm:m-4 p-4 sm:p-5 rounded-2xl bg-white/92 backdrop-blur-xl border border-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.14)] group-hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors truncate">
                          {item.brand}
                        </h3>
                        <BadgeCheck className="w-4 h-4 text-[#2563eb] shrink-0" />
                      </div>
                      <span className="text-[11px] font-mono text-[#64748b] block">
                        {item.region} • {item.metric} {item.metricLabel}
                      </span>
                    </div>

                    <span className="w-9 h-9 rounded-xl bg-[#edf5fd] group-hover:bg-[#2563eb] text-[#2563eb] group-hover:text-white border border-[#bfdbfe] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-2 line-clamp-2">
                    {item.headline}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-lg bg-[#f8fafc] border border-slate-200/90 text-[10.5px] font-semibold text-[#0f172a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Clean White Bottom Collaboration Bar */}
        <div className="mt-10 p-5 sm:p-6 rounded-3xl bg-[#f8fafc] border border-[#bfdbfe]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs font-bold text-[#0f172a]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>120+ Active Brand Collaborations</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs">
              <span>40,850+ Verified Media Publishers</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0f172a] text-xs font-bold transition-colors"
            >
              <span>All Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold transition-colors shadow-sm"
            >
              <span>Collaborate With Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
