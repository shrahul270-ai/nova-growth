"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Technical3DHero from "./components/Technical3DHero";
import TechnicalSchematicBanner from "./components/TechnicalSchematicBanner";
import Leadership3DCards from "./components/Leadership3DCards";
import {
  Search,
  Globe,
  CheckCircle2,
  ArrowRight,
  Zap,
  BarChart3,
  Cpu,
  Terminal,
} from "lucide-react";

export default function Home() {
  // Work showcase category filter
  const [workFilter, setWorkFilter] = useState<string>("ALL");

  // State for 20-Point Real SEO Audit Tool
  const [auditUrl, setAuditUrl] = useState("");
  const [auditEmail, setAuditEmail] = useState("");
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditError, setAuditError] = useState<string | null>(null);
  const [auditReport, setAuditReport] = useState<any | null>(null);

  const handleRunLiveAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditUrl.trim()) return;
    setAuditLoading(true);
    setAuditError(null);
    setAuditReport(null);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: auditUrl.trim(),
          email: auditEmail.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setAuditError(data.error || "Unable to scan website. Please verify URL is live.");
      } else {
        setAuditReport(data);
      }
    } catch {
      setAuditError("Network timeout while scanning the target website.");
    } finally {
      setAuditLoading(false);
    }
  };

  // State for FAQ Accordion (collapsed by default until user clicks +)
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Work Showcase Bento Items
  const workItems = [
    {
      id: "fashion-brand",
      title: "LUXE FASHION US",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "HEADLESS COMMERCE",
      desc: "Re-engineered monolithic shop into a headless Next.js frontend with sub-0.8s load time and 1,800 SKU schema clusters.",
      extraDesc:
        "Migrated from a 4.5s legacy theme to Next.js App Router + Shopify Storefront GraphQL with 99/100 Core Web Vitals. Eliminated 12,000+ duplicate faceted filter URLs through clean canonical collection clustering and automated Product & AggregateRating JSON-LD schema—scaling organic revenue by +340% ($1.4M incremental ARR in 6 months).",
      image: "/images/projects/fashion-brand.jpg",
      alt: "Luxe Fashion US headless Next.js e-commerce storefront with sub-0.8s speed and structured schema",
      span: "lg:col-span-2 lg:row-span-2",
      height: "min-h-[380px] sm:min-h-[460px] lg:min-h-[500px]",
    },
    {
      id: "saas-pipeline",
      title: "CLOUDSYNC TECH",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "PROGRAMMATIC SEO",
      desc: "Programmatic search engine deployment with structured comparison clusters outranking legacy SaaS competitors.",
      image: "/images/projects/saas-analytics.jpg",
      alt: "CloudSync Tech enterprise B2B SaaS programmatic SEO and comparison search platform",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fitness-app",
      title: "PULSEFIT PRO",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "MOBILE WEB APP",
      desc: "Full-stack Next.js and React Native platform with member auth and sub-second global latency.",
      image: "/images/projects/fitness-app.jpg",
      alt: "PulseFit Pro responsive fitness application with edge computing architecture",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "apex-dental",
      title: "APEX DENTAL UK",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "LOCAL CITATIONS",
      desc: "Multi-location technical local SEO and editorial PR scaling clinic patient inquiries by 280%.",
      image: "/images/projects/local-growth.jpg",
      alt: "Apex Dental UK local search architecture and clinic search engine scaling",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fintech-app",
      title: "VENTUREPAY GLOBAL",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "FINTECH UI/UX",
      desc: "High-security banking interface engineered with React 19, zero-trust token auth, and 99/100 Core Web Vitals.",
      image: "/images/projects/fintech-app.jpg",
      alt: "VenturePay Global banking dashboard and edge-rendered fintech architecture",
      span: "lg:col-span-2 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
  ];

  const filteredWork =
    workFilter === "ALL"
      ? workItems
      : workItems.filter((item) => item.categoryGroup === workFilter);

  // FAQs (Normal Sentence Case)
  const faqs = [
    {
      q: "How long does it take to see real organic search revenue?",
      a: "Technical audits, indexation repairs, and Core Web Vitals fixes deploy within 14 days. Measurable organic ranking movements generally materialize within 60 to 90 days as Google recrawls structured clusters.",
    },
    {
      q: "Why do you build headless Next.js rather than WordPress?",
      a: "WordPress relies on bloated database queries, unvetted PHP plugins, and slow server response times that degrade Core Web Vitals. Headless Next.js pre-renders static HTML globally on edge networks, delivering sub-second TTFB, zero SQL injection vulnerabilities, and unmatched conversion rates.",
    },
    {
      q: "Are your guest posting and backlink placements permanent?",
      a: "Yes. Every media placement is secured through direct editorial outreach on authentic publications with real organic readership. We enforce contractual minimum 12-month do-follow indexation guarantees with automated weekly monitoring.",
    },
    {
      q: "Do you offer custom service contracts and monthly retainers?",
      a: "Yes. We offer both modular one-off engineering sprints and comprehensive monthly growth retainers combining technical SEO, editorial link building, and Next.js continuous development.",
    },
    {
      q: "How do we monitor live performance and progress?",
      a: "Clients receive 24/7 access to our real-time analytics portal with weekly automated email summaries, direct Slack connectivity with leadership, and bi-weekly executive review calls.",
    },
  ];

  // Schema JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Balaji Prime Media",
    description:
      "SEO agency in Jaipur & global Next.js web development studio specializing in Technical & Semantic SEO, White-Hat Digital PR, Guest Posting DR 50-90+, E-Commerce SEO, Local SEO Jaipur, and Core Web Vitals optimization.",
    keywords:
      "SEO Agency & Web Development Jaipur, Balaji Prime Media, Technical & Semantic SEO, Next.js web architecture, White-Hat Digital PR, Guest Posting DR 50-90+, Editorial Backlinks, Core Web Vitals optimization, Programmatic SEO, E-Commerce SEO, Local SEO Jaipur, SEO Services USA, Web Development UK",
    image: "https://balajiprimemedia.in/images/logo-symbol.png",
    "@id": "https://balajiprimemedia.in/#organization",
    url: "https://balajiprimemedia.in",
    telephone: "+91-7690868932",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302029",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.9124,
      longitude: 75.7873,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Main Container - Real 3D Aesthetic Technical European Sky Blue Theme */}
      <div className="min-h-screen bg-white text-[#0f172a] font-satoshi selection:bg-[#5b9bd5] selection:text-white antialiased overflow-x-clip w-full max-w-full">
        
        {/* =========================================================================
            1. CLEAN EUROPEAN TECHNICAL NAVBAR
           ========================================================================= */}
        <Navbar activePage="home" />

        {/* =========================================================================
            2. REAL THREE.JS 3D TECHNICAL HERO SECTION
           ========================================================================= */}
        <Technical3DHero />

        {/* =========================================================================
            3. GROWTH & AI SEARCH EXECUTION FRAMEWORK (SEO • GEO • AEO • AXO)
           ========================================================================= */}
        <section id="growth-framework" className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white relative">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] tracking-wide uppercase mb-3 font-bold">
                <Cpu className="w-3.5 h-3.5" />
                <span>Full-Funnel Search &amp; AI Visibility</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2.5 leading-snug">
                How We Scale Organic &amp; AI Search Revenue
              </h2>

              <p className="text-[13px] sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl mx-auto font-normal">
                A structured, engineering-first workflow built for Google Search, AI answer platforms, and high-converting web storefronts.
              </p>
            </div>

            {/* 4-Stage Growth Framework Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  step: "01",
                  tag: "Speed & Core Web Vitals",
                  title: "Technical & Speed Foundation",
                  desc: "Clean crawl architecture, indexation fixes, and sub-second Next.js rendering so search bots and visitors load pages instantly.",
                  metric: "<0.8s LCP",
                  icon: <Zap className="w-5 h-5" />,
                },
                {
                  step: "02",
                  tag: "SEO • GEO • AEO • AXO",
                  title: "Multi-Engine Visibility",
                  desc: "Structured JSON-LD schema, topical entity clusters, and AI-ready formatting for Google, ChatGPT, Gemini, and Perplexity.",
                  metric: "4-Layer Search",
                  icon: <Search className="w-5 h-5" />,
                },
                {
                  step: "03",
                  tag: "White-Hat Digital PR",
                  title: "Authority & Media Outreach",
                  desc: "Manual journalist outreach and contextual editorial placements across 850+ vetted high-authority publications.",
                  metric: "DR 50–90+",
                  icon: <Globe className="w-5 h-5" />,
                },
                {
                  step: "04",
                  tag: "Pipeline & Attribution",
                  title: "Conversion & Revenue Scaling",
                  desc: "E-commerce funnel tuning, transparent live dashboards, and weekly reporting tied directly to qualified leads and sales.",
                  metric: "+340% Avg Lift",
                  icon: <BarChart3 className="w-5 h-5" />,
                },
              ].map((pillar) => (
                <div
                  key={pillar.step}
                  className="rounded-2xl p-6 bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#5b9bd5] hover:bg-white shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] flex items-center justify-center text-[#2563eb] group-hover:scale-105 transition-transform">
                        {pillar.icon}
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#1d4ed8] bg-white border border-[#bfdbfe] px-2.5 py-1 rounded-full">
                        Phase {pillar.step}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono font-semibold text-[#2563eb] mb-1">
                      {pillar.tag}
                    </div>
                    <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] tracking-tight leading-snug mb-2 group-hover:text-[#2563eb] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed font-normal mb-5">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-200/80 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#64748b] text-[11px]">Target Benchmark</span>
                    <span className="font-bold text-[#0f172a]">{pillar.metric}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Navigation Links to Dedicated Services & Audit */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs sm:text-sm font-bold tracking-tight transition-all shadow-sm"
              >
                <span>Explore Full Services Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/audit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] text-xs sm:text-sm font-bold tracking-tight transition-all"
              >
                <span>Run Instant SEO Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. BLUEPRINT TECHNICAL SCHEMATIC BANNER ("Webdesign und Entwicklung")
           ========================================================================= */}
        <TechnicalSchematicBanner />

        {/* =========================================================================
            5. WORK SHOWCASE (Clean European Agency Bento Grid)
           ========================================================================= */}
        <section id="work" className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto">
            
            {/* Header + Filter Tabs */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
              <div>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#2563eb] uppercase block mb-1.5">
                  Proven Impact
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
                  Selected Client Systems
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#f0f7ff] border border-blue-200">
                {["ALL", "NEXT.JS WEB", "TECHNICAL SEO"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setWorkFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-normal transition-all cursor-pointer ${
                      workFilter === filter
                        ? "bg-[#0f172a] text-white shadow-sm"
                        : "text-[#475569] hover:text-[#0f172a]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredWork.map((item) => (
                <div
                  key={item.id}
                  className={`group relative rounded-2xl overflow-hidden border border-[#bfdbfe]/80 bg-[#f8fafc] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${item.span}`}
                >
                  {/* Image Background Container - Compact bottom crop without face crop */}
                  <div
                    className={`relative w-full overflow-hidden flex items-center justify-center ${
                      item.id === "fashion-brand"
                        ? "h-48 sm:h-52 lg:h-[220px] shrink-0 bg-gradient-to-b from-[#b4b7da] to-[#9fa4cf]"
                        : "h-64 sm:h-72 shrink-0 bg-slate-100"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className={
                        item.id === "fashion-brand"
                          ? "w-[220px] sm:w-[260px] lg:w-[290px] h-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-500"
                          : "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      }
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0f172a] font-mono text-xs font-bold border border-white/40 shadow-xs">
                        {item.metric}
                      </span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                    <div>
                      <div className="text-[11px] font-mono font-bold text-[#2563eb] uppercase tracking-wide mb-1">
                        {item.category}
                      </div>
                      <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] mb-1.5 group-hover:text-[#2563eb] transition-colors tracking-tight leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-3 font-normal">
                        {item.desc}
                      </p>
                      {"extraDesc" in item && item.extraDesc && (
                        <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-5 font-normal">
                          {item.extraDesc}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="text-xs font-mono text-[#64748b]">
                        ARCHITECTURE CASE STUDY
                      </span>
                      <Link
                        href={`/projects/${item.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] group-hover:underline cursor-pointer"
                      >
                        <span>VIEW DEBRIEF</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. EXECUTIVE LEADERS TEAM SHOWCASE
           ========================================================================= */}
        <section id="leadership" className="py-12 sm:py-14 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] border-y border-blue-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#2563eb] uppercase block mb-1.5">
                Our Specialists
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2 leading-snug">
                Executive Leaders Team
              </h2>
              <p className="text-[13px] sm:text-[15px] text-[#475569] max-w-xl mx-auto leading-relaxed font-normal">
                Dedicated development, design, SEO, social media, and e-commerce specialists driving client growth at Balaji Prime Media.
              </p>
            </div>

            <Leadership3DCards />
          </div>
        </section>

        {/* =========================================================================
            7. INTERACTIVE 20-POINT SEO & GROWTH AUDIT TERMINAL
           ========================================================================= */}
        <section id="audit-tool" className="py-12 sm:py-14 px-4 sm:px-8 lg:px-12 bg-white relative">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#f8fafc] to-[#edf5fd] rounded-3xl p-6 sm:p-9 border border-[#bfdbfe] shadow-xl">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-[#1d4ed8] font-mono text-[11px] tracking-wide uppercase mb-3 font-bold">
                <Terminal className="w-3.5 h-3.5" />
                <span>Instant 20-Point Technical Audit</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2 leading-snug">
                Diagnose Your Website&apos;s Bottlenecks
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed font-normal">
                Enter your production URL below. Our automated diagnostic crawler evaluates Core Web Vitals, indexation health, schema markup, and backlink topology.
              </p>
            </div>

            {auditReport ? (
              <div className="space-y-6 text-left">
                {/* Report Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#bfdbfe]">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        HTTP {auditReport.httpStatus} LIVE SCAN
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-white text-[#1d4ed8] border border-[#bfdbfe]">
                        {auditReport.metrics?.responseTimeMs}ms TTFB • {auditReport.metrics?.htmlSizeKb} KB HTML
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a] truncate">
                      {auditReport.domain}
                    </h3>
                    <p className="text-xs font-mono text-[#64748b] truncate">
                      {auditReport.url}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setAuditReport(null);
                        setAuditError(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-[#bfdbfe] text-xs font-bold text-[#0f172a] cursor-pointer"
                    >
                      Scan Another URL
                    </button>
                    <Link
                      href="/audit"
                      className="px-4 py-2 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold"
                    >
                      Full 5-Tab Audit →
                    </Link>
                  </div>
                </div>

                {/* 4 Live Score Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {[
                    { label: "On-Page SEO", val: `${auditReport.scores?.seo ?? 0}/100`, sub: "Meta, Headings, Links" },
                    { label: "Speed & TTFB", val: `${auditReport.scores?.speed ?? 0}/100`, sub: `LCP ${auditReport.coreWebVitals?.lcp || "—"}` },
                    { label: "Security & SSL", val: `${auditReport.scores?.security ?? 0}/100`, sub: auditReport.metrics?.isHttps ? "HTTPS Active" : "No HTTPS" },
                    { label: "Google Rank Tier", val: auditReport.scores?.rankingPosition || "—", sub: auditReport.scores?.rankingTier || "Analyzed" },
                  ].map((s, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white border border-[#bfdbfe] shadow-xs"
                    >
                      <span className="text-[11px] font-mono uppercase text-[#64748b] font-bold block">
                        {s.label}
                      </span>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#1d4ed8] mt-1">
                        {s.val}
                      </div>
                      <span className="text-[11px] text-[#475569] block mt-0.5 truncate">
                        {s.sub}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Live Crawled Page Snapshot */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#bfdbfe] space-y-2.5">
                    <div className="text-xs font-mono font-bold uppercase text-[#1d4ed8]">
                      Real HTML &amp; Metadata Extracted
                    </div>
                    <div className="text-xs text-[#475569]">
                      <strong className="text-[#0f172a]">Title ({auditReport.metrics?.titleLength} chars):</strong>{" "}
                      <span>{auditReport.metrics?.title}</span>
                    </div>
                    <div className="text-xs text-[#475569]">
                      <strong className="text-[#0f172a]">Meta Desc ({auditReport.metrics?.metaDescLength} chars):</strong>{" "}
                      <span>{auditReport.metrics?.metaDescription}</span>
                    </div>
                    <div className="text-xs text-[#475569]">
                      <strong className="text-[#0f172a]">H1 ({auditReport.metrics?.h1Count}):</strong>{" "}
                      <span>{auditReport.metrics?.h1}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-[#f8fafc] border border-slate-200">
                        Words: {auditReport.metrics?.wordCount}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#f8fafc] border border-slate-200">
                        H2: {auditReport.metrics?.h2Count} • H3: {auditReport.metrics?.h3Count}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#f8fafc] border border-slate-200">
                        Images w/o alt: {auditReport.metrics?.imagesWithoutAlt}/{auditReport.metrics?.imagesTotal}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#bfdbfe] space-y-2.5">
                    <div className="text-xs font-mono font-bold uppercase text-[#1d4ed8]">
                      Technical &amp; Indexing Signals
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-lg bg-[#f8fafc] border border-slate-200">
                        robots.txt: <strong>{auditReport.metrics?.hasRobotsTxt ? "✓ Found" : "✕ Missing"}</strong>
                      </div>
                      <div className="p-2 rounded-lg bg-[#f8fafc] border border-slate-200">
                        sitemap.xml: <strong>{auditReport.metrics?.hasSitemap ? "✓ Found" : "✕ Missing"}</strong>
                      </div>
                      <div className="p-2 rounded-lg bg-[#f8fafc] border border-slate-200">
                        Canonical: <strong>{auditReport.metrics?.hasCanonical ? "✓ Set" : "✕ Missing"}</strong>
                      </div>
                      <div className="p-2 rounded-lg bg-[#f8fafc] border border-slate-200">
                        Schema JSON-LD:{" "}
                        <strong>
                          {auditReport.metrics?.schemaFound
                            ? `✓ ${auditReport.metrics?.schemaTypes?.slice(0, 2).join(", ")}`
                            : "✕ None"}
                        </strong>
                      </div>
                    </div>
                    <div className="text-[11px] font-mono text-[#64748b] pt-1">
                      Server: {auditReport.metrics?.serverHeader} • Links: {auditReport.metrics?.internalLinksCount} int / {auditReport.metrics?.externalLinksCount} ext
                    </div>
                  </div>
                </div>

                {/* Issues & Passed Checks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#bfdbfe]">
                    <h4 className="text-xs font-mono font-bold uppercase text-rose-600 mb-3">
                      Detected Bottlenecks ({auditReport.issues?.length || 0})
                    </h4>
                    <ul className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {(auditReport.issues || []).length === 0 ? (
                        <li className="text-xs text-emerald-700 font-semibold">
                          No critical issues detected on this URL.
                        </li>
                      ) : (
                        auditReport.issues.map((iss: any, i: number) => (
                          <li key={i} className="text-xs text-[#475569] flex items-start gap-2">
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                                iss.impact === "High"
                                  ? "bg-rose-100 text-rose-700"
                                  : iss.impact === "Medium"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {iss.impact}
                            </span>
                            <span>{iss.text}</span>
                          </li>
                        ))
                      )}
                    </ul>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#bfdbfe]">
                    <h4 className="text-xs font-mono font-bold uppercase text-emerald-700 mb-3">
                      Verified Passed Checks ({auditReport.passes?.length || 0})
                    </h4>
                    <ul className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {(auditReport.passes || []).map((pass: any, i: number) => (
                        <li key={i} className="text-xs text-[#475569] flex items-start gap-2">
                          <span className="text-emerald-600 font-bold shrink-0">✓</span>
                          <span>{pass.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {auditEmail && (
                  <p className="text-xs text-emerald-700 font-medium text-center">
                    ✓ Live audit telemetry for <strong>{auditReport.domain}</strong> also saved for <strong>{auditEmail}</strong>.
                  </p>
                )}
              </div>
            ) : (
              <form
                onSubmit={handleRunLiveAudit}
                className="space-y-4 max-w-xl mx-auto"
              >
                {auditError && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
                    {auditError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-normal mb-1.5">
                    Target Domain or URL
                  </label>
                  <input
                    type="text"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    placeholder="https://yourcompany.com or example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-normal mb-1.5">
                    Report Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={auditEmail}
                    onChange={(e) => setAuditEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={auditLoading}
                  className="w-full py-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] disabled:opacity-60 text-white font-bold text-sm tracking-wide uppercase transition-all shadow-md hover:shadow-xl cursor-pointer"
                >
                  {auditLoading ? "Crawling Live Website Telemetry..." : "Run Live 20-Point SEO Audit →"}
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-6 mt-7 text-xs font-mono text-[#64748b]">
              <span>✓ 100% Free Automated Scan</span>
              <span>✓ Zero Sales Harassment</span>
              <span>✓ NDA Secured Data</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. FREQUENTLY ASKED QUESTIONS
           ========================================================================= */}
        <section className="py-12 sm:py-14 px-4 sm:px-8 lg:px-12 bg-white overflow-x-clip border-t border-slate-100">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#2563eb] uppercase block mb-1.5">
                Clear Answers
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#bfdbfe]/80 rounded-2xl bg-[#f8fafc] overflow-hidden transition-all hover:border-[#3b82f6]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 text-sm sm:text-[15px] font-bold text-[#0f172a] flex items-center justify-between gap-4 cursor-pointer hover:text-[#2563eb] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <span className="text-lg text-[#3b82f6] shrink-0 font-mono font-bold">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-[13.5px] text-[#475569] leading-relaxed border-t border-blue-100 pt-3.5 font-normal">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. ARCHITECTURAL DEEP NAVY FOOTER
           ========================================================================= */}
        <Footer />

      </div>
    </>
  );
}
