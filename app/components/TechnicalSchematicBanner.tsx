"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Globe2, ShieldCheck, Zap } from "lucide-react";

export default function TechnicalSchematicBanner() {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] text-[#020C21] overflow-hidden border-y border-white/80">
      <div className="relative max-w-7xl mx-auto">
        {/* Top Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white text-[#4A78B0] font-mono text-xs tracking-widest uppercase mb-4 font-bold shadow-xs">
            <Cpu className="w-3.5 h-3.5" />
            <span>CLEAN WEBSITE &amp; SEO ARCHITECTURE</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#020C21] mb-4 leading-tight">
            Web Design &amp; Technical Engineering
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#4D5B77] leading-relaxed font-normal max-w-2xl mx-auto">
            Fast, mobile-first, and search-friendly websites built with Next.js 16, React 19, and clean WordPress foundations.
          </p>
        </div>

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          <div className="bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-white flex flex-col justify-between hover:bg-white transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF3FA] border border-[#DDE4EE] flex items-center justify-center text-[#4A78B0] mb-3">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#020C21] mb-1">Clean SEO Hierarchy</h3>
              <p className="text-xs text-[#4D5B77] leading-relaxed">
                Semantic HTML structure, LocalBusiness JSON-LD schema, canonical tags, and clear topic pages.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-mono text-[#4A78B0] font-semibold">
              ✓ Google Search Essentials Alignment
            </div>
          </div>

          <div className="bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-white flex flex-col justify-between hover:bg-white transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF3FA] border border-[#DDE4EE] flex items-center justify-center text-[#4A78B0] mb-3">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#020C21] mb-1">Core Web Vitals Focus</h3>
              <p className="text-xs text-[#4D5B77] leading-relaxed">
                Lightweight mobile layouts, optimized images, and clean server-rendered HTML without heavy script bloat.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-mono text-[#4A78B0] font-semibold">
              ✓ LCP, INP &amp; CLS Optimization
            </div>
          </div>

          <div className="bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-white flex flex-col justify-between hover:bg-white transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF3FA] border border-[#DDE4EE] flex items-center justify-center text-[#4A78B0] mb-3">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#020C21] mb-1">Next.js &amp; React 19</h3>
              <p className="text-xs text-[#4D5B77] leading-relaxed">
                Server-rendered web applications with TypeScript, clean API routes, and automated deployments.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-mono text-[#4A78B0] font-semibold">
              ✓ Server Components + Clean URLs
            </div>
          </div>

          <div className="bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-white flex flex-col justify-between hover:bg-white transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF3FA] border border-[#DDE4EE] flex items-center justify-center text-[#4A78B0] mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#020C21] mb-1">Hardened Security</h3>
              <p className="text-xs text-[#4D5B77] leading-relaxed">
                HTTPS enforcement, strict security headers, and sanitized database queries across all forms.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-mono text-[#4A78B0] font-semibold">
              ✓ HTTPS &amp; Clean Code Standards
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-white flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#020C21] shadow-xs">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold tracking-wider uppercase">
              MANSAROVAR, JAIPUR // RAJASTHAN
            </span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span className="hidden md:inline text-[#4D5B77]">
              JAIPUR SEO &amp; WEB ENGINEERING // NEXT.JS + WORDPRESS
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/schedule-meeting"
              className="px-5 py-2.5 rounded-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-sans text-xs font-bold tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              BOOK FREE STRATEGY CALL
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
