"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Globe2,
  Handshake,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface BrandCollaboration {
  id: string;
  slug: string;
  brand: string;
  sector: string;
  region: string;
  tagline: string;
  stat: string;
  statLabel: string;
  secondaryMetric: string;
  summary: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  accentBg: string;
  mark: React.ReactNode;
}

const COLLABORATIONS: BrandCollaboration[] = [
  {
    id: "luxe-fashion",
    slug: "fashion-brand",
    brand: "Luxe Fashion US",
    sector: "D2C Apparel & E-Commerce",
    region: "Los Angeles, USA",
    tagline: "Headless Next.js Storefront & International Product SEO",
    stat: "+340%",
    statLabel: "Organic Revenue Lift",
    secondaryMetric: "99/100 Core Web Vitals",
    summary:
      "Migrated 1,800+ SKUs onto a sub-second edge storefront with automated Product Schema JSON-LD and high-authority fashion media placements.",
    image: "/images/projects/fashion-brand.jpg",
    imageAlt: "Luxe Fashion US headless commerce storefront collaboration",
    deliverables: ["Headless Next.js", "Collection SEO", "Digital PR"],
    accentBg: "from-sky-500 to-indigo-600",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 3h12l3 6-9 12L3 9l3-6z" />
        <path d="M3 9h18" />
      </svg>
    ),
  },
  {
    id: "dubai-realty",
    slug: "dubai-real-estate",
    brand: "Aurelia Luxury Estates",
    sector: "Global Real Estate",
    region: "Dubai & Zurich",
    tagline: "Multilingual Property Portal & Authority Media Syndication",
    stat: "+663%",
    statLabel: "Qualified Investor Leads",
    secondaryMetric: "DA 64 Authority Scaled",
    summary:
      "Engineered a high-conversion international showcase with instant multi-currency quoting and 45+ editorial backlinks across premier property publications.",
    image: "/images/projects/real-estate.jpg",
    imageAlt: "Aurelia Luxury Estates digital platform collaboration",
    deliverables: ["Multilingual SSR", "45+ PR Features", "Lead Architecture"],
    accentBg: "from-blue-500 to-cyan-500",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    id: "saas-analytics",
    slug: "saas-pipeline",
    brand: "Vesper Cloud AI",
    sector: "B2B SaaS & AI Platform",
    region: "London & San Francisco",
    tagline: "AI Search Visibility (GEO/AEO) & High-Intent Demo Funnel",
    stat: "4.2x",
    statLabel: "Pipeline Demo Growth",
    secondaryMetric: "Top Cited in AI Search",
    summary:
      "Built programmatic comparison hubs and semantic entity authority so enterprise buyers discover Vesper first across Google, ChatGPT, and Perplexity.",
    image: "/images/projects/saas-analytics.jpg",
    imageAlt: "Vesper Cloud AI SaaS analytics and GEO collaboration",
    deliverables: ["GEO & AEO", "Programmatic SEO", "DR 80+ Links"],
    accentBg: "from-indigo-500 to-sky-500",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
      </svg>
    ),
  },
  {
    id: "fintech-vault",
    slug: "fintech-app",
    brand: "FinVault Global",
    sector: "Fintech & Payments",
    region: "Singapore & UAE",
    tagline: "Security-Hardened Web Portal & Financial PR Network",
    stat: "92",
    statLabel: "Top-3 Keyword Wins",
    secondaryMetric: "0.4s Global Edge TTFB",
    summary:
      "Delivered an enterprise-grade fintech hub paired with verified financial media coverage to accelerate cross-border merchant trust and organic signups.",
    image: "/images/projects/fintech-app.jpg",
    imageAlt: "FinVault Global fintech collaboration",
    deliverables: ["Enterprise Web", "Financial PR", "Technical SEO"],
    accentBg: "from-cyan-500 to-blue-600",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="M3 10h18M7 15h4" />
      </svg>
    ),
  },
  {
    id: "pulse-wellness",
    slug: "fitness-app",
    brand: "Apex Pulse Studio",
    sector: "Health, Fitness & Mobile",
    region: "UK & North America",
    tagline: "Cross-Platform App Growth & Local-to-Global Search Engine",
    stat: "+240%",
    statLabel: "Direct Member Bookings",
    secondaryMetric: "4.9★ App Store Growth",
    summary:
      "Unified Flutter mobile engagement with hyper-fast web landing funnels and Google Map Pack dominance for multi-city studio launches.",
    image: "/images/projects/fitness-app.jpg",
    imageAlt: "Apex Pulse Studio mobile and growth collaboration",
    deliverables: ["Mobile & Web", "Local Map SEO", "Conversion CRO"],
    accentBg: "from-emerald-500 to-cyan-600",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h4l3-7 4 14 3-7h4" />
      </svg>
    ),
  },
];

const COLLAB_LOGOS = [
  { name: "Luxe Fashion US", tag: "D2C Commerce" },
  { name: "Aurelia Estates", tag: "Dubai & EU" },
  { name: "Vesper Cloud AI", tag: "B2B SaaS" },
  { name: "FinVault Global", tag: "Fintech" },
  { name: "Apex Pulse Studio", tag: "Health & App" },
  { name: "Hotel Mira Zermatt", tag: "Swiss Hospitality" },
  { name: "40,850+ Publishers", tag: "Editorial PR" },
];

export default function BrandCollaborationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);

  useEffect(() => {
    if (isAutoPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COLLABORATIONS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPaused]);

  const active = COLLABORATIONS[activeIndex] || COLLABORATIONS[0];

  return (
    <section
      id="brand-collaborations"
      onMouseEnter={() => setIsAutoPaused(true)}
      onMouseLeave={() => setIsAutoPaused(false)}
      className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-gradient-to-br from-[#060c1a] via-[#0b152d] to-[#0f172a] text-white border-y border-sky-500/20 overflow-hidden font-satoshi"
    >
      {/* Architectural Grid & Ambient Sky-Blue Aura */}
      <div
        className="absolute inset-0 bg-grid-white-240 opacity-15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 left-1/3 w-[560px] h-[340px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.18)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 right-1/4 w-[460px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.18)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Editorial Split Header + Live Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 font-mono text-[11px] font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
              <Handshake className="w-3.5 h-3.5 text-sky-400" />
              <span>Global Brand Collaborations</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-white leading-[1.12]">
              Brands We{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#34d399] bg-clip-text text-transparent">
                Co-Build &amp; Scale
              </span>{" "}
              Worldwide
            </h2>

            <p className="text-[13px] sm:text-[15px] text-slate-300 mt-2.5 leading-relaxed max-w-xl font-normal">
              Select a featured collaboration below to see how we pair sub-second engineering with authoritative SEO and Digital PR to unlock measurable revenue.
            </p>
          </div>

          {/* 3 Compact Benchmark Badges */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
            {[
              { val: "120+", lbl: "Global Brands" },
              { val: "18+", lbl: "Countries" },
              { val: "40.8K+", lbl: "Media Partners" },
            ].map((stat) => (
              <div
                key={stat.lbl}
                className="px-3.5 sm:px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md text-center"
              >
                <div className="text-base sm:text-lg font-black text-white tracking-tight">
                  {stat.val}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-sky-300/90">
                  {stat.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 12-Col Collaboration Spotlight Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left Rail: Interactive Brand Selector (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {COLLABORATIONS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsAutoPaused(true);
                  }}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer group ${
                    isSelected
                      ? "bg-gradient-to-r from-sky-500/20 via-blue-600/15 to-white/[0.06] border-sky-400/70 shadow-[0_12px_32px_-12px_rgba(56,189,248,0.45)]"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.accentBg} flex items-center justify-center text-white shrink-0 shadow-md transition-transform duration-300 ${
                        isSelected ? "scale-105" : "opacity-85 group-hover:opacity-100"
                      }`}
                    >
                      {item.mark}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-[15px] font-extrabold text-white truncate">
                          {item.brand}
                        </span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 block truncate">
                        {item.sector} • {item.region}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-lg text-[11px] font-extrabold font-mono border ${
                        isSelected
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                          : "bg-white/[0.05] text-sky-300 border-white/10"
                      }`}
                    >
                      {item.stat}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Rich Visual Collaboration Showcase Card (7 Cols) */}
          <div className="lg:col-span-7 rounded-[28px] bg-gradient-to-b from-white/[0.08] to-white/[0.03] border border-white/15 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl overflow-hidden flex flex-col justify-between">
            {/* Visual Header Frame */}
            <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
              <Image
                key={active.image}
                src={active.image}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091124] via-[#091124]/45 to-transparent" />

              {/* Top Floating Badges */}
              <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060c1a]/75 backdrop-blur-md border border-white/20 text-[11px] font-bold text-sky-300">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Featured Collaboration</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/35 text-[11px] font-bold text-emerald-300">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>{active.region}</span>
                </span>
              </div>

              {/* Bottom Hero Stat Overlay */}
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-sky-300 font-bold block">
                    {active.sector}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {active.brand}
                  </h3>
                </div>

                <div className="px-3.5 py-2 rounded-2xl bg-[#060c1a]/80 backdrop-blur-md border border-emerald-400/30 text-right">
                  <div className="text-lg sm:text-xl font-black text-emerald-400 leading-none">
                    {active.stat}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-300 mt-1">
                    {active.statLabel}
                  </div>
                </div>
              </div>
            </div>

            {/* Collaboration Details Body */}
            <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-sm sm:text-base font-bold text-sky-300 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{active.tagline}</span>
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-1 rounded-full">
                    ✓ {active.secondaryMetric}
                  </span>
                </div>

                <p className="text-xs sm:text-[14px] text-slate-300 leading-relaxed">
                  {active.summary}
                </p>

                {/* Deliverable Chips */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {active.deliverables.map((deliv) => (
                    <span
                      key={deliv}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                      <span>{deliv}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/projects/${active.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0f172a] hover:bg-sky-50 text-xs sm:text-[13px] font-extrabold transition-all shadow-lg active:scale-95"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/35 text-sky-200 text-xs sm:text-[13px] font-bold transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                  <span>Start a Brand Collaboration</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Continuous Partner Network Marquee Bar */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
              <span>Collaborative Ecosystem &amp; Media Network</span>
            </span>
            <Link
              href="/projects"
              className="text-xs font-bold text-sky-300 hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>All Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_6%,#000_94%,transparent_100%)]">
            <div className="animate-marquee-scroll [animation-duration:30s] flex items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex items-center gap-3 shrink-0 pr-3"
                >
                  {COLLAB_LOGOS.map((partner) => (
                    <div
                      key={`${dup}-${partner.name}`}
                      className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5 shrink-0"
                    >
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      <span className="text-xs font-bold text-white whitespace-nowrap">
                        {partner.name}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                        • {partner.tag}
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
