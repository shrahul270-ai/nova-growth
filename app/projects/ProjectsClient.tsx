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

  // The 6 clean showcase preview cards mapped 1:1 to case studies in Modern Industrial Elegance
  const showcaseCards = [
    {
      id: "card-fashion",
      projectId: "fashion-brand",
      title: "LUXE FASHION US",
      subtitle: "Headless Next.js Storefront",
      tag: "E-COMMERCE & SEO",
      stat: "+340%",
      statLabel: "Organic Revenue",
      country: "LOS ANGELES, USA",
      img: "/images/projects/fashion-brand.jpg",
    },
    {
      id: "card-fitness",
      projectId: "fitness-app",
      title: "PULSEFIT PRO",
      subtitle: "60fps App Funnel & CRO",
      tag: "MOBILE APP & SAAS",
      stat: "50,000+",
      statLabel: "Active Downloads",
      country: "AUSTIN, TX, USA",
      img: "/images/projects/fitness-app.jpg",
    },
    {
      id: "card-local",
      projectId: "local-growth",
      title: "APEX DENTAL UK",
      subtitle: "London Geo-Routing & Maps",
      tag: "LOCAL SEO 3-PACK",
      stat: "#1 RANK",
      statLabel: "Across 18 Boroughs",
      country: "LONDON, UK",
      img: "/images/projects/local-growth.jpg",
    },
    {
      id: "card-saas",
      projectId: "saas-pipeline",
      title: "CLOUDSYNC TECH",
      subtitle: "Programmatic Pipeline Engine",
      tag: "TECHNICAL SEO & CRO",
      stat: "+420%",
      statLabel: "Demo Bookings Lift",
      country: "SAN FRANCISCO, USA",
      img: "/images/projects/saas-analytics.jpg",
    },
    {
      id: "card-realestate",
      projectId: "dubai-real-estate",
      title: "HORIZON LUXURY",
      subtitle: "Dubai Multilingual Portal",
      tag: "LUXURY REAL ESTATE",
      stat: "$18.5M",
      statLabel: "Verified Inquiries",
      country: "DUBAI, UAE",
      img: "/images/projects/real-estate.jpg",
    },
    {
      id: "card-fintech",
      projectId: "fintech-app",
      title: "VENTUREPAY GLOBAL",
      subtitle: "Bank-Grade Remittance Platform",
      tag: "FINTECH PLATFORM",
      stat: "100K+",
      statLabel: "Monthly Active Users",
      country: "TORONTO, CANADA",
      img: "/images/projects/fintech-app.jpg",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#f0f7ff] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased overflow-x-hidden">
      
      {/* Blueprint Gridlines */}
      <div className="absolute inset-0 bg-grid-white-240 opacity-30 pointer-events-none" />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-6 z-50 bg-white text-[#0f172a] border border-[#bfdbfe] px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-fadeIn text-xs font-mono backdrop-blur-xl"
        >
          <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-ping" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 text-[#64748b] hover:text-[#0f172a] text-xs cursor-pointer p-0.5"
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* Modern Header */}
      <div className="relative z-50 bg-white/95 backdrop-blur-md border-b border-blue-100">
        <Navbar activePage="projects" />
      </div>

      {/* =========================================================================
          HERO SECTION (Sky Blue & Deep Navy Blueprint Theme)
         ========================================================================= */}
      <section
        id="projects-hero"
        className="relative w-full pt-20 sm:pt-28 pb-20 px-6 sm:px-12 text-center z-10 overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] text-white border-b border-blue-200/60"
      >
        {/* Master Heading Block */}
        <div className="max-w-5xl mx-auto relative z-20 mb-16 text-left sm:text-center">
          
          {/* Micro-badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold tracking-widest mb-6 shadow-xs backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Verified Commercial Case Studies &amp; Outcomes</span>
          </div>

          {/* Display H1 Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bebas tracking-[0.06em] text-white leading-[0.92] uppercase mb-6 drop-shadow-sm">
            PROVEN DIGITAL GROWTH &amp; <br />
            <span className="text-[#172554]">VERIFIED CLIENT RESULTS.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-blue-50/95 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
            Explore 6 comprehensive case studies showcasing compounding organic search traffic, international search dominance, and high-converting headless Next.js web applications across US, UK &amp; GCC brands.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-start sm:justify-center gap-4">
            <a
              href="#case-studies-archive"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bold text-xs tracking-wider uppercase shadow-md transition-all cursor-pointer"
            >
              <span>EXPLORE ALL 6 CASE STUDIES</span>
              <span>↓</span>
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/40 text-white font-bold text-xs tracking-wider uppercase transition-all cursor-pointer backdrop-blur-xs"
            >
              <span>REQUEST GROWTH AUDIT →</span>
            </Link>
          </div>
        </div>

        {/* Quick Client Switcher Cards */}
        <div className="max-w-[1320px] mx-auto mb-14 text-left">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-bold text-xs sm:text-sm tracking-widest text-white/90 uppercase">
              Quick Client Switcher (Click Any Card To Preview)
            </span>
            <span className="font-mono text-xs text-blue-100 hidden sm:inline">
              6 VERIFIED DEPLOYMENTS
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
                  className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-white text-[#172554] border-white shadow-xl scale-[1.02]"
                      : "bg-white/15 hover:bg-white/25 border-white/30 text-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className={`text-[11px] font-bold tracking-wider truncate ${isSelected ? "text-[#3b82f6]" : "text-blue-100"}`}>
                        {card.tag}
                      </span>
                      <span className={`font-bebas text-xs tracking-wider px-1.5 py-0.5 rounded-sm shrink-0 ${isSelected ? "bg-[#f0f7ff] text-[#172554]" : "bg-white/20 text-white"}`}>
                        {card.stat}
                      </span>
                    </div>
                    <h3 className={`font-bebas text-base tracking-wider leading-tight truncate ${isSelected ? "text-[#172554]" : "text-white"}`}>
                      {card.title}
                    </h3>
                    <p className={`text-xs leading-tight mt-1 line-clamp-1 ${isSelected ? "text-[#475569]" : "text-blue-50/80"}`}>
                      {card.subtitle}
                    </p>
                  </div>

                  <div className={`mt-4 pt-2.5 border-t flex items-center justify-between ${isSelected ? "border-[#e2e8f0]" : "border-white/20"}`}>
                    <span className={`text-[11px] font-mono truncate ${isSelected ? "text-[#64748b]" : "text-blue-100"}`}>
                      {card.country}
                    </span>
                    <span
                      className={`font-bold text-xs transition-transform ${
                        isSelected ? "text-[#3b82f6] translate-x-1" : "text-white/60"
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
          <div className="w-full rounded-2xl border border-[#bfdbfe] bg-white shadow-2xl overflow-hidden text-[#0f172a]">
            
            {/* macOS Browser Chrome Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#e2e8f0] bg-[#f0f7ff]">
              {/* Window Controls */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>

              {/* URL Address Bar */}
              <div className="flex-1 max-w-md mx-3">
                <div className="flex items-center justify-center gap-2 bg-white border border-[#bfdbfe] rounded-full px-3 py-1 text-xs text-[#475569] font-mono">
                  <span className="text-[#3b82f6]">🔒</span>
                  <span className="truncate">balajiprimemedia.in/projects/{activeProject.id}</span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#64748b]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="hidden sm:inline">LIVE CLIENT SYSTEM</span>
              </div>
            </div>

            {/* Inner Browser Viewport Content */}
            <div className="p-6 sm:p-10 bg-white">
              
              {/* Inner Website Nav */}
              <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-6">
                <div className="text-center w-full">
                  <span className="font-bold text-xs sm:text-sm tracking-widest text-[#172554] uppercase">
                    {activeProject.shortTitle.toUpperCase()} // {activeProject.country}
                  </span>
                </div>
              </div>

              {/* Inner Website Hero Banner */}
              <div className="relative rounded-xl overflow-hidden min-h-[260px] sm:min-h-[340px] flex items-center p-6 sm:p-10 border border-[#bfdbfe]">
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
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Clean Blueprint Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#172554]/90 via-[#172554]/60 to-transparent" />

                {/* Content Overlay */}
                <div className="relative z-10 max-w-md text-white">
                  <span className="font-bold text-xs tracking-wider text-blue-200 uppercase block mb-2">
                    Verified Case Study • {activeProject.category}
                  </span>
                  
                  <h2 className="font-bebas text-3xl sm:text-4xl md:text-5xl tracking-[0.06em] leading-tight mb-4 text-white uppercase">
                    {activeProject.heroMetric}
                  </h2>
                  
                  {/* Primary CTA button linking to deep dive */}
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="inline-flex items-center gap-2 bg-[#5b9bd5] hover:bg-[#4a8ed2] text-white font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-full shadow-md transition-all cursor-pointer"
                  >
                    <span>EXPLORE FULL CASE STUDY</span>
                    <span>→</span>
                  </Link>
                </div>

                {/* Floating Metric Callout on right side */}
                <div className="absolute right-4 bottom-4 bg-white/95 backdrop-blur-md p-5 rounded-xl border border-[#bfdbfe] shadow-lg text-[#172554] text-right hidden sm:block">
                  <span className="font-bebas text-3xl sm:text-4xl tracking-[0.06em] text-[#1d4ed8] block leading-none">
                    {activeProject.stat}
                  </span>
                  <span className="font-bold text-xs tracking-wider text-[#475569] block mt-1 uppercase">
                    {activeProject.statLabel}
                  </span>
                </div>
              </div>

              {/* Core Metrics & Proven Outcomes */}
              <div className="pt-8 sm:pt-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className="font-bold text-xs sm:text-sm tracking-wider text-[#172554] uppercase">
                    Core Metrics &amp; Proven Outcomes
                  </h3>
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="font-bold text-xs tracking-wider text-[#3b82f6] hover:text-[#172554] transition-colors inline-flex items-center gap-1"
                  >
                    <span>READ COMPLETE TECHNICAL BREAKDOWN</span>
                    <span>→</span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {activeProject.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-[#edf5fd] p-5 rounded-xl border border-[#bfdbfe] text-left hover:border-[#3b82f6] transition-all"
                    >
                      <span className="font-bebas text-2xl sm:text-3xl tracking-[0.06em] text-[#1d4ed8] block leading-tight">
                        {m.value}
                      </span>
                      <span className="text-xs text-[#475569] block leading-snug mt-1 font-semibold">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick Interactive Project Selector Strip below the browser */}
            <div className="px-4 sm:px-6 py-4 bg-[#f0f7ff] border-t border-[#e2e8f0] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <span className="text-[#64748b]">
                ACTIVE PREVIEW: <strong className="text-[#172554] font-bold">{activeProject.title}</strong>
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
                    className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider transition-all cursor-pointer ${
                      activeProjectIndex === idx
                        ? "bg-[#172554] text-white shadow-xs"
                        : "bg-white text-[#475569] border border-[#bfdbfe] hover:bg-[#edf5fd]"
                    }`}
                  >
                    {study.shortTitle.toUpperCase()}
                  </button>
                ))}
              </div>

              <Link
                href={`/projects/${activeProject.id}`}
                className="inline-flex items-center gap-1 text-[#3b82f6] hover:text-[#172554] font-bold tracking-wider text-xs"
              >
                <span>READ FULL CASE STUDY →</span>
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
          <span className="font-bold text-xs sm:text-sm tracking-widest text-[#3b82f6] uppercase block mb-2">
            Client Archive
          </span>
          <h2 className="text-3xl sm:text-5xl font-bebas tracking-[0.06em] text-[#172554] uppercase leading-none mb-3">
            ALL 6 CASE STUDIES &amp; COMMERCIAL RESULTS
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] max-w-xl leading-relaxed">
            Click on any case study below to inspect full challenges, technical architecture, and verified return on investment.
          </p>

          {/* Category Filter Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8 pb-3 border-b border-[#e2e8f0]">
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
                className={`font-bold text-xs uppercase tracking-wider transition-all cursor-pointer pb-2 ${
                  filter === tab.id
                    ? "text-[#1d4ed8] border-b-2 border-[#1d4ed8]"
                    : "text-[#64748b] hover:text-[#172554] border-b-2 border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="bg-white hover:bg-[#f8fafc] rounded-2xl border border-[#bfdbfe] hover:border-[#3b82f6] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* 1. Cover Image */}
                <Link
                  href={`/projects/${study.id}`}
                  prefetch={false}
                  className="block relative aspect-[16/10] overflow-hidden bg-slate-100"
                >
                  <img
                    src={study.coverImage || "/images/projects/fashion-brand.jpg"}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172554]/60 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Category Badge */}
                  <span className="absolute top-3.5 left-3.5 font-bold text-xs tracking-wider bg-white/95 text-[#1d4ed8] border border-[#bfdbfe] px-3 py-1 rounded-full shadow-xs">
                    {study.category.toUpperCase()}
                  </span>

                  {/* Floating Country Flag Badge */}
                  <span className="absolute top-3.5 right-3.5 font-mono text-xs bg-white/95 text-[#172554] px-2.5 py-1 rounded-full border border-[#bfdbfe] shadow-xs font-semibold">
                    {study.country}
                  </span>

                  {/* Floating Bottom Metric Pill */}
                  <div className="absolute bottom-3 left-3 bg-white/95 px-3.5 py-1.5 rounded-full border border-[#bfdbfe] flex items-center gap-2 shadow-md">
                    <span className="font-bebas text-base tracking-wider text-[#1d4ed8] leading-none">
                      {study.stat}
                    </span>
                    <span className="text-[11px] font-mono text-[#475569] leading-tight">
                      {study.statLabel}
                    </span>
                  </div>
                </Link>

                {/* 2. Content Details */}
                <div className="p-6 sm:p-7">
                  {/* Badge & Timeline Meta */}
                  <div className="flex items-center gap-2 text-xs font-mono text-[#64748b] mb-2.5">
                    <span className="text-[#3b82f6] font-semibold">{study.badge}</span>
                    <span>•</span>
                    <span>{study.timeline}</span>
                  </div>

                  {/* Semantic H3 Heading */}
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-[0.06em] text-[#172554] group-hover:text-[#3b82f6] transition-colors leading-tight line-clamp-2 mb-2 uppercase">
                    <Link href={`/projects/${study.id}`} prefetch={false} className="hover:underline">
                      {study.title}
                    </Link>
                  </h3>

                  {/* Client Info */}
                  <p className="text-xs font-mono text-[#64748b] mb-3">
                    {study.client}
                  </p>

                  {/* Overview Excerpt */}
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5 line-clamp-3 font-normal">
                    {study.overview}
                  </p>

                  {/* Key Metrics Grid (3 cols) */}
                  <div className="grid grid-cols-3 gap-2 bg-[#f0f7ff] p-3 rounded-xl border border-[#bfdbfe] mb-5 text-center">
                    {study.metrics.slice(0, 3).map((m, mIdx) => (
                      <div key={mIdx}>
                        <span className="font-bebas text-lg tracking-[0.06em] text-[#1d4ed8] block leading-tight">
                          {m.value}
                        </span>
                        <span className="text-[10px] font-mono text-[#64748b] leading-tight block mt-0.5">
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
                        className="text-[10px] font-mono bg-white text-[#475569] px-2.5 py-1 rounded-md border border-[#bfdbfe]"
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
                  className="w-full inline-flex items-center justify-between px-5 py-3 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-[#172554] hover:bg-[#1e3a8a] shadow-xs transition-all cursor-pointer"
                >
                  <span>VIEW FULL CASE STUDY</span>
                  <span className="group-hover:translate-x-1.5 transition-transform">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================================
          BOTTOM CTA BANNER
         ========================================================================= */}
      <section className="relative py-20 px-6 sm:px-12 z-10 text-center">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-14 rounded-2xl border border-[#bfdbfe] shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="font-bold text-xs sm:text-sm tracking-widest text-[#3b82f6] uppercase block mb-2">
              Compounding Growth Blueprint
            </span>
            <h2 className="text-3xl sm:text-5xl font-bebas tracking-[0.06em] text-[#172554] uppercase leading-none mb-4">
              WANT TO SEE SIMILAR REVENUE EXPANSION FOR YOUR BRAND?
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] max-w-xl mx-auto mb-8 leading-relaxed font-normal">
              Let our senior technical architects conduct an in-depth audit of your digital presence and provide an actionable growth blueprint.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-[#172554] hover:bg-[#1e3a8a] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full shadow-md transition-all cursor-pointer"
            >
              <span>BOOK YOUR FREE GROWTH AUDIT →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Global Two-Tier Footer */}
      <Footer />
    </div>
  );
}
