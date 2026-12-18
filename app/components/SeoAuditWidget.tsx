"use client";

import React, { useState, useEffect, useRef } from "react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

interface AuditResult {
  auditId?: string;
  domain: string;
  url: string;
  httpStatus: number;
  scores: {
    seo: number;
    speed: number;
    security: number;
    ranking: number;
    rankingPosition: string;
    rankingTier: string;
    rankingBadge: string;
    issuesCount: number;
  };
  coreWebVitals?: {
    verified?: boolean;
    lcp: string;
    lcpStatus: string;
    fid: string;
    fidStatus: string;
    cls: string;
    clsStatus: string;
    fcp: string;
    fcpStatus: string;
  } | null;
  measuredTelemetry?: {
    ttfbMs: number;
    ttfbStatus: string;
    totalLoadMs: number;
    htmlSizeKb: number;
    payloadStatus: string;
    compression: string;
    renderBlockingScripts: number;
    stylesheetsCount: number;
    cacheControl: string;
  };
  rankingDetails: {
    estimatedPosition: string;
    tier: string;
    score: number;
    badge: string;
    summary: string;
    strengths: string[];
    opportunities: string[];
    serpSnippet: {
      title: string;
      url: string;
      description: string;
    };
  };
  actionPlan?: {
    step: string;
    title: string;
    desc: string;
  }[];
  metrics: {
    title: string;
    titleLength: number;
    metaDescription: string;
    metaDescLength: number;
    h1: string;
    h1Matches?: string[];
    h1Count: number;
    h2Matches?: string[];
    h2Count: number;
    h3Count: number;
    wordCount: number;
    internalLinksCount: number;
    externalLinksCount: number;
    responseTimeMs: number;
    htmlSizeKb: number;
    serverHeader: string;
    schemaFound: boolean;
    schemaTypes: string[];
    imagesTotal: number;
    imagesWithoutAlt: number;
    modernImagesCount: number;
    renderBlockingScripts?: number;
    stylesheetsCount?: number;
    contentEncoding?: string;
    isHttps: boolean;
    hasHsts?: boolean;
    hasXcto?: boolean;
    hasXfo?: boolean;
    hasCsp?: boolean;
    hasReferrerPolicy?: boolean;
    hasPermissionsPolicy?: boolean;
    hasRobotsTxt: boolean;
    robotsBlocksAll?: boolean;
    hasSitemap: boolean;
    verifiedSitemapUrl?: string | null;
    hasCanonical: boolean;
    canonicalUrl?: string | null;
    canonicalMismatch?: boolean;
    hasViewport?: boolean;
    hasFavicon?: boolean;
    pageLang?: string | null;
    robotsMeta?: string;
    isNoindex?: boolean;
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: string | null;
    ogSiteName?: string | null;
    twitterCard?: string | null;
  };
  issues: {
    text: string;
    impact: "High" | "Medium" | "Low";
    category: string;
  }[];
  passes: {
    text: string;
    category: string;
  }[];
}

export default function SeoAuditWidget() {
  const [url, setUrl] = useState("");
  const [stage, setStage] = useState<"idle" | "scanning" | "results" | "error">("idle");
  const [scanStep, setScanStep] = useState(0);
  const [auditData, setAuditData] = useState<AuditResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "onpage" | "technical" | "security" | "fixes">("overview");
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const widgetTopRef = useRef<HTMLDivElement | null>(null);

  const scanSteps = [
    "Establishing HTTPS connection & checking HTTP status...",
    "Measuring real TTFB server latency & HTML compression...",
    "Parsing <title>, meta description & H1/H2 hierarchy...",
    "Verifying robots.txt, XML sitemap & indexability directives...",
    "Validating Schema JSON-LD, OpenGraph & render-blocking scripts...",
    "Auditing security headers & compiling verified audit grade...",
  ];

  const scrollToTop = () => {
    if (widgetTopRef.current) {
      widgetTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const runAuditForUrl = async (targetUrl: string) => {
    const cleanTarget = targetUrl.trim();
    if (!cleanTarget) return;

    setStage("scanning");
    setScanStep(0);
    setErrorMessage(null);
    setAuditData(null);
    setActiveTab("overview");

    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    scanIntervalRef.current = setInterval(() => {
      setScanStep((prev) => (prev < scanSteps.length - 1 ? prev + 1 : prev));
    }, 550);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: cleanTarget }),
      });

      const data = await res.json();
      if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);

      if (!res.ok || data.error) {
        setErrorMessage(data.error || "Unable to analyze the website. Please verify that the domain is online.");
        setStage("error");
      } else {
        setAuditData(data);
        setStage("results");
        setTimeout(scrollToTop, 100);
      }
    } catch {
      if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
      setErrorMessage("Network timeout or unreachable domain. Please verify that the URL is accessible.");
      setStage("error");
    }
  };

  useEffect(() => {
    let initTimer: ReturnType<typeof setTimeout> | undefined;
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryUrl = params.get("url");
      if (queryUrl && queryUrl.trim()) {
        const clean = queryUrl.trim();
        initTimer = setTimeout(() => {
          setUrl(clean);
          void runAuditForUrl(clean);
        }, 0);
      }
    }
    return () => {
      if (initTimer) clearTimeout(initTimer);
      if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStartAudit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await runAuditForUrl(url);
  };

  const handleBackToAudit = () => {
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    setStage("idle");
    setErrorMessage(null);
    setAuditData(null);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-700 bg-emerald-50 border-emerald-200";
    if (score >= 65) return "text-amber-700 bg-amber-50 border-amber-200";
    return "text-rose-700 bg-rose-50 border-rose-200";
  };

  const getImpactBadge = (impact: "High" | "Medium" | "Low") => {
    if (impact === "High") return "bg-rose-50 text-rose-700 border-rose-200";
    if (impact === "Medium") return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-[#edf5fd] text-[#1d4ed8] border-[#bfdbfe]";
  };

  return (
    <div
      ref={widgetTopRef}
      className="relative w-full rounded-3xl bg-white border border-[#bfdbfe] p-6 sm:p-10 md:p-12 shadow-xl text-[#0f172a] overflow-hidden"
    >
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-96 h-96 bg-[radial-gradient(circle,rgba(91,155,213,0.12)_0%,transparent_70%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-96 h-96 bg-[radial-gradient(circle,rgba(37,99,235,0.1)_0%,transparent_70%)] pointer-events-none"
      />

      {/* =========================================================================
          STAGE 1 & 2 HEADER: SHOWN ON IDLE & SCANNING
         ========================================================================= */}
      {(stage === "idle" || stage === "scanning") && (
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 animate-mark-fade-up relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] text-[#1d4ed8] text-xs font-bold mb-4 border border-[#bfdbfe] shadow-xs">
            <span className="text-[#2563eb]">⚡</span>
            <span>Live Technical SEO &amp; Latency Diagnostic</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
            Audit Your Website&apos;s SEO, Speed &amp; Security in Seconds
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] mt-2.5 max-w-xl mx-auto leading-relaxed">
            Enter your live domain to inspect real-time HTML metadata, TTFB latency, robots.txt &amp; XML sitemaps, Schema JSON-LD, and security headers.
          </p>
        </div>
      )}

      {/* =========================================================================
          STAGE 1: INPUT BOX
         ========================================================================= */}
      {stage === "idle" && (
        <form
          onSubmit={handleStartAudit}
          className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto animate-mark-fade-up relative z-10"
        >
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b] text-sm">
              🌐
            </span>
            <input
              required
              type="text"
              placeholder="e.g. yourcompany.com or https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full pl-11 pr-4 py-4 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-[#2563eb]/20 transition-all shadow-inner cursor-pointer"
            />
          </div>
          <button
            type="submit"
            className="bg-[#0f172a] hover:bg-[#1e293b] text-white font-black px-8 py-4 rounded-2xl text-xs sm:text-sm shadow-lg transition-all cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Run Free Audit</span>
            <span>→</span>
          </button>
        </form>
      )}

      {/* =========================================================================
          STAGE 2: SCANNING STATE
         ========================================================================= */}
      {stage === "scanning" && (
        <div className="py-10 text-center max-w-md mx-auto animate-mark-fade-up relative z-10">
          <div className="relative w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border-4 border-[#bfdbfe] border-t-[#2563eb] animate-spin" />
            <span className="text-xl">🔍</span>
          </div>

          <h4 className="text-base font-bold text-[#0f172a] mb-1.5">
            Auditing {url.replace(/^https?:\/\//, "").replace(/\/.*$/, "")}
          </h4>
          <p className="text-xs text-[#1d4ed8] font-semibold animate-pulse min-h-[20px]">
            {scanSteps[scanStep]}
          </p>

          <div className="w-full bg-[#edf5fd] h-2 rounded-full mt-6 overflow-hidden border border-[#bfdbfe]">
            <div
              className="bg-gradient-to-r from-[#5b9bd5] via-[#2563eb] to-[#1d4ed8] h-full transition-all duration-300"
              style={{ width: `${((scanStep + 1) / scanSteps.length) * 100}%` }}
            />
          </div>

          <button
            type="button"
            onClick={handleBackToAudit}
            className="mt-6 text-xs text-[#64748b] hover:text-[#0f172a] font-medium cursor-pointer transition-colors inline-flex items-center gap-1.5"
          >
            <span>← Cancel &amp; enter different URL</span>
          </button>
        </div>
      )}

      {/* =========================================================================
          STAGE: ERROR STATE
         ========================================================================= */}
      {stage === "error" && (
        <div className="py-10 text-center max-w-lg mx-auto animate-mark-fade-up relative z-10">
          <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center text-2xl mx-auto mb-4">
            ⚠️
          </div>
          <h3 className="text-lg font-bold text-[#0f172a] mb-2">Unable to Complete Audit</h3>
          <p className="text-xs sm:text-sm text-[#475569] mb-6 leading-relaxed">
            {errorMessage || "We couldn't analyze that URL. Please verify that the website is online and accessible."}
          </p>

          <button
            onClick={handleBackToAudit}
            className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold px-7 py-3 rounded-2xl text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-105"
          >
            <span>← Back &amp; Test Another Website</span>
          </button>
        </div>
      )}

      {/* =========================================================================
          STAGE 3: FULL RESULTS DASHBOARD (ACCURATE & COMPREHENSIVE)
         ========================================================================= */}
      {stage === "results" && auditData && (
        <div className="animate-mark-fade-up relative z-10">
          {/* Top Action & Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between bg-[#f8fafc] border border-[#bfdbfe] px-4 py-3 rounded-2xl mb-6 shadow-xs gap-3">
            <button
              onClick={handleBackToAudit}
              className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-sm group"
            >
              <span className="group-hover:-translate-x-1 transition-transform font-black">←</span>
              <span>Test New Website</span>
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#64748b] hidden sm:inline">Audited Domain:</span>
              <span className="font-bold text-[#1d4ed8]">{auditData.domain}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0f172a] font-semibold transition-colors cursor-pointer px-3 py-1.5 rounded-lg bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe]"
                title="Print or Save Report as PDF"
              >
                <span>🖨️</span>
                <span className="hidden sm:inline">Print / PDF</span>
              </button>

              <button
                onClick={() => handleStartAudit()}
                className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0f172a] font-semibold transition-colors cursor-pointer px-3 py-1.5 rounded-lg bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe]"
              >
                <span>🔄</span>
                <span className="hidden sm:inline">Re-run</span>
              </button>
            </div>
          </div>

          {/* Header Domain Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-200 gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  ✓ Verified Live Scan
                </span>
                {auditData.metrics.isHttps ? (
                  <span className="text-[11px] font-semibold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2.5 py-0.5 rounded-full">
                    🔒 SSL HTTPS Encrypted
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                    ⚠️ Insecure HTTP
                  </span>
                )}
                <span className="text-[11px] font-medium text-[#64748b] bg-[#f8fafc] border border-slate-200 px-2.5 py-0.5 rounded-full">
                  Server: {auditData.metrics.serverHeader}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#0f172a] tracking-tight">
                {auditData.domain}
              </h3>
              <p className="text-xs text-[#475569] truncate max-w-2xl mt-1">
                {auditData.metrics.title !== "Not set" ? auditData.metrics.title : auditData.url}
              </p>
            </div>

            {/* Overall Readiness Grade Badge */}
            <div className="bg-[#edf5fd] border border-[#bfdbfe] rounded-2xl p-3 sm:p-4 text-center sm:text-right shrink-0">
              <span className="text-[10px] uppercase font-bold text-[#64748b] tracking-wider block">
                Overall Audit Grade
              </span>
              <span className="text-lg sm:text-xl font-black text-[#1d4ed8] block">
                {auditData.rankingDetails.estimatedPosition}
              </span>
              <span className="text-[11px] text-amber-700 font-semibold block mt-0.5">
                {auditData.rankingDetails.tier}
              </span>
            </div>
          </div>

          {/* =========================================================================
              4 TOP SCORE GAUGES
             ========================================================================= */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(auditData.scores.seo)}`}>
              <span className="text-2xl sm:text-3xl font-black block">{auditData.scores.seo}/100</span>
              <span className="text-[11px] font-bold uppercase tracking-wider block mt-1 text-[#0f172a]">
                SEO Health
              </span>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(auditData.scores.speed)}`}>
              <span className="text-2xl sm:text-3xl font-black block">{auditData.scores.speed}/100</span>
              <span className="text-[11px] font-bold uppercase tracking-wider block mt-1 text-[#0f172a]">
                Speed &amp; Payload
              </span>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(auditData.scores.security)}`}>
              <span className="text-2xl sm:text-3xl font-black block">{auditData.scores.security}/100</span>
              <span className="text-[11px] font-bold uppercase tracking-wider block mt-1 text-[#0f172a]">
                Security &amp; Headers
              </span>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(auditData.scores.ranking)}`}>
              <span className="text-2xl sm:text-3xl font-black block">{auditData.scores.ranking}/100</span>
              <span className="text-[11px] font-bold uppercase tracking-wider block mt-1 text-[#0f172a]">
                Overall Readiness
              </span>
            </div>
          </div>

          {/* =========================================================================
              5 INTERACTIVE TABS (DEEP TECHNICAL & ACCURATE AUDIT)
             ========================================================================= */}
          <div className="flex border-b border-slate-200 mb-6 overflow-x-auto no-scrollbar gap-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-2.5 px-4 text-xs font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                activeTab === "overview"
                  ? "border-[#2563eb] text-[#1d4ed8] bg-[#edf5fd]"
                  : "border-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              📊 Overview &amp; SERP
            </button>
            <button
              onClick={() => setActiveTab("onpage")}
              className={`py-2.5 px-4 text-xs font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                activeTab === "onpage"
                  ? "border-[#2563eb] text-[#1d4ed8] bg-[#edf5fd]"
                  : "border-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              🔍 On-Page &amp; Headings
            </button>
            <button
              onClick={() => setActiveTab("technical")}
              className={`py-2.5 px-4 text-xs font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                activeTab === "technical"
                  ? "border-[#2563eb] text-[#1d4ed8] bg-[#edf5fd]"
                  : "border-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              ⚡ Speed &amp; Technical
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`py-2.5 px-4 text-xs font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                activeTab === "security"
                  ? "border-[#2563eb] text-[#1d4ed8] bg-[#edf5fd]"
                  : "border-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              🛡️ Security &amp; Social
            </button>
            <button
              onClick={() => setActiveTab("fixes")}
              className={`py-2.5 px-4 text-xs font-bold whitespace-nowrap transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
                activeTab === "fixes"
                  ? "border-[#2563eb] text-[#1d4ed8] bg-[#edf5fd]"
                  : "border-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              <span>⚠️ Actionable Fixes</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-rose-50 text-rose-700 border border-rose-200 font-black">
                {auditData.issues.length}
              </span>
            </button>
          </div>

          {/* =========================================================================
              TAB 1: OVERVIEW & GOOGLE SERP PREVIEW
             ========================================================================= */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-mark-fade-up">
              {/* Google Live Search Snippet Simulator */}
              <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8] block mb-3">
                  Google Search Snippet Preview
                </span>
                <div className="bg-white p-4 rounded-xl border border-slate-200 font-sans max-w-xl shadow-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-4 h-4 rounded-full bg-[#edf5fd] border border-[#bfdbfe] flex items-center justify-center text-[10px]">
                      🌐
                    </div>
                    <span className="text-[12px] text-[#4d5156] truncate">
                      {auditData.url}
                    </span>
                  </div>
                  <h4 className="text-[#1a0dab] hover:underline text-base font-medium truncate cursor-pointer">
                    {auditData.rankingDetails.serpSnippet.title}
                  </h4>
                  <p className="text-[#4d5156] text-xs mt-1 leading-relaxed line-clamp-2">
                    {auditData.rankingDetails.serpSnippet.description}
                  </p>
                </div>
              </div>

              {/* Measured Speed & Core Web Vitals Cards (100% Real Telemetry — No Fake Numbers) */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-3">
                  {auditData.coreWebVitals?.verified
                    ? "Verified Core Web Vitals (Google Lighthouse)"
                    : "Live Measured Performance & Payload Telemetry"}
                </h4>
                {auditData.coreWebVitals?.verified ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">LCP (Largest Paint)</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.coreWebVitals.lcp}
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.coreWebVitals.lcpStatus}
                      </span>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">TBT / INP (Blocking)</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.coreWebVitals.fid}
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.coreWebVitals.fidStatus}
                      </span>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">CLS (Visual Shift)</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.coreWebVitals.cls}
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.coreWebVitals.clsStatus}
                      </span>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">FCP (First Paint)</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.coreWebVitals.fcp}
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.coreWebVitals.fcpStatus}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">Server TTFB</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.metrics.responseTimeMs} ms
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.measuredTelemetry?.ttfbStatus || "Measured"}
                      </span>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">HTML Payload</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.metrics.htmlSizeKb} KB
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.metrics.contentEncoding && auditData.metrics.contentEncoding !== "none"
                          ? auditData.metrics.contentEncoding
                          : "Uncompressed"}
                      </span>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">Blocking Scripts</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.metrics.renderBlockingScripts ?? 0}
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {(auditData.metrics.renderBlockingScripts ?? 0) === 0 ? "Clean <head>" : "Needs Defer"}
                      </span>
                    </div>

                    <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                      <span className="text-[11px] text-[#64748b] block font-semibold">Indexable Words</span>
                      <span className="text-lg font-bold text-[#0f172a] block my-1">
                        {auditData.metrics.wordCount.toLocaleString()}
                      </span>
                      <span className="text-[10px] font-bold text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-full inline-block">
                        {auditData.metrics.wordCount >= 350 ? "Strong Depth" : auditData.metrics.wordCount >= 150 ? "Moderate" : "Thin Content"}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Strengths & Flagged Opportunities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-2.5">
                    ✓ Verified Strengths ({auditData.rankingDetails.strengths.length})
                  </span>
                  <ul className="space-y-1.5 text-xs text-emerald-950">
                    {auditData.rankingDetails.strengths.length > 0 ? (
                      auditData.rankingDetails.strengths.map((s, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-700 font-bold">✓</span>
                          <span>{s}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-emerald-800/80">No major verified strengths yet — see fixes tab.</li>
                    )}
                  </ul>
                </div>

                <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-2.5">
                    ⚡ Top Detected Opportunities ({auditData.rankingDetails.opportunities.length})
                  </span>
                  <ul className="space-y-1.5 text-xs text-amber-950">
                    {auditData.rankingDetails.opportunities.length > 0 ? (
                      auditData.rankingDetails.opportunities.map((o, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-700 font-bold">→</span>
                          <span>{o}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-emerald-800 font-semibold">✓ Zero critical on-page bottlenecks detected!</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 2: ON-PAGE & HEADINGS DEEP BREAKDOWN
             ========================================================================= */}
          {activeTab === "onpage" && (
            <div className="space-y-4 animate-mark-fade-up">
              {/* Title & Meta Description */}
              <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-4 sm:p-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#0f172a]">Title Tag</span>
                    <span className="text-[11px] font-semibold text-[#1d4ed8]">
                      {auditData.metrics.titleLength} characters
                    </span>
                  </div>
                  <p className="text-xs text-[#0f172a] bg-white p-2.5 rounded-lg border border-[#bfdbfe] font-mono">
                    {auditData.metrics.title}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#0f172a]">Meta Description</span>
                    <span className="text-[11px] font-semibold text-[#1d4ed8]">
                      {auditData.metrics.metaDescLength} characters
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] bg-white p-2.5 rounded-lg border border-[#bfdbfe] font-mono">
                    {auditData.metrics.metaDescription}
                  </p>
                </div>
              </div>

              {/* Heading Structure (H1, H2, H3) */}
              <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-4 sm:p-5 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8] block">
                  Heading Structure &amp; Hierarchy
                </span>

                <div>
                  <span className="text-[11px] font-bold text-[#475569] block mb-1">
                    Primary &lt;h1&gt; Headings ({auditData.metrics.h1Count} found)
                  </span>
                  {auditData.metrics.h1Matches && auditData.metrics.h1Matches.length > 0 ? (
                    <ul className="space-y-1">
                      {auditData.metrics.h1Matches.map((h, i) => (
                        <li key={i} className="text-xs text-[#0f172a] bg-white p-2 rounded border border-[#bfdbfe] font-mono">
                          {h}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-rose-700 italic font-medium">No H1 heading found in page markup.</p>
                  )}
                </div>

                <div>
                  <span className="text-[11px] font-bold text-[#475569] block mb-1">
                    Secondary &lt;h2&gt; Headings ({auditData.metrics.h2Count} found)
                  </span>
                  {auditData.metrics.h2Matches && auditData.metrics.h2Matches.length > 0 ? (
                    <ul className="space-y-1">
                      {auditData.metrics.h2Matches.map((h, i) => (
                        <li key={i} className="text-xs text-[#475569] bg-white p-2 rounded border border-[#bfdbfe] font-mono">
                          {h}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#64748b]">No H2 subheadings detected.</p>
                  )}
                </div>
              </div>

              {/* Content Depth & Links Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                  <span className="text-[11px] text-[#64748b] block font-semibold">Word Count</span>
                  <span className="text-base font-bold text-[#0f172a] block mt-1">
                    {auditData.metrics.wordCount.toLocaleString()} words
                  </span>
                </div>
                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                  <span className="text-[11px] text-[#64748b] block font-semibold">Internal Links</span>
                  <span className="text-base font-bold text-[#0f172a] block mt-1">
                    {auditData.metrics.internalLinksCount} links
                  </span>
                </div>
                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                  <span className="text-[11px] text-[#64748b] block font-semibold">External Links</span>
                  <span className="text-base font-bold text-[#0f172a] block mt-1">
                    {auditData.metrics.externalLinksCount} links
                  </span>
                </div>
                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-3.5 rounded-xl text-center">
                  <span className="text-[11px] text-[#64748b] block font-semibold">Missing Image Alts</span>
                  <span className="text-base font-bold text-amber-700 block mt-1">
                    {auditData.metrics.imagesWithoutAlt} of {auditData.metrics.imagesTotal}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 3: SPEED & TECHNICAL INDEXING
             ========================================================================= */}
          {activeTab === "technical" && (
            <div className="space-y-4 animate-mark-fade-up">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-4 rounded-xl">
                  <span className="text-[11px] text-[#64748b] block font-semibold">TTFB Server Speed</span>
                  <span className="text-xl font-bold text-[#1d4ed8] block my-1">
                    {auditData.metrics.responseTimeMs} ms
                  </span>
                  <span className="text-[10px] text-[#64748b]">Time to first byte</span>
                </div>

                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-4 rounded-xl">
                  <span className="text-[11px] text-[#64748b] block font-semibold">HTML Payload</span>
                  <span className="text-xl font-bold text-[#0f172a] block my-1">
                    {auditData.metrics.htmlSizeKb} KB
                  </span>
                  <span className="text-[10px] text-[#64748b]">Total document size</span>
                </div>

                <div className="bg-[#f8fafc] border border-[#bfdbfe] p-4 rounded-xl">
                  <span className="text-[11px] text-[#64748b] block font-semibold">Server Infrastructure</span>
                  <span className="text-base font-bold text-[#0f172a] block my-1 truncate">
                    {auditData.metrics.serverHeader}
                  </span>
                  <span className="text-[10px] text-[#64748b]">CDN &amp; Web Server</span>
                </div>
              </div>

              {/* Indexing Checklist Grid */}
              <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8] block mb-3">
                  Search Engine Crawl &amp; Indexation Matrix
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Robots.txt File</span>
                    <span
                      className={`font-bold ${
                        auditData.metrics.robotsBlocksAll
                          ? "text-rose-700"
                          : auditData.metrics.hasRobotsTxt
                          ? "text-emerald-700"
                          : "text-rose-700"
                      }`}
                    >
                      {auditData.metrics.robotsBlocksAll
                        ? "⚠ Disallow: / (Blocking)"
                        : auditData.metrics.hasRobotsTxt
                        ? "✓ Verified Online"
                        : "✗ Missing (/robots.txt)"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">XML Sitemap</span>
                    <span className={`font-bold ${auditData.metrics.hasSitemap ? "text-emerald-700" : "text-amber-700"}`}>
                      {auditData.metrics.hasSitemap ? "✓ Valid XML Verified" : "✗ Missing XML Sitemap"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Canonical Tag</span>
                    <span
                      className={`font-bold ${
                        auditData.metrics.canonicalMismatch
                          ? "text-rose-700"
                          : auditData.metrics.hasCanonical
                          ? "text-emerald-700"
                          : "text-amber-700"
                      }`}
                    >
                      {auditData.metrics.canonicalMismatch
                        ? "⚠ Cross-Domain Canonical"
                        : auditData.metrics.hasCanonical
                        ? "✓ Present & Active"
                        : "✗ Missing Canonical"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Schema JSON-LD</span>
                    <span className={`font-bold ${auditData.metrics.schemaFound ? "text-emerald-700" : "text-amber-700"}`}>
                      {auditData.metrics.schemaFound ? `✓ ${auditData.metrics.schemaTypes.length} Types Found` : "✗ No Structured Schema"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Robots Meta Directive</span>
                    <span className={`font-mono font-semibold ${auditData.metrics.isNoindex ? "text-rose-700" : "text-[#475569]"}`}>
                      {auditData.metrics.robotsMeta || "index, follow (default)"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">HTML Language Tag</span>
                    <span className={`font-mono font-semibold ${auditData.metrics.pageLang ? "text-[#475569]" : "text-amber-700"}`}>
                      {auditData.metrics.pageLang || "Not declared"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 4: SECURITY & SOCIAL SHARING
             ========================================================================= */}
          {activeTab === "security" && (
            <div className="space-y-4 animate-mark-fade-up">
              {/* Security Metrics */}
              <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8] block mb-3">
                  Encryption &amp; Security Compliance
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">SSL / HTTPS Encryption</span>
                    <span className={`font-bold ${auditData.metrics.isHttps ? "text-emerald-700" : "text-rose-700"}`}>
                      {auditData.metrics.isHttps ? "✓ Valid HTTPS Connection" : "✗ Not Secure (HTTP)"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Server Status</span>
                    <span className="text-emerald-700 font-bold">
                      HTTP {auditData.httpStatus} OK
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">HSTS Header</span>
                    <span className={`font-bold ${auditData.metrics.hasHsts ? "text-emerald-700" : "text-amber-700"}`}>
                      {auditData.metrics.hasHsts ? "✓ Active" : "✗ Missing"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">X-Content-Type-Options</span>
                    <span className={`font-bold ${auditData.metrics.hasXcto ? "text-emerald-700" : "text-amber-700"}`}>
                      {auditData.metrics.hasXcto ? "✓ nosniff" : "✗ Missing"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Clickjacking Guard</span>
                    <span className={`font-bold ${auditData.metrics.hasXfo ? "text-emerald-700" : "text-amber-700"}`}>
                      {auditData.metrics.hasXfo ? "✓ Active" : "✗ Missing"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#0f172a] font-medium">Content-Security-Policy</span>
                    <span className={`font-bold ${auditData.metrics.hasCsp ? "text-emerald-700" : "text-slate-600"}`}>
                      {auditData.metrics.hasCsp ? "✓ Configured" : "— Not set"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Sharing Metadata */}
              <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8] block mb-3">
                  Social Graph Tags (OpenGraph &amp; Twitter Card)
                </span>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#64748b] shrink-0 mr-4">og:title</span>
                    <span className="text-[#0f172a] text-right font-mono truncate max-w-sm">
                      {auditData.metrics.ogTitle || "Not configured"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#64748b] shrink-0 mr-4">og:description</span>
                    <span className="text-[#475569] text-right font-mono truncate max-w-sm">
                      {auditData.metrics.ogDescription || "Not configured"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#64748b] shrink-0 mr-4">og:image</span>
                    <span className="text-[#475569] text-right font-mono truncate max-w-sm">
                      {auditData.metrics.ogImage || "Not configured"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between p-2.5 bg-white rounded-xl border border-[#bfdbfe]">
                    <span className="text-[#64748b] shrink-0 mr-4">twitter:card</span>
                    <span className={`font-mono font-bold ${auditData.metrics.twitterCard ? "text-[#1d4ed8]" : "text-amber-700"}`}>
                      {auditData.metrics.twitterCard || "Not configured"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 5: ACTIONABLE FIXES & ACTION PLAN
             ========================================================================= */}
          {activeTab === "fixes" && (
            <div className="space-y-6 animate-mark-fade-up">
              {/* Prioritized 3-Step Action Plan */}
              {auditData.actionPlan && auditData.actionPlan.length > 0 && (
                <div className="bg-[#edf5fd] border border-[#bfdbfe] rounded-2xl p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8] block mb-3">
                    🚀 Step-by-Step Priority Fix Roadmap
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {auditData.actionPlan.map((step) => (
                      <div key={step.step} className="bg-white border border-[#bfdbfe] p-3.5 rounded-xl shadow-2xs">
                        <span className="text-[10px] font-black text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-md">
                          STEP {step.step}
                        </span>
                        <h5 className="text-xs font-bold text-[#0f172a] mt-2 mb-1">
                          {step.title}
                        </h5>
                        <p className="text-[11px] text-[#475569] leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Issues List */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-3">
                  Flagged Issues ({auditData.issues.length})
                </span>
                <div className="space-y-2">
                  {auditData.issues.map((issue, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-3 p-3 bg-[#f8fafc] border border-[#bfdbfe] rounded-xl text-xs"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="text-rose-600 mt-0.5 font-bold">⚠️</span>
                        <span className="text-[#0f172a]">{issue.text}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${getImpactBadge(issue.impact)}`}>
                        {issue.impact} Impact
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Passes List */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-3">
                  Passed Tests ({auditData.passes.length})
                </span>
                <div className="space-y-1.5">
                  {auditData.passes.map((pass, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950"
                    >
                      <span className="text-emerald-700 font-bold">✓</span>
                      <span>{pass.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              BOTTOM CONVERSION BAR: HIRE BALAJI PRIME MEDIA TO FIX ISSUES
             ========================================================================= */}
          <div className="mt-8 pt-6 border-t border-[#bfdbfe] bg-[#edf5fd] p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#0f172a] flex items-center gap-2 flex-wrap">
                <span>Want Balaji Prime Media to fix these issues?</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md font-bold">
                  Guaranteed Results
                </span>
              </h4>
              <p className="text-xs text-[#475569] mt-0.5">
                Our senior SEO &amp; Next.js web engineers will eliminate flagged errors and scale your Google rank.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppEnquiryUrl({
                  service: `SEO & Speed Audit Fixes for ${auditData.domain}`,
                  website: auditData.url,
                  extraDetails: `SEO Score: ${auditData.scores?.seo ?? "N/A"} | Speed Score: ${auditData.scores?.speed ?? "N/A"} | Issues Flagged: ${auditData.scores?.issuesCount ?? 0}`,
                  sourcePage: "/audit",
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppServiceClick({
                    type: "whatsapp_click",
                    service: `SEO & Speed Fixes (${auditData.domain})`,
                    website: auditData.url,
                    extraDetails: `Issues Flagged: ${auditData.scores?.issuesCount ?? 0}`,
                    sourcePage: "/audit",
                  })
                }
                className="bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-md transition-all hover:scale-105 inline-flex items-center gap-1.5"
              >
                <span>WhatsApp Senior Team ↗</span>
              </a>
              <a
                href="/schedule-meeting"
                className="bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-md transition-all hover:scale-105"
              >
                Book 1-on-1 Call
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
