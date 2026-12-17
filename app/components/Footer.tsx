"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  X,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

const OFFICE_ADDRESS =
  "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar, Jaipur, Rajasthan 302029";
const GOOGLE_MAPS_LIVE_URL =
  "https://www.google.com/maps/search/?api=1&query=26.810688,75.806609";
const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=26.810688,75.806609";
const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=26.810688,75.806609&t=&z=17&ie=UTF8&iwloc=&output=embed";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/balajiprimemedia",
    external: true,
    bgClass: "bg-[#1877F2] hover:bg-[#1465d8] text-white",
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
    bgClass: "bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 text-white",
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
    bgClass: "bg-[#25D366] hover:bg-[#1ebe5b] text-white",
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
    bgClass: "bg-[#0A66C2] hover:bg-[#0855a3] text-white",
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
    bgClass: "bg-[#229ED9] hover:bg-[#1b8abf] text-white",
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
    bgClass: "bg-[#EA4335] hover:bg-[#d3382b] text-white",
    icon: <Mail className="w-4 h-4" aria-hidden="true" />,
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    if (!mapOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMapOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mapOpen]);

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
    <>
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
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/80 bg-[#090d1f] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <img
                  src="/images/logo-symbol.png"
                  alt="Balaji Prime Media Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-blue-100 transition-colors drop-shadow-sm">
                BALAJI PRIME MEDIA
              </span>
            </Link>
            <p className="text-xs sm:text-[13px] text-blue-50 max-w-lg leading-relaxed font-normal drop-shadow-xs">
              Balaji Prime Media — Global SEO agency &amp; Next.js web development firm delivering Technical &amp; Semantic SEO, White-Hat Digital PR, Guest Posting DR 50–90+, Local SEO, SEO Services USA, and Web Development UK.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/schedule-meeting"
              className="px-5 py-2.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs tracking-wide uppercase transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2 cursor-pointer"
            >
              <span>SCHEDULE STRATEGY CALL</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppEnquiryUrl({
                service: "Digital Growth Inquiry (Footer)",
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppServiceClick({
                  type: "whatsapp_click",
                  service: "Digital Growth Inquiry (Footer)",
                })
              }
              className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-bold text-xs tracking-wide uppercase transition-all inline-flex items-center gap-2 cursor-pointer backdrop-blur-md shadow-sm"
            >
              <span>WHATSAPP DIRECT</span>
              <span>💬</span>
            </a>
          </div>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 py-10 sm:py-12 border-b border-white/20 text-left">
          
          {/* Column 1: Core Navigation */}
          <div className="space-y-3">
            <span className="text-xs sm:text-[13px] font-bold text-white uppercase tracking-wider block">
              Agency Navigation
            </span>
            <ul className="space-y-2 text-xs sm:text-[13px] text-blue-50">
              <li>
                <Link href="/" className="hover:text-white transition-colors block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors block">
                  SEO &amp; Web Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors block">
                  Client Case Studies
                </Link>
              </li>
              <li>
                <Link href="/guest-posting" className="hover:text-white transition-colors block">
                  Digital PR &amp; Guest Posting
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors block">
                  SEO Insights Blog
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white transition-colors block">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Core Website Services */}
          <div className="space-y-3">
            <span className="text-xs sm:text-[13px] font-bold text-white uppercase tracking-wider block">
              Our SEO &amp; Web Services
            </span>
            <ul className="space-y-2 text-xs sm:text-[13px] text-blue-50">
              <li>
                <Link href="/services/seo-optimization" className="hover:text-white transition-colors">
                  Technical &amp; Semantic SEO
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="hover:text-white transition-colors">
                  Next.js Web Development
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
                  Editorial Backlinks &amp; Outreach
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance" className="hover:text-white transition-colors">
                  24/7 Website Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: How We Work & Resources */}
          <div className="space-y-3">
            <span className="text-xs sm:text-[13px] font-bold text-white uppercase tracking-wider block">
              How We Work &amp; Legal
            </span>
            <ul className="space-y-2 text-xs sm:text-[13px] text-blue-50">
              <li>
                <Link href="/audit" className="hover:text-white transition-colors">
                  Free Instant Website SEO Audit
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Balaji Prime Media
                </Link>
              </li>
              <li>
                <Link href="/help-center" className="hover:text-white transition-colors">
                  Help &amp; Support Center
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/sitemap" rel="nofollow" className="hover:text-white transition-colors">
                  HTML Website Sitemap
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" rel="nofollow" className="hover:text-white transition-colors">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location, How We Work & Connect */}
          <div className="space-y-3">
            <span className="text-xs sm:text-[13px] font-bold text-white uppercase tracking-wider block">
              Visit &amp; Connect
            </span>
            <p className="text-xs text-blue-50 leading-relaxed font-normal">
              We audit your site, fix technical &amp; Core Web Vitals bottlenecks, publish white-hat DR 50–90+ editorial backlinks, and deliver transparent monthly SEO &amp; web growth reports.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder:text-blue-100 text-xs focus:outline-none focus:border-white focus:bg-white/25"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs tracking-wide transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {loading ? "Subscribing..." : subscribed ? "✓ Subscribed" : "Subscribe for SEO Insights →"}
              </button>
            </form>

            <div className="pt-1 text-xs text-blue-50 space-y-2 leading-relaxed">
              <button
                type="button"
                onClick={() => setMapOpen(true)}
                aria-label="Open live office location map"
                title="Click to open live map"
                className="group w-full flex items-start gap-2 text-left hover:text-white transition-colors cursor-pointer rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 p-2.5 backdrop-blur-xs"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-white group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <span className="block leading-relaxed">{OFFICE_ADDRESS}</span>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-white/95 underline underline-offset-2">
                    <span>Open Live Map</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
              <div className="flex items-center gap-2 text-blue-100">
                <Phone className="w-3.5 h-3.5 shrink-0 text-white" />
                <a href="tel:+919829000000" className="hover:text-white">+91 98290 00000</a>
              </div>
            </div>

            {/* Social Media Channels - Single Horizontal Row with Authentic Brand Colors */}
            <div className="pt-2 flex items-center gap-2 flex-wrap">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ring-2 ring-white/85 shadow-md transition-transform hover:-translate-y-0.5 hover:scale-105 ${item.bgClass}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 Balaji Prime Media. All rights reserved.</span>
            <span className="text-blue-200/70">|</span>
            <Link href="/sitemap" rel="nofollow" className="hover:text-white underline underline-offset-2 transition-colors">
              Sitemap
            </Link>
            <span className="text-blue-200/70">|</span>
            <a href="/sitemap.xml" rel="nofollow" className="hover:text-white underline underline-offset-2 transition-colors">
              XML Sitemap
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-blue-50">
            <span>Technical SEO • Digital PR • Next.js Web Development</span>
          </div>
        </div>
      </div>
    </footer>

    {/* Live Interactive Office Map Modal */}
    {mapOpen && (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Balaji Prime Media Live Office Map"
        onClick={() => setMapOpen(false)}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 font-satoshi"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-[#0f172a]"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#0284c7] text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-extrabold tracking-tight truncate">
                  Balaji Prime Media — Live Location
                </h3>
                <p className="text-[11px] text-blue-100 font-mono truncate">
                  RR64+7JH • Pratap Nagar, Jaipur
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMapOpen(false)}
              aria-label="Close live map"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live Google Maps Embed */}
          <div className="relative w-full h-[320px] sm:h-[380px] bg-slate-100">
            <iframe
              title="Balaji Prime Media Office Live Map"
              src={GOOGLE_MAPS_EMBED_URL}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Address & Direct Google Maps Actions */}
          <div className="p-4 sm:p-5 bg-[#f8fafc] border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#475569] leading-relaxed">
              <span className="font-bold text-[#0f172a] block mb-0.5">Office Address:</span>
              {OFFICE_ADDRESS}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={GOOGLE_MAPS_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-[#0f172a] font-bold text-xs transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#2563eb]" />
                <span>Open Google Maps</span>
              </a>
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs transition-colors shadow-sm"
              >
                <Navigation className="w-3.5 h-3.5 text-sky-400" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
