"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Cpu, Globe2, ShieldCheck, Zap } from "lucide-react";

export default function TechnicalSchematicBanner() {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-gradient-to-r from-[#6aa2e5] via-[#5295dd] to-[#3a84cf] text-white overflow-hidden shadow-inner border-y border-blue-200/60">
      {/* Background Technical Gridlines */}
      <div className="absolute inset-0 bg-grid-white-240 opacity-20 pointer-events-none" />

      {/* Blueprint Schematic Ambient Waves */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Top Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-mono text-xs tracking-widest uppercase mb-4 font-bold">
            <Cpu className="w-3.5 h-3.5" />
            <span>ENTERPRISE BLUEPRINT ARCHITECTURE</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Web Design &amp; Technical Engineering
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-blue-50 leading-relaxed font-normal max-w-2xl mx-auto">
            High-performance, responsive, and SEO-engineered web platforms built on Next.js 16, React 19, and cloud-native edge infrastructure.
          </p>
        </div>

        {/* 4 Technical Pillar Badges (Inspired by the 4 Blueprint Cards in user image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          <div className="bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/25 flex flex-col justify-between hover:bg-white/20 transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white mb-3">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Global SEO Hierarchy</h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Clean semantic HTML5 architecture, structured schema JSON-LD, and topical authority maps.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 text-[11px] font-mono text-white/90">
              ✓ 100% Google E-E-A-T Compliant
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/25 flex flex-col justify-between hover:bg-white/20 transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white mb-3">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Sub-Second CWV</h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Zero render-blocking scripts, fluid image optimization, and partial pre-rendering edge caching.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 text-[11px] font-mono text-white/90">
              ✓ &lt;0.8s Largest Contentful Paint
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/25 flex flex-col justify-between hover:bg-white/20 transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white mb-3">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Headless React 19</h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Decoupled headless frontends with TypeScript, Turbopack, and automated CI/CD deployment pipelines.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 text-[11px] font-mono text-white/90">
              ✓ Server Components + Actions
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/25 flex flex-col justify-between hover:bg-white/20 transition-all shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Enterprise Security</h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Automated DDoS firewall, strict Content Security Policy, and sanitized database ORM queries.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 text-[11px] font-mono text-white/90">
              ✓ ISO-27001 Grade Protocols
            </div>
          </div>
        </div>

        {/* Blueprint Decorative Technical Strip (Matching schematic flat-lay from image) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/90">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold tracking-wider uppercase">
              BLUEPRINT STATUS: PRODUCTION READY
            </span>
            <span className="hidden md:inline text-white/40">|</span>
            <span className="hidden md:inline text-blue-100">
              SYS.KERNEL // TURBOPACK NEXT 16.4.6
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/schedule-meeting"
              className="px-5 py-2.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-sans text-xs font-bold tracking-wider transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
            >
              REQUEST BLUEPRINT AUDIT
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
