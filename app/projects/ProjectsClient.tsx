"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { caseStudiesData } from "./projectsData";

export default function ProjectsClient() {
  const [filter, setFilter] = useState<string>("all");
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const filteredStudies =
    filter === "all"
      ? caseStudiesData
      : caseStudiesData.filter((s) => s.categoryGroup === filter);

  const activeProject = caseStudiesData[activeProjectIndex] || caseStudiesData[0];

  // The 6 clean showcase preview cards mapped 1:1 to architecture blueprints
  const showcaseCards = [
    {
      id: "card-fashion",
      projectId: "fashion-brand",
      title: "HEADLESS STOREFRONT",
      subtitle: "Next.js Storefront & Schema",
      tag: "E-COMMERCE & SEO",
      stat: "CWV FOCUS",
      statLabel: "Representative Blueprint",
      country: "ARCHITECTURE MODEL",
      img: "/images/projects/fashion-brand.jpg",
    },
    {
      id: "card-fitness",
      projectId: "fitness-app",
      title: "MOBILE APP FUNNEL",
      subtitle: "Cross-Platform Onboarding",
      tag: "MOBILE APP & CRO",
      stat: "MOBILE CRO",
      statLabel: "Representative Blueprint",
      country: "ARCHITECTURE MODEL",
      img: "/images/projects/fitness-app.jpg",
    },
    {
      id: "card-local",
      projectId: "local-growth",
      title: "LOCAL CLINIC SEO",
      subtitle: "Geo-Routing & Google Maps",
      tag: "LOCAL SEO & GBP",
      stat: "MAP PACK",
      statLabel: "Representative Blueprint",
      country: "LOCAL MODEL",
      img: "/images/projects/local-growth.jpg",
    },
    {
      id: "card-saas",
      projectId: "saas-pipeline",
      title: "B2B SAAS PIPELINE",
      subtitle: "Programmatic SSR Directory",
      tag: "TECHNICAL SEO & CRO",
      stat: "SSR + SEO",
      statLabel: "Representative Blueprint",
      country: "ARCHITECTURE MODEL",
      img: "/images/projects/saas-analytics.jpg",
    },
    {
      id: "card-realestate",
      projectId: "dubai-real-estate",
      title: "PROPERTY PORTAL",
      subtitle: "Listing Schema & Fast Search",
      tag: "REAL ESTATE UX",
      stat: "SCHEMA + UX",
      statLabel: "Representative Blueprint",
      country: "ARCHITECTURE MODEL",
      img: "/images/projects/real-estate.jpg",
    },
    {
      id: "card-fintech",
      projectId: "fintech-app",
      title: "FINTECH PLATFORM",
      subtitle: "Clean UX & Trust Signals",
      tag: "FINTECH ARCHITECTURE",
      stat: "ACCESSIBLE",
      statLabel: "Representative Blueprint",
      country: "ARCHITECTURE MODEL",
      img: "/images/projects/fintech-app.jpg",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#EAF3FA] text-[#020C21] selection:bg-[#4A78B0] selection:text-white font-satoshi antialiased overflow-x-hidden">
      
      {/* 240px x 240px White Gridlines at 4.5% Opacity */}
      <div className="absolute inset-0 bg-grid-white-240 pointer-events-none" />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-6 z-50 bg-[#0F1B31] text-white border border-[#4A78B0] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeIn text-xs font-mono backdrop-blur-xl"
        >
          <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-ping" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 text-[#59627E] hover:text-white text-xs cursor-pointer p-0.5"
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* Modern Industrial Header */}
      <Navbar activePage="projects" />

      {/* =========================================================================
          HERO SECTION (Modern Industrial Elegance)
         ========================================================================= */}
      <section
        id="projects-hero"
        className="relative w-full pt-16 sm:pt-24 pb-20 px-6 sm:px-12 text-center z-10 overflow-hidden border-b border-[#DDE4EE]"
      >
        {/* Radial Purple Glow in Top Center */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full pointer-events-none blur-[140px] opacity-25"
          style={{ background: "radial-gradient(circle, #4A78B0 0%, #172554 50%, transparent 75%)" }}
          aria-hidden="true"
        />

        {/* Master Heading Block */}
        <div className="max-w-5xl mx-auto relative z-20 mb-16 text-left sm:text-center">
          
          {/* Micro-badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-2xl bg-[#E6EDF6] border border-[#DDE4EE] text-[#4A78B0] text-xs font-bebas tracking-[0.24em] mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
            <span>Representative SEO &amp; Web Architecture Blueprints</span>
          </div>

          {/* Bebas Neue All-Caps Display H1 Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bebas tracking-[0.05em] text-[#020C21] leading-[0.92] uppercase mb-6 drop-shadow-md">
            WEBSITE ARCHITECTURE &amp; <br />
            <span className="text-[#4A78B0]">SEO SOLUTION BLUEPRINTS.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-[#4D5B77] max-w-2xl mx-auto font-normal leading-[2rem] mb-10">
            Explore 6 representative project blueprints showing how we structure Jaipur local SEO, fast Next.js storefronts, and conversion-ready web portals. Ask us on a call for live anonymized Search Console walkthroughs.
          </p>

          {/* Sharp 4px Action Buttons */}
          <div className="flex flex-wrap items-center justify-start sm:justify-center gap-4">
            <a
              href="#case-studies-archive"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#4A78B0] hover:bg-[#3B659A] text-white font-bebas text-base sm:text-lg tracking-[0.18em] shadow-[0_10px_25px_rgba(74, 120, 176,0.35)] transition-all cursor-pointer"
            >
              <span>EXPLORE ALL 6 BLUEPRINTS</span>
              <span>↓</span>
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-[#E6EDF6] hover:bg-[#DDE4EE] border border-[#DDE4EE] text-[#4A78B0] font-bold font-bebas text-base sm:text-lg tracking-[0.18em] transition-all cursor-pointer"
            >
              <span>REQUEST FREE AUDIT →</span>
            </Link>
          </div>
        </div>

        {/* Quick Client Switcher Cards */}
        <div className="max-w-[1320px] mx-auto mb-14 text-left">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-bebas text-xs sm:text-sm tracking-[0.24em] text-[#59627E] uppercase">
              Quick Blueprint Switcher (Click Any Card To Preview)
            </span>
            <span className="font-mono text-xs text-[#59627E] hidden sm:inline">
              6 SOLUTION MODELS
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {showcaseCards.map((card) => {
              const isSelected = activeProject.id === card.projectId;
              return (
                <div
                  key={card.id}
                  onClick={() => {
                    const foundIdx = caseStudiesData.findIndex((s) => s.id === card.projectId);
                    if (foundIdx !== -1) {
                      setActiveProjectIndex(foundIdx);
                      showToast(`Previewing: ${card.title}`);
                    }
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#4A78B0]/15 border-[#4A78B0] shadow-lg shadow-[#4A78B0]/20"
                      : "bg-white hover:bg-[#E6EDF6] border-[#DDE4EE] hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="font-bebas text-[11px] tracking-[0.18em] text-[#4A78B0] truncate">
                        {card.tag}
                      </span>
                      <span className="font-bebas text-xs tracking-[0.12em] text-[#4A78B0] font-bold bg-[#E6EDF6] px-1.5 py-0.5 rounded-full shrink-0">
                        {card.stat}
                      </span>
                    </div>
                    <h3 className="font-bebas text-base tracking-[0.12em] text-[#020C21] leading-tight truncate">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#59627E] leading-tight mt-1 line-clamp-1">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#DDE4EE] flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#59627E] truncate">
                      {card.country}
                    </span>
                    <span
                      className={`font-bold text-xs transition-transform ${
                        isSelected ? "text-[#4A78B0] translate-x-1" : "text-[#59627E]"
                      }`}
                    >
                      →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            FEATURED BROWSER WINDOW SHOWCASE
           ===================================================================== */}
        <div className="relative max-w-5xl mx-auto text-left">
          <div className="w-full rounded-2xl border border-[#DDE4EE] bg-white shadow-2xl overflow-hidden">
            
            {/* macOS Browser Chrome Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#DDE4EE] bg-[#F3F8FC]">
              {/* Window Controls */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>

              {/* URL Address Bar */}
              <div className="flex-1 max-w-md mx-3">
                <div className="flex items-center justify-center gap-2 bg-[#E6EDF6] border border-[#DDE4EE] rounded-full px-3 py-1 text-xs text-[#4D5B77] font-mono">
                  <span className="text-[#4A78B0]">🔒</span>
                  <span className="truncate">balajiprimemedia.in/projects/{activeProject.id}</span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#59627E]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="hidden sm:inline">SOLUTION BLUEPRINT</span>
              </div>
            </div>

            {/* Inner Browser Viewport Content */}
            <div className="p-6 sm:p-10 bg-[#F3F8FC]">
              
              {/* Inner Website Nav */}
              <div className="flex items-center justify-between pb-4 border-b border-[#DDE4EE] mb-6">
                <div className="text-center w-full">
                  <span className="font-bebas text-sm sm:text-base tracking-[0.24em] text-[#334155] uppercase">
                    {activeProject.shortTitle.toUpperCase()} // {activeProject.country}
                  </span>
                </div>
              </div>

              {/* Inner Website Hero Banner with 100% Grayscale Image */}
              <div className="relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[340px] flex items-center p-6 sm:p-10 border border-[#DDE4EE]">
                <img
                  src={
                    activeProject.id === "fashion-brand"
                      ? "/images/projects/fashion-brand.jpg"
                      : activeProject.id === "fitness-app"
                      ? "/images/projects/fitness-app.jpg"
                      : activeProject.id === "local-growth"
                      ? "/images/projects/local-growth.jpg"
                      : activeProject.id === "saas-pipeline"
                      ? "/images/projects/saas-analytics.jpg"
                      : activeProject.id === "dubai-real-estate"
                      ? "/images/projects/real-estate.jpg"
                      : "/images/projects/fintech-app.jpg"
                  }
                  alt={activeProject.title}
                  className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#F3F8FC] via-[#F3F8FC]/70 to-transparent" />

                {/* Content Overlay */}
                <div className="relative z-10 max-w-md text-white">
                  <span className="font-bebas text-xs tracking-[0.24em] text-[#4A78B0] uppercase block mb-2">
                    Architecture Blueprint • {activeProject.category}
                  </span>
                  
                  <h2 className="font-bebas text-3xl sm:text-4xl md:text-5xl tracking-[0.06em] leading-tight mb-4 text-[#020C21] uppercase">
                    {activeProject.heroMetric}
                  </h2>
                  
                  {/* Primary CTA button linking to deep dive */}
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="inline-flex items-center gap-2 bg-[#4A78B0] hover:bg-[#3B659A] text-white font-bebas text-sm tracking-[0.18em] uppercase px-6 py-3 rounded-2xl shadow-lg transition-all cursor-pointer"
                  >
                    <span>VIEW FULL BLUEPRINT</span>
                    <span>→</span>
                  </Link>
                </div>

                {/* Floating Metric Callout on right side */}
                <div className="absolute right-4 bottom-4 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-[#DDE4EE] shadow-2xl text-[#020C21] text-right hidden sm:block">
                  <span className="font-bebas text-3xl sm:text-4xl tracking-[0.06em] text-[#4A78B0] block leading-none">
                    {activeProject.stat}
                  </span>
                  <span className="font-bebas text-xs tracking-[0.18em] text-[#4D5B77] block mt-1 uppercase">
                    {activeProject.statLabel}
                  </span>
                </div>
              </div>

              {/* Core Metrics & Proven Outcomes */}
              <div className="pt-8 sm:pt-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className="font-bebas text-sm sm:text-base tracking-[0.24em] text-[#020C21] uppercase">
                    Architecture Focus &amp; Key Pillars
                  </h3>
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="font-bebas text-xs sm:text-sm tracking-[0.18em] text-[#4A78B0] hover:text-[#4A78B0] transition-colors inline-flex items-center gap-1"
                  >
                    <span>READ COMPLETE TECHNICAL BREAKDOWN</span>
                    <span>→</span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {activeProject.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-white p-5 rounded-2xl border border-[#DDE4EE] text-left hover:border-[#4A78B0]/60 transition-all"
                    >
                      <span className="font-bebas text-2xl sm:text-3xl tracking-[0.06em] text-[#4A78B0] block leading-tight">
                        {m.value}
                      </span>
                      <span className="text-xs text-[#4D5B77] block leading-snug mt-1 font-medium">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick Interactive Project Selector Strip below the browser */}
            <div className="px-4 sm:px-6 py-4 bg-[#F3F8FC] border-t border-[#DDE4EE] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <span className="text-[#59627E]">
                ACTIVE PREVIEW: <strong className="text-[#020C21] font-bold">{activeProject.title}</strong>
              </span>

              <div className="flex items-center gap-1.5 flex-wrap">
                {caseStudiesData.map((study, idx) => (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => {
                      setActiveProjectIndex(idx);
                      showToast(`Switched to: ${study.shortTitle}`);
                    }}
                    className={`px-3 py-1 rounded-full font-bebas text-xs tracking-[0.14em] transition-all cursor-pointer ${
                      activeProjectIndex === idx
                        ? "bg-[#4A78B0] text-white shadow-xs"
                        : "bg-[#E6EDF6] text-[#4D5B77] border border-[#DDE4EE] hover:bg-[#DDE4EE] hover:text-[#020C21]"
                    }`}
                  >
                    {study.shortTitle.toUpperCase()}
                  </button>
                ))}
              </div>

              <Link
                href={`/projects/${activeProject.id}`}
                className="inline-flex items-center gap-1 text-[#4A78B0] hover:text-[#020C21] hover:underline font-bebas font-bold tracking-[0.14em] text-xs"
              >
                <span>READ FULL BLUEPRINT →</span>
              </Link>
            </div>

          </div>
        </div>

      </section>

      {/* =========================================================================
          FULL ARCHIVE DIRECTORY (All 6 Case Studies)
         ========================================================================= */}
      <section
        id="case-studies-archive"
        className="relative py-20 sm:py-28 px-6 sm:px-12 z-10 max-w-[1320px] mx-auto text-left"
      >
        <div className="mb-12">
          <span className="font-bebas text-xs sm:text-sm tracking-[0.24em] text-[#4A78B0] uppercase block mb-2">
            Architecture Archive
          </span>
          <h2 className="text-3xl sm:text-5xl font-bebas tracking-[0.06em] text-[#020C21] uppercase leading-none mb-3">
            ALL 6 SOLUTION BLUEPRINTS &amp; DELIVERABLES
          </h2>
          <p className="text-xs sm:text-sm text-[#59627E] max-w-xl leading-relaxed">
            Inspect the technical architecture, on-page SEO checklist, and deliverables behind each project model.
          </p>

          {/* Category Filter Buttons in Underlined Bebas Neue Style */}
          <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8 pb-3 border-b border-[#DDE4EE]">
            {[
              { id: "all", label: "ALL PROJECTS (6)" },
              { id: "ecommerce", label: "E-COMMERCE (2)" },
              { id: "saas", label: "B2B SAAS (2)" },
              { id: "seo", label: "LOCAL SEO (1)" },
              { id: "mobile", label: "MOBILE APPS (1)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  showToast(`Filter: ${tab.label}`);
                }}
                className={`font-bebas text-base sm:text-lg tracking-[0.18em] transition-all cursor-pointer pb-1 ${
                  filter === tab.id
                    ? "text-[#4A78B0] border-b-2 border-[#4A78B0]"
                    : "text-[#59627E] hover:text-[#4A78B0] border-b-2 border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Luxury Editorial Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="bg-white hover:bg-white/[0.03] rounded-2xl border border-[#DDE4EE] hover:border-[#4A78B0]/60 shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* 1. Cover Image with hover zoom (16:10 aspect ratio, grayscale) */}
                <Link
                  href={`/projects/${study.id}`}
                  prefetch={false}
                  className="block relative aspect-[16/10] overflow-hidden bg-black"
                >
                  <img
                    src={study.coverImage || "/images/projects/fashion-brand.jpg"}
                    alt={study.title}
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#ffffff] via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Category Badge */}
                  <span className="absolute top-3.5 left-3.5 font-bebas text-xs tracking-[0.18em] bg-[#F3F8FC]/90 text-[#4A78B0] border border-[#DDE4EE] px-3 py-1 rounded-full shadow-xs">
                    {study.category.toUpperCase()}
                  </span>

                  {/* Floating Country Flag Badge */}
                  <span className="absolute top-3.5 right-3.5 font-mono text-xs bg-black/80 text-white px-2.5 py-1 rounded-full border border-[#DDE4EE] shadow-xs font-medium">
                    {study.country}
                  </span>

                  {/* Floating Bottom Metric Pill */}
                  <div className="absolute bottom-3 left-3 bg-[#F3F8FC]/95 px-3.5 py-1.5 rounded-full border border-[#DDE4EE] flex items-center gap-2 shadow-md">
                    <span className="font-bebas text-base tracking-[0.08em] text-[#4A78B0] leading-none">
                      {study.stat}
                    </span>
                    <span className="text-[11px] font-mono text-[#4D5B77] leading-tight">
                      {study.statLabel}
                    </span>
                  </div>
                </Link>

                {/* 2. Content Details */}
                <div className="p-6 sm:p-7">
                  {/* Badge & Timeline Meta */}
                  <div className="flex items-center gap-2 text-xs font-mono text-[#59627E] mb-2.5">
                    <span className="text-[#4A78B0] font-semibold">{study.badge}</span>
                    <span>•</span>
                    <span>{study.timeline}</span>
                  </div>

                  {/* Semantic H3 Heading */}
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-[0.1em] text-[#020C21] group-hover:text-[#4A78B0] transition-colors leading-tight line-clamp-2 mb-2 uppercase">
                    <Link href={`/projects/${study.id}`} prefetch={false} className="hover:underline">
                      {study.title}
                    </Link>
                  </h3>

                  {/* Client Info */}
                  <p className="text-xs font-mono text-[#59627E] mb-3">
                    {study.client}
                  </p>

                  {/* Overview Excerpt */}
                  <p className="text-xs sm:text-sm text-[#4D5B77] leading-relaxed mb-5 line-clamp-3 font-normal">
                    {study.overview}
                  </p>

                  {/* Key Metrics Grid (3 cols) */}
                  <div className="grid grid-cols-3 gap-2 bg-white/[0.03] p-3 rounded-full border border-slate-100 mb-5 text-center">
                    {study.metrics.slice(0, 3).map((m, mIdx) => (
                      <div key={mIdx}>
                        <span className="font-bebas text-lg tracking-[0.06em] text-[#4A78B0] block leading-tight">
                          {m.value}
                        </span>
                        <span className="text-[10px] font-mono text-[#59627E] leading-tight block mt-0.5">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {study.tech.slice(0, 4).map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono bg-[#E6EDF6] text-[#4D5B77] px-2.5 py-1 rounded-full border border-[#DDE4EE]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Card Footer Action */}
              <div className="px-6 sm:px-7 pb-6 pt-0 mt-auto">
                <Link
                  href={`/projects/${study.id}`}
                  prefetch={false}
                  className="w-full inline-flex items-center justify-between px-5 py-3 rounded-2xl font-bebas text-sm tracking-[0.18em] text-white bg-[#4A78B0] hover:bg-[#3B659A] shadow-xs transition-all cursor-pointer"
                >
                  <span>VIEW FULL BLUEPRINT</span>
                  <span className="group-hover:translate-x-1.5 transition-transform">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================================
          BOTTOM CTA BANNER (Diagonal Split Aesthetic)
         ========================================================================= */}
      <section className="relative py-20 px-6 sm:px-12 z-10 text-center">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-14 rounded-2xl border border-[#DDE4EE] shadow-2xl relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[40%] h-full bg-[#172554] clip-diagonal-split pointer-events-none opacity-60"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="font-bebas text-xs sm:text-sm tracking-[0.24em] text-[#4A78B0] uppercase block mb-2">
              Compounding Growth Blueprint
            </span>
            <h2 className="text-3xl sm:text-5xl font-bebas tracking-[0.06em] text-[#020C21] uppercase leading-none mb-4">
              WANT TO SEE SIMILAR REVENUE EXPANSION FOR YOUR BRAND?
            </h2>
            <p className="text-xs sm:text-sm text-[#4D5B77] max-w-xl mx-auto mb-8 leading-relaxed font-normal">
              Let our senior technical architects conduct an in-depth audit of your digital presence and provide an actionable growth blueprint.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-[#4A78B0] hover:bg-[#3B659A] text-white font-bebas text-base tracking-[0.18em] px-8 py-4 rounded-2xl shadow-lg shadow-[#4A78B0]/30 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>BOOK YOUR FREE GROWTH AUDIT →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Global Two-Tier Modern Industrial Footer */}
      <Footer />
    </div>
  );
}
