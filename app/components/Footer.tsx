"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, Zap } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setLoading(true);
    try {
      await fetch("/api/db/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          email: email,
          name: "Newsletter Subscriber",
          service: "Weekly SEO & Search Insights",
          sourceUrl: typeof window !== "undefined" ? window.location.pathname : "/",
          message: "User subscribed to newsletter via footer.",
        }),
      });
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    } catch {
      setSubscribed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-[#6ba4e8] via-[#5295dd] to-[#3a84cf] text-white font-satoshi border-t border-blue-200/50 shadow-inner overflow-hidden">
      {/* Background Blueprint Grid Pattern & Soft Light Blobs */}
      <div className="absolute inset-0 bg-grid-white-240 opacity-20 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-12">
        
        {/* Top Header Bar: Brand + Direct Consultation Call-to-Action */}
        <div className="pb-10 sm:pb-14 border-b border-white/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3 group">
              <div className="w-9 h-9 rounded-xl bg-white text-[#1d4ed8] font-bold flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <span className="text-sm tracking-tighter">BP</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white group-hover:text-blue-100 transition-colors drop-shadow-sm">
                BALAJI PRIME MEDIA
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-blue-50 max-w-lg leading-relaxed font-normal drop-shadow-xs">
              High-performance 3D web engineering &amp; enterprise search architecture firm based in Jaipur. Building mathematically verified search monopolies for global brands.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/schedule-meeting"
              className="px-6 py-3 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2 cursor-pointer"
            >
              <span>SCHEDULE STRATEGY CALL</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/917690868932"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all inline-flex items-center gap-2 cursor-pointer backdrop-blur-md shadow-sm"
            >
              <span>WHATSAPP DIRECT</span>
              <span>💬</span>
            </a>
          </div>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 py-12 sm:py-16 border-b border-white/20 text-left">
          
          {/* Column 1: Core Navigation */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-white uppercase block font-bold">
              // ARCHITECTURE
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-50">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Home Engineering</span>
                  <span className="text-blue-200 font-mono text-xs">01</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Technical Services</span>
                  <span className="text-blue-200 font-mono text-xs">02</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Client Case Studies</span>
                  <span className="text-blue-200 font-mono text-xs">03</span>
                </Link>
              </li>
              <li>
                <Link href="/guest-posting" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Editorial Media PR</span>
                  <span className="text-blue-200 font-mono text-xs">04</span>
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Technical Journal</span>
                  <span className="text-blue-200 font-mono text-xs">05</span>
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white transition-colors flex items-center justify-between">
                  <span>Contact Engineering</span>
                  <span className="text-blue-200 font-mono text-xs">06</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Engineering Services */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-white uppercase block font-bold">
              // SERVICES
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-50">
              <li>
                <Link href="/services/seo-optimization" className="hover:text-white transition-colors">
                  Technical SEO Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="hover:text-white transition-colors">
                  Next.js Web Architecture
                </Link>
              </li>
              <li>
                <Link href="/seo-services-usa" className="hover:text-white transition-colors">
                  SEO Services USA
                </Link>
              </li>
              <li>
                <Link href="/web-development-uk" className="hover:text-white transition-colors">
                  Web Development UK
                </Link>
              </li>
              <li>
                <Link href="/services/backlink-building" className="hover:text-white transition-colors">
                  Digital PR &amp; Media Links
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance" className="hover:text-white transition-colors">
                  24/7 SLA Website Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Tools & Verification */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-white uppercase block font-bold">
              // VERIFICATION
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-50">
              <li>
                <Link href="/audit" className="hover:text-white transition-colors">
                  Free 20-Point SEO Audit Terminal
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Technical Clarity &amp; FAQs
                </Link>
              </li>
              <li>
                <Link href="/about-us#founders" className="hover:text-white transition-colors">
                  Leadership: Rahul Swami
                </Link>
              </li>
              <li>
                <Link href="/about-us#principles" className="hover:text-white transition-colors">
                  Our Engineering Principles
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Data Privacy &amp; Governance
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service SLA
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-white uppercase block font-bold">
              // TELEMETRY RADAR
            </span>
            <p className="text-xs text-blue-50 leading-relaxed font-normal">
              Subscribe to weekly search algorithm debriefs and headless Next.js benchmarks. Zero spam.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder:text-blue-100 text-xs focus:outline-none focus:border-white focus:bg-white/25 font-mono"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs tracking-wider transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {loading ? "TRANSMITTING..." : subscribed ? "✓ SUBSCRIBED" : "JOIN RADAR →"}
              </button>
            </form>

            <div className="pt-2 text-[11px] font-mono text-blue-100 space-y-1">
              <div>📍 Mansarovar, Jaipur, Rajasthan 302020</div>
              <div>⚡ Headless Core: Next.js 16.4.6</div>
            </div>
          </div>
        </div>

        {/* Bottom Technical Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-blue-100">
          <div>
            © 2026 Balaji Prime Media. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>[SYS_STATUS: OPTIMAL]</span>
            <span>[ISO 27001 SECURED]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
