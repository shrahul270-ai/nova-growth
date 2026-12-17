"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";
import { caseStudiesData, type CaseStudyData } from "./projectsData";

export default function ProjectsClient() {
  const [filter, setFilter] = useState<string>("all");
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [toast, setToast] = useState<string | null>(null);
  const [dynamicStudies, setDynamicStudies] = useState<CaseStudyData[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/content/projects", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.projects)) {
          setDynamicStudies(data.projects);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const allStudies = useMemo(() => {
    if (dynamicStudies.length === 0) return caseStudiesData;
    const dynamicIds = new Set(dynamicStudies.map((s) => s.id));
    return [...dynamicStudies, ...caseStudiesData.filter((s) => !dynamicIds.has(s.id))];
  }, [dynamicStudies]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const filteredStudies =
    filter === "all"
      ? allStudies
      : allStudies.filter((s) => s.categoryGroup === filter);

  const activeProject = allStudies[activeProjectIndex] || allStudies[0];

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
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased overflow-x-clip">
      
      {/* 240px x 240px White Gridlines at 4.5% Opacity */}
      <div className="absolute inset-0 bg-grid-white-240 pointer-events-none" />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 sm:top-24 left-4 right-4 sm:left-auto sm:right-6 z-50 bg-[#0f172a] text-white border border-[#5b9bd5] px-4 sm:px-5 py-3 rounded-[4px] shadow-2xl flex items-center justify-between sm:justify-start gap-3 animate-fadeIn text-xs font-mono backdrop-blur-xl"
        >
          <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-ping" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 text-[#64748b] hover:text-white text-xs cursor-pointer p-0.5"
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
        className="relative w-full pt-20 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 text-center z-10 overflow-hidden border-b border-[#bfdbfe]"
      >
        <PageHeaderBackdrop imageSrc="/images/headers/projects-header.jpg" variant="light" />
        {/* Radial Glow in Top Center */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full pointer-events-none blur-[140px] opacity-25"
          style={{ background: "radial-gradient(circle, #5b9bd5 0%, #172554 50%, transparent 75%)" }}
          aria-hidden="true"
        />

        {/* Master Heading Block */}
        <div className="max-w-[1320px] mx-auto relative z-20 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
          <div className="lg:col-span-7">
            {/* Micro-badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal font-bold mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-pulse" />
              <span>Verified Commercial Case Studies &amp; Outcomes</span>
            </div>

            {/* Unified H1 Heading (Half Simple, Half Colorful) */}
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4 drop-shadow-sm">
              Proven Digital Growth &amp;{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                Verified Client Results.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[13px] sm:text-[15px] text-[#475569] max-w-2xl font-normal leading-relaxed mb-7">
              Explore 6 comprehensive case studies showcasing compounding organic search traffic, international search dominance, and high-converting headless Next.js web applications across US, UK &amp; GCC brands.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-start gap-4">
              <a
                href="#case-studies-archive"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer"
              >
                <span>Explore All 6 Case Studies</span>
                <span>↓</span>
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] font-bold text-sm tracking-wide transition-all cursor-pointer"
              >
                <span>Request Growth Audit →</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeaderVisualCard
              imageSrc="/images/headers/projects-header.jpg"
              alt="Client portfolio and case study architecture visual"
              badge="6 Verified Case Studies"
              variant="light"
            />
          </div>
        </div>

        {/* Quick Client Switcher Cards */}
        <div className="max-w-[1320px] mx-auto mb-14 text-left relative z-20">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-bold text-xs sm:text-sm tracking-normal text-[#64748b] uppercase">
              Quick Client Switcher (Click Any Card To Preview)
            </span>
            <span className="font-mono text-xs text-[#64748b] hidden sm:inline">
              6 VERIFIED DEPLOYMENTS
            </span>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {showcaseCards.map((card) => {
              const isSelected = activeProject.id === card.projectId;
              return (
                <div
                  key={card.id}
                  onClick={() => {
                    const foundIdx = allStudies.findIndex((s) => s.id === card.projectId);
                    if (foundIdx !== -1) {
                      setActiveProjectIndex(foundIdx);
                      showToast(`Previewing: ${card.title}`);
                    }
                  }}
                  className={`p-4 rounded-[4px] border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#5b9bd5]/15 border-[#5b9bd5] shadow-lg shadow-[#5b9bd5]/20"
                      : "bg-white hover:bg-[#edf5fd] border-[#bfdbfe] hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="font-bold text-[11px] tracking-normal text-[#5b9bd5] truncate">
                        {card.tag}
                      </span>
                      <span className="font-bold text-xs tracking-normal text-[#1d4ed8] font-bold bg-[#edf5fd] px-1.5 py-0.5 rounded-[2px] shrink-0">
                        {card.stat}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm tracking-tight text-[#0f172a] leading-tight truncate">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#64748b] leading-tight mt-1 line-clamp-1">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#bfdbfe] flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#64748b] truncate">
                      {card.country}
                    </span>
                    <span
                      className={`font-bold text-xs transition-transform ${
                        isSelected ? "text-[#5b9bd5] translate-x-1" : "text-[#64748b]"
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
          <div className="w-full rounded-[4px] border border-[#bfdbfe] bg-white shadow-2xl overflow-hidden">
            
            {/* macOS Browser Chrome Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#bfdbfe] bg-[#f8fafc]">
              {/* Window Controls */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>

              {/* URL Address Bar */}
              <div className="flex-1 max-w-md mx-3">
                <div className="flex items-center justify-center gap-2 bg-[#edf5fd] border border-[#bfdbfe] rounded-[2px] px-3 py-1 text-xs text-[#475569] font-mono">
                  <span className="text-[#5b9bd5]">🔒</span>
                  <span className="truncate">balajiprimemedia.in/projects/{activeProject.id}</span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#64748b]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="hidden sm:inline">LIVE CLIENT SYSTEM</span>
              </div>
            </div>

            {/* Inner Browser Viewport Content */}
            <div className="p-6 sm:p-10 bg-[#f8fafc]">
              
              {/* Inner Website Nav */}
              <div className="flex items-center justify-between pb-4 border-b border-[#bfdbfe] mb-6">
                <div className="text-center w-full">
                  <span className="font-bold text-sm sm:text-base tracking-normal text-[#334155] uppercase">
                    {activeProject.shortTitle.toUpperCase()} // {activeProject.country}
                  </span>
                </div>
              </div>

              {/* Inner Website Full-Color Hero Banner */}
              <div className="relative rounded-xl overflow-hidden min-h-[260px] sm:min-h-[340px] flex items-center p-6 sm:p-10 border border-[#bfdbfe] bg-slate-100">
                <img
                  src={
                    activeProject.coverImage ||
                    (activeProject.id === "fashion-brand"
                      ? "/images/projects/fashion-brand.jpg"
                      : activeProject.id === "fitness-app"
                      ? "/images/projects/fitness-app.jpg"
                      : activeProject.id === "local-growth"
                      ? "/images/projects/local-growth.jpg"
                      : activeProject.id === "saas-pipeline"
                      ? "/images/projects/saas-analytics.jpg"
                      : activeProject.id === "dubai-real-estate"
                      ? "/images/projects/real-estate.jpg"
                      : "/images/projects/fintech-app.jpg")
                  }
                  alt={activeProject.title}
                  className={`absolute inset-0 w-full h-full ${activeProject.id === "fashion-brand" ? "object-contain bg-gradient-to-b from-[#b4b7da] to-[#9fa4cf]" : "object-cover object-top"}`}
                />
                
                {/* Soft Light Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafc]/95 via-[#f8fafc]/75 to-transparent" />

                {/* Content Overlay */}
                <div className="relative z-10 max-w-md">
                  <span className="text-xs font-mono font-bold tracking-normal text-[#1d4ed8] uppercase block mb-2">
                    Verified Case Study • {activeProject.category}
                  </span>
                  
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug mb-4 text-[#0f172a]">
                    {activeProject.heroMetric}
                  </h2>
                  
                  {/* Primary CTA button linking to deep dive */}
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="inline-flex items-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-normal uppercase px-6 py-3 rounded-[4px] shadow-lg transition-all cursor-pointer"
                  >
                    <span>EXPLORE FULL CASE STUDY</span>
                    <span>→</span>
                  </Link>
                </div>

                {/* Floating Metric Callout on right side */}
                <div className="absolute right-4 bottom-4 bg-white/95 backdrop-blur-md p-4 rounded-[4px] border border-[#bfdbfe] shadow-2xl text-[#0f172a] text-right hidden sm:block">
                  <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#5b9bd5] block leading-none">
                    {activeProject.stat}
                  </span>
                  <span className="font-bold text-xs tracking-normal text-[#475569] block mt-1 uppercase">
                    {activeProject.statLabel}
                  </span>
                </div>
              </div>

              {/* Core Metrics & Proven Outcomes */}
              <div className="pt-8 sm:pt-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className="font-bold text-sm sm:text-base tracking-normal text-[#0f172a] uppercase">
                    Core Metrics &amp; Proven Outcomes
                  </h3>
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="font-bold text-xs sm:text-sm tracking-normal text-[#5b9bd5] hover:text-[#1d4ed8] transition-colors inline-flex items-center gap-1"
                  >
                    <span>READ COMPLETE TECHNICAL BREAKDOWN</span>
                    <span>→</span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {activeProject.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-white p-5 rounded-[4px] border border-[#bfdbfe] text-left hover:border-[#5b9bd5]/60 transition-all"
                    >
                      <span className="font-bold text-2xl sm:text-3xl tracking-[0.06em] text-[#5b9bd5] block leading-tight">
                        {m.value}
                      </span>
                      <span className="text-xs text-[#475569] block leading-snug mt-1 font-medium">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick Interactive Project Selector Strip below the browser */}
            <div className="px-4 sm:px-6 py-4 bg-[#f8fafc] border-t border-[#bfdbfe] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <span className="text-[#64748b]">
                ACTIVE PREVIEW: <strong className="text-[#0f172a] font-bold">{activeProject.title}</strong>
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
                    className={`px-3 py-1 rounded-[2px] font-bold text-xs tracking-normal transition-all cursor-pointer ${
                      activeProjectIndex === idx
                        ? "bg-[#5b9bd5] text-white shadow-xs"
                        : "bg-[#edf5fd] text-[#475569] border border-[#bfdbfe] hover:bg-[#dbeafe] hover:text-[#0f172a]"
                    }`}
                  >
                    {study.shortTitle.toUpperCase()}
                  </button>
                ))}
              </div>

              <Link
                href={`/projects/${activeProject.id}`}
                className="inline-flex items-center gap-1 text-[#1d4ed8] hover:text-[#0f172a] hover:underline font-bold font-bold tracking-normal text-xs"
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
        className="relative py-12 sm:py-16 px-6 sm:px-12 z-10 max-w-[1320px] mx-auto text-left"
      >
        <div className="mb-10">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-2">
            Client Archive
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug mb-2.5">
            All {allStudies.length} Case Studies &amp; Commercial Results
          </h2>
          <p className="text-xs sm:text-[13.5px] text-[#64748b] max-w-xl leading-relaxed">
            Click on any case study below to inspect full challenges, technical architecture, and verified return on investment.
          </p>

          {/* Category Filter Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7 pb-3 border-b border-[#bfdbfe]">
            {[
              { id: "all", label: `ALL PROJECTS (${allStudies.length})` },
              { id: "ecommerce", label: `E-COMMERCE (${allStudies.filter((s) => s.categoryGroup === "ecommerce").length})` },
              { id: "saas", label: `B2B SAAS (${allStudies.filter((s) => s.categoryGroup === "saas").length})` },
              { id: "seo", label: `LOCAL SEO (${allStudies.filter((s) => s.categoryGroup === "seo").length})` },
              { id: "mobile", label: `MOBILE APPS (${allStudies.filter((s) => s.categoryGroup === "mobile").length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  showToast(`Filter: ${tab.label}`);
                }}
                className={`font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer pb-1 ${
                  filter === tab.id
                    ? "text-[#5b9bd5] border-b-2 border-[#5b9bd5]"
                    : "text-[#64748b] hover:text-[#1d4ed8] border-b-2 border-transparent"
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
              className="bg-white hover:bg-white/[0.03] rounded-[4px] border border-[#bfdbfe] hover:border-[#5b9bd5]/60 shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* 1. Full-Color Cover Image */}
                <Link
                  href={`/projects/${study.id}`}
                  prefetch={false}
                  className={`relative aspect-[16/10] overflow-hidden flex items-center justify-center ${study.id === "fashion-brand" ? "bg-gradient-to-b from-[#b4b7da] to-[#9fa4cf]" : "bg-slate-100"}`}
                >
                  <img
                    src={study.coverImage || "/images/projects/fashion-brand.jpg"}
                    alt={study.title}
                    className={`${study.id === "fashion-brand" ? "max-h-full max-w-full w-auto h-full object-contain" : "w-full h-full object-cover object-top"} group-hover:scale-105 transition-transform duration-500 ease-out`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#ffffff]/60 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Category Badge */}
                  <span className="absolute top-3.5 left-3.5 text-xs font-mono font-bold tracking-normal bg-[#f8fafc]/95 text-[#1d4ed8] border border-[#bfdbfe] px-3 py-1 rounded shadow-xs">
                    {study.category}
                  </span>

                  {/* Floating Country Flag Badge */}
                  <span className="absolute top-3.5 right-3.5 font-mono text-xs bg-black/80 text-white px-2.5 py-1 rounded-[2px] border border-[#bfdbfe] shadow-xs font-medium">
                    {study.country}
                  </span>

                  {/* Floating Bottom Metric Pill */}
                  <div className="absolute bottom-3 left-3 bg-[#f8fafc]/95 px-3.5 py-1.5 rounded-[2px] border border-[#bfdbfe] flex items-center gap-2 shadow-md">
                    <span className="font-bold text-base tracking-[0.08em] text-[#5b9bd5] leading-none">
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
                    <span className="text-[#5b9bd5] font-semibold">{study.badge}</span>
                    <span>•</span>
                    <span>{study.timeline}</span>
                  </div>

                  {/* Semantic H3 Heading */}
                  <h3 className="font-bold text-base sm:text-[17px] tracking-tight text-[#0f172a] group-hover:text-[#5b9bd5] transition-colors leading-snug line-clamp-2 mb-1.5">
                    <Link href={`/projects/${study.id}`} prefetch={false} className="hover:underline">
                      {study.title}
                    </Link>
                  </h3>

                  {/* Client Info */}
                  <p className="text-[11px] font-mono text-[#64748b] mb-2.5">
                    {study.client}
                  </p>

                  {/* Overview Excerpt */}
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-4 line-clamp-3 font-normal">
                    {study.overview}
                  </p>

                  {/* Key Metrics Grid (3 cols) */}
                  <div className="grid grid-cols-3 gap-2 bg-white/[0.03] p-3 rounded-[2px] border border-slate-100 mb-5 text-center">
                    {study.metrics.slice(0, 3).map((m, mIdx) => (
                      <div key={mIdx}>
                        <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#5b9bd5] block leading-tight">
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
                        className="text-[10px] font-mono bg-[#edf5fd] text-[#475569] px-2.5 py-1 rounded-[2px] border border-[#bfdbfe]"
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
                  className="w-full inline-flex items-center justify-between px-5 py-3 rounded-[4px] font-bold text-sm tracking-normal text-white bg-[#5b9bd5] hover:bg-[#428bca] shadow-xs transition-all cursor-pointer"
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
          BOTTOM CTA BANNER (Diagonal Split Aesthetic)
         ========================================================================= */}
      <section className="relative py-12 sm:py-16 px-6 sm:px-12 z-10 text-center">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-[#bfdbfe] shadow-2xl relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[40%] h-full bg-[#172554] clip-diagonal-split pointer-events-none opacity-60"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs sm:text-sm font-mono font-bold tracking-wide text-[#2563eb] uppercase block mb-2">
              Compounding Growth Blueprint
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug mb-3">
              Want to See Similar Revenue Expansion for Your Brand?
            </h2>
            <p className="text-xs sm:text-[13.5px] text-[#475569] max-w-xl mx-auto mb-7 leading-relaxed font-normal">
              Let our senior technical architects conduct an in-depth audit of your digital presence and provide an actionable growth blueprint.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs sm:text-sm tracking-wide px-7 py-3.5 rounded-[4px] shadow-lg shadow-[#5b9bd5]/30 hover:scale-[1.02] transition-all cursor-pointer"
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
