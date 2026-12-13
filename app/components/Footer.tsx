"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, Zap } from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/balajiprimemedia",
    external: true,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/balajiprimemedia",
    external: true,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/917690868932",
    external: true,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.86 9.86 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.14.15-.29.31-.13.6.17.29.75 1.24 1.61 2 1.11.99 2.04 1.3 2.33 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/balajiprimemedia",
    external: true,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/balajiprimemedia",
    external: true,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.94 4.66a1.5 1.5 0 0 0-1.56-.21L2.98 11.4a1.4 1.4 0 0 0 .06 2.62l4.38 1.47 1.67 5.26a1.1 1.1 0 0 0 1.85.44l2.43-2.42 4.53 3.33a1.4 1.4 0 0 0 2.2-.84l2.36-15.2a1.5 1.5 0 0 0-.52-1.4zm-4.18 3.6-7.75 6.95-.3 3.25-1.26-3.95 9.31-6.25z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:support@balajiprimemedia.in",
    external: false,
    icon: <Mail className="w-4 h-4" aria-hidden="true" />,
  },
];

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
                  Leadership: Aarav Mehta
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

            {/* Social Media & Direct Channels */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/15 hover:bg-white/30 border border-white/30 text-white text-[11px] font-medium transition-all backdrop-blur-md shadow-xs hover:-translate-y-0.5"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              ))}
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
