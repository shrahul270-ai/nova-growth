"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe,
  Newspaper,
  Search,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";

type FilterId = "all" | "seo-ai" | "web-eng" | "digital-pr" | "ecom-apps";

interface CaseStudyCard {
  id: string;
  filter: Exclude<FilterId, "all">;
  client: string;
  region: string;
  category: string;
  metric: string;
  metricLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePos: string;
  serviceHref: string;
  serviceLabel: string;
}

const FILTER_TABS: { id: FilterId; label: string; icon: React.ReactNode }[] = [
  { id: "all", label: "All Systems", icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: "seo-ai", label: "SEO & AI Search", icon: <Search className="w-3.5 h-3.5" /> },
  { id: "web-eng", label: "Next.js & Web", icon: <Code2 className="w-3.5 h-3.5" /> },
  { id: "digital-pr", label: "Digital PR", icon: <Newspaper className="w-3.5 h-3.5" /> },
  { id: "ecom-apps", label: "E-Com & Apps", icon: <ShoppingBag className="w-3.5 h-3.5" /> },
];

const FEATURED_CASE: CaseStudyCard = {
  id: "fashion-brand",
  filter: "ecom-apps",
  client: "Luxe Fashion US",
  region: "Los Angeles, USA",
  category: "Headless Commerce • E-Com & Apps",
  metric: "+340%",
  metricLabel: "Organic ARR Growth ($1.4M in 6 Months)",
  title: "Headless Next.js Storefront Built for Sub-0.8s Speed",
  summary:
    "Re-engineered a sluggish 4.5s monolithic theme into a Next.js App Router + Shopify GraphQL storefront with 1,800+ automated SKU schema clusters.",
  highlights: [
    "99/100 Core Web Vitals",
    "0.8s Mobile Load Time",
    "+48% Checkout Conversion",
  ],
  image: "/images/projects/fashion-brand.jpg",
  imageAlt: "Luxe Fashion US headless Next.js e-commerce storefront",
  imagePos: "object-[50%_18%]",
  serviceHref: "/services/flutter-app-dev",
  serviceLabel: "Explore Commerce & App Builds",
};

const CASE_STUDIES: CaseStudyCard[] = [
  {
    id: "saas-pipeline",
    filter: "seo-ai",
    client: "CloudSync Tech",
    region: "San Francisco, USA",
    category: "SEO & AI Search",
    metric: "+420% Demos",
    metricLabel: "Qualified Organic Pipeline",
    title: "Programmatic Search & AI Answer Visibility",
    summary:
      "Structured comparison clusters and JSON-LD entity graphs outranking legacy SaaS across Google and AI overviews.",
    highlights: [
      "Commercial keyword cluster architecture",
      "ChatGPT, Gemini & Perplexity citations",
      "Clean canonical & internal link graph",
    ],
    image: "/images/projects/saas-analytics.jpg",
    imageAlt: "CloudSync Tech B2B SaaS programmatic SEO analytics",
    imagePos: "object-center",
    serviceHref: "/services/seo-optimization",
    serviceLabel: "Explore SEO & AI Search",
  },
  {
    id: "fintech-app",
    filter: "web-eng",
    client: "VenturePay Global",
    region: "London, UK",
    category: "Next.js & Web Apps",
    metric: "99/100 CWV",
    metricLabel: "100K+ Monthly Active Users",
    title: "Sub-Second Edge Fintech Web Platform",
    summary:
      "Zero-trust React 19 + Next.js 16 interface engineered for instant global TTFB, strict CSP security, and high conversion.",
    highlights: [
      "Edge-cached SSR under 0.6s LCP",
      "Custom WordPress, PHP & React stacks",
      "ISO-grade security headers & speed",
    ],
    image: "/images/projects/fintech-app.jpg",
    imageAlt: "VenturePay Global fintech Next.js web application",
    imagePos: "object-center",
    serviceHref: "/services/website-development",
    serviceLabel: "Explore Web Engineering",
  },
  {
    id: "local-growth",
    filter: "digital-pr",
    client: "Apex Dental UK",
    region: "London, UK",
    category: "Digital PR & Links",
    metric: "#1 in 18 Areas",
    metricLabel: "+280% Patient Inquiries",
    title: "White-Hat Editorial Authority (DR 50–90+)",
    summary:
      "Direct journalist outreach and local search authority across 850+ vetted publications with 12-month indexation SLA.",
    highlights: [
      "850+ real high-traffic media outlets",
      "Strict DR 50–90+ organic verification",
      "Zero PBNs — 100% editorial placements",
    ],
    image: "/images/projects/local-growth.jpg",
    imageAlt: "Apex Dental UK local SEO and digital PR growth",
    imagePos: "object-center",
    serviceHref: "/guest-posting",
    serviceLabel: "Browse 850+ Publishers",
  },
];

const BENCHMARKS = [
  {
    label: "Page Speed (LCP)",
    before: "4.5s Legacy",
    after: "0.6s Next.js",
    pct: 95,
  },
  {
    label: "Search & AI Readiness",
    before: "28 / 100",
    after: "96 / 100",
    pct: 96,
  },
  {
    label: "Editorial Link Tier",
    before: "DR 18 Avg",
    after: "DR 72+ Avg",
    pct: 90,
  },
];

export default function GrowthCapabilitiesShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const allCases = [FEATURED_CASE, ...CASE_STUDIES];
  const focusedCase =
    activeFilter === "all"
      ? null
      : allCases.find((c) => c.filter === activeFilter) ?? FEATURED_CASE;

  return (
    <section
      id="capabilities"
      className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100 overflow-hidden"
    >
      {/* Subtle Clean Background Grid */}
      <div
        className="absolute inset-0 bg-grid-ink-240 opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Editorial Header + Minimal Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 sm:mb-11">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Selected Client Systems</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15]">
              Engineered for <span className="text-[#2563eb]">Real Revenue</span>, Not Vanity Metrics
            </h2>
          </div>

          {/* Clean Single-Row Minimal Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter client systems by capability"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#f8fafc] border border-slate-200/90 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0f172a]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="bentoFilterPill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#0f172a] shadow-xs"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {focusedCase === null ? (
            /* ===============================================================
               DEFAULT VIEW: CLEAN ASYMMETRIC WHITE EDITORIAL BENTO GRID
               =============================================================== */
            <motion.div
              key="all-bento"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="space-y-6"
            >
              {/* ROW 1: Featured Case Spotlight (7 cols) + Live Performance Uplift Card (5 cols) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Featured Case Card */}
                <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fafcff] to-[#edf5fd]/80 border border-[#bfdbfe] shadow-[0_18px_45px_-25px_rgba(37,99,235,0.22)] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#2563eb] uppercase tracking-wider mb-3">
                        <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                        <span>{FEATURED_CASE.client} • USA</span>
                      </div>

                      <div className="flex items-baseline gap-2.5 mb-2">
                        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f172a]">
                          {FEATURED_CASE.metric}
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          $1.4M ARR
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a] leading-snug mb-2">
                        {FEATURED_CASE.title}
                      </h3>

                      <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed mb-5">
                        {FEATURED_CASE.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {FEATURED_CASE.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-[11px] font-semibold text-[#1e293b]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                      <Link
                        href={`/projects/${FEATURED_CASE.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold transition-all shadow-xs"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] font-mono text-[#64748b]">
                        10-Week Build
                      </span>
                    </div>
                  </div>

                  {/* Clean Framed Image — No Cluttered Text Overlays */}
                  <div className="sm:col-span-6 p-3 sm:p-4 flex">
                    <div className="relative w-full min-h-[240px] sm:min-h-full rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100">
                      <Image
                        src={FEATURED_CASE.image}
                        alt={FEATURED_CASE.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 360px"
                        className={`object-cover ${FEATURED_CASE.imagePos}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Card: Clean Measured Uplift & Direct Action Card */}
                <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.14)] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono font-bold text-[#2563eb] uppercase tracking-wider">
                        Verified Agency Benchmarks
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[10.5px] font-mono font-bold text-[#1d4ed8]">
                        <Globe className="w-3 h-3" />
                        USA • UK • IN
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a] tracking-tight leading-snug mb-5">
                      Before vs After Client Architecture
                    </h3>

                    <div className="space-y-4">
                      {BENCHMARKS.map((row) => (
                        <div key={row.label} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#0f172a]">{row.label}</span>
                            <div className="font-mono text-[11px] flex items-center gap-1.5">
                              <span className="text-[#64748b] line-through">{row.before}</span>
                              <span className="text-[#94a3b8]">→</span>
                              <span className="font-extrabold text-[#1d4ed8]">{row.after}</span>
                            </div>
                          </div>
                          <div className="h-2 w-full rounded-full bg-[#f1f5f9] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#0ea5e9]"
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Links Footer */}
                  <div className="pt-5 mt-6 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                    <Link
                      href="/audit"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-bold transition-colors"
                    >
                      <span>Free Site Audit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/projects"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#f8fafc] hover:bg-slate-100 border border-slate-200 text-[#0f172a] text-xs font-bold transition-colors"
                    >
                      <span>All Case Studies</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* ROW 2: 3 Spacious, Gallery-Grade White Client Cards (Zero Overlapping Badges) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CASE_STUDIES.map((item) => (
                  <Link
                    key={item.id}
                    href={`/projects/${item.id}`}
                    className="group rounded-3xl bg-white border border-slate-200/90 hover:border-[#3b82f6] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {/* Clean Rounded Image Frame Inside White Padding */}
                      <div className="p-3 pb-0">
                        <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-slate-100">
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 380px"
                            className={`object-cover ${item.imagePos} group-hover:scale-105 transition-transform duration-500`}
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-mono font-bold text-[#2563eb] uppercase tracking-wide">
                            {item.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-extrabold shrink-0">
                            {item.metric}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-[17px] font-extrabold text-[#0f172a] group-hover:text-[#2563eb] transition-colors mb-1.5 leading-snug">
                          {item.client} — {item.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                      <span className="font-mono text-[11px] text-[#64748b]">
                        {item.region}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        View Case Study
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          ) : (
            /* ===============================================================
               FILTERED CAPABILITY SPOTLIGHT VIEW (CRISP WHITE 2-COLUMN)
               =============================================================== */
            <motion.div
              key={focusedCase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="rounded-3xl bg-gradient-to-br from-white via-[#fafcff] to-[#edf5fd]/80 border border-[#bfdbfe] shadow-[0_18px_45px_-25px_rgba(37,99,235,0.22)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wide">
                      {focusedCase.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-extrabold">
                      {focusedCase.metric}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug mb-2.5">
                    {focusedCase.client}: {focusedCase.title}
                  </h3>

                  <p className="text-[13.5px] sm:text-[15px] text-[#475569] leading-relaxed mb-6">
                    {focusedCase.summary}
                  </p>

                  <div className="space-y-2.5 mb-7">
                    {focusedCase.highlights.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2563eb] shrink-0" />
                        <span className="text-xs sm:text-[13px] font-semibold text-[#1e293b]">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                  <Link
                    href={focusedCase.serviceHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                  >
                    <span>{focusedCase.serviceLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/projects/${focusedCase.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] text-xs sm:text-sm font-bold transition-all"
                  >
                    <span>Read {focusedCase.client} Debrief</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 p-4 sm:p-6 flex">
                <div className="relative w-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-md">
                  <Image
                    src={focusedCase.image}
                    alt={focusedCase.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className={`object-cover ${focusedCase.imagePos}`}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
