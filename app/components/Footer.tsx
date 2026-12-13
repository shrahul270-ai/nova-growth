"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
    <footer className="relative bg-[#EAF3FA] text-[#020C21] font-satoshi border-t border-white overflow-hidden">
      {/* Main Footer Container */}
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-12">
        {/* Top Header Bar: Brand + Direct Consultation Call-to-Action */}
        <div className="pb-10 sm:pb-14 border-b border-[#CED5E0]/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3 group">
              <div className="w-9 h-9 rounded-full bg-[#0d1b30] text-white font-bold flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <span className="text-sm tracking-tighter">BP</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-[#020C21] group-hover:text-[#4A78B0] transition-colors">
                BALAJI PRIME MEDIA
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-[#4D5B77] max-w-lg leading-relaxed font-normal">
              SEO &amp; website development company based in Mansarovar, Jaipur. Helping local businesses and growing Indian brands rank on Google Search &amp; Maps with fast, mobile-first websites.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/schedule-meeting"
              className="px-6 py-3 rounded-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <span>SCHEDULE STRATEGY CALL</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/917690868932"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white/80 hover:bg-white border border-white text-[#020C21] font-bold text-xs sm:text-sm tracking-wide uppercase transition-all inline-flex items-center gap-2 cursor-pointer backdrop-blur-md shadow-sm"
            >
              <span>WHATSAPP DIRECT</span>
              <span>💬</span>
            </a>
          </div>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 py-12 sm:py-16 border-b border-[#CED5E0]/70 text-left">
          {/* Column 1: Core Navigation */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-[#4A78B0] uppercase block font-bold">
              // NAVIGATION
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4D5B77]">
              <li>
                <Link href="/" className="hover:text-[#020C21] transition-colors flex items-center justify-between">
                  <span>Home</span>
                  <span className="text-[#59627E] font-mono text-xs">01</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#020C21] transition-colors flex items-center justify-between">
                  <span>All Services</span>
                  <span className="text-[#59627E] font-mono text-xs">02</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#020C21] transition-colors flex items-center justify-between">
                  <span>Solution Blueprints</span>
                  <span className="text-[#59627E] font-mono text-xs">03</span>
                </Link>
              </li>
              <li>
                <Link href="/guest-posting" className="hover:text-[#020C21] transition-colors flex items-center justify-between">
                  <span>Editorial Digital PR</span>
                  <span className="text-[#59627E] font-mono text-xs">04</span>
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#020C21] transition-colors flex items-center justify-between">
                  <span>SEO &amp; Web Blog</span>
                  <span className="text-[#59627E] font-mono text-xs">05</span>
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#020C21] transition-colors flex items-center justify-between">
                  <span>Contact Us</span>
                  <span className="text-[#59627E] font-mono text-xs">06</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Core Services */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-[#4A78B0] uppercase block font-bold">
              // SERVICES
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4D5B77]">
              <li>
                <Link href="/seo-services-jaipur" className="hover:text-[#020C21] transition-colors font-semibold text-[#020C21]">
                  SEO Services Jaipur
                </Link>
              </li>
              <li>
                <Link href="/website-development-jaipur" className="hover:text-[#020C21] transition-colors font-semibold text-[#020C21]">
                  Website Development Jaipur
                </Link>
              </li>
              <li>
                <Link href="/services/seo-optimization" className="hover:text-[#020C21] transition-colors">
                  Technical SEO Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="hover:text-[#020C21] transition-colors">
                  Next.js Web Architecture
                </Link>
              </li>
              <li>
                <Link href="/services/backlink-building" className="hover:text-[#020C21] transition-colors">
                  Digital PR &amp; Media Outreach
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance" className="hover:text-[#020C21] transition-colors">
                  Website Maintenance &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/seo-services-usa" className="hover:text-[#020C21] transition-colors">
                  SEO Services USA (Remote)
                </Link>
              </li>
              <li>
                <Link href="/web-development-uk" className="hover:text-[#020C21] transition-colors">
                  Web Development UK (Remote)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Tools & Verification */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-[#4A78B0] uppercase block font-bold">
              // COMPANY &amp; TOOLS
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4D5B77]">
              <li>
                <Link href="/audit" className="hover:text-[#020C21] transition-colors">
                  Free Website SEO Audit Tool
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#020C21] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/about-us#founders" className="hover:text-[#020C21] transition-colors">
                  Leadership: Aarav Mehta
                </Link>
              </li>
              <li>
                <Link href="/about-us#principles" className="hover:text-[#020C21] transition-colors">
                  Our Core Principles
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#020C21] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#020C21] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact */}
          <div className="space-y-4">
            <span className="font-mono text-xs tracking-widest text-[#4A78B0] uppercase block font-bold">
              // UPDATES &amp; OFFICE
            </span>
            <p className="text-xs text-[#4D5B77] leading-relaxed font-normal">
              Subscribe for practical Jaipur SEO checklists and website speed tips. Zero spam.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.in"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/85 border border-white text-[#020C21] placeholder:text-[#59627E] text-xs focus:outline-none focus:border-[#4A78B0] focus:bg-white font-mono shadow-2xs"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-xs tracking-wider transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {loading ? "SUBSCRIBING..." : subscribed ? "✓ SUBSCRIBED" : "SUBSCRIBE →"}
              </button>
            </form>

            <div className="pt-2 text-[11px] font-mono text-[#4D5B77] space-y-1">
              <div>📍 Mansarovar, Jaipur, Rajasthan 302020</div>
              <div>📞 +91 76908 68932</div>
              <div>🕘 Mon–Sat: 9:00 AM – 8:00 PM IST</div>
            </div>
          </div>
        </div>

        {/* Bottom Technical Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#4D5B77]">
          <div>
            © 2026 Balaji Prime Media. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>MANSAROVAR, JAIPUR</span>
            <span>WHITE-HAT SEO &amp; WEB DEV</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
