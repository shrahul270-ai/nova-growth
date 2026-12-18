"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  HeartPulse,
  Landmark,
  ShoppingBag,
} from "lucide-react";

interface WorkRow {
  label: string;
  text: string;
}

interface IndustryBentoItem {
  num: string;
  sector: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  icon: React.ReactNode;
  workRows: WorkRow[];
  outcomePill: string;
}

const SAAS_CARD: IndustryBentoItem = {
  num: "01",
  sector: "Software, SaaS & AI",
  headline: "Websites & Search Systems That Bring Paid Demos",
  summary:
    "We design fast product websites and rank your software on Google and AI tools when buyers compare solutions.",
  image: "/images/industries/saas-ai.jpg",
  imageAlt: "Modern SaaS and AI studio display with blue data visualization curves",
  icon: <Cpu className="w-4 h-4" />,
  workRows: [
    { label: "What We Build", text: "Fast Next.js site, product pages & interactive demo flows" },
    { label: "How We Grow", text: "Rank on Google & ChatGPT for buyer comparison keywords" },
  ],
  outcomePill: "More Qualified Product Demos",
};

const ECOM_CARD: IndustryBentoItem = {
  num: "02",
  sector: "Online Stores & D2C Brands",
  headline: "Faster Storefronts & Higher Checkout Sales",
  summary:
    "We fix slow store speed, optimize product listings, and turn casual visitors into paying repeat customers.",
  image: "/images/industries/ecommerce-d2c.jpg",
  imageAlt: "Luxury minimalist e-commerce studio flat-lay with laptop and product packaging",
  icon: <ShoppingBag className="w-4 h-4" />,
  workRows: [
    { label: "What We Build", text: "Sub-second store speed & friction-free mobile checkout" },
    { label: "How We Grow", text: "Product SEO, marketplace catalog & listing optimization" },
  ],
  outcomePill: "More Daily Orders & Repeat Buyers",
};

const FINTECH_CARD: IndustryBentoItem = {
  num: "03",
  sector: "Finance, Legal & Corporate",
  headline: "High-Trust Portals & Authority Media Features",
  summary:
    "We engineer secure web platforms and publish your brand on trusted news & industry websites to build instant credibility.",
  image: "/images/industries/fintech-enterprise.jpg",
  imageAlt: "Modern glass corporate office overlooking skyline with dark workstation",
  icon: <Landmark className="w-4 h-4" />,
  workRows: [
    { label: "What We Build", text: "Security-hardened web apps, client portals & dashboards" },
    { label: "How We Grow", text: "Editorial guest features on high-authority publications" },
  ],
  outcomePill: "Enterprise Trust & Inbound Leads",
};

const CLINIC_CARD: IndustryBentoItem = {
  num: "04",
  sector: "Clinics, Healthcare & Local Brands",
  headline: "Top Google Maps Rank & Easy Appointment Booking",
  summary:
    "We help local patients and nearby customers find you first on Google Maps and book directly from their phone.",
  image: "/images/industries/healthcare-local.jpg",
  imageAlt: "Bright minimalist medical clinic reception interior with digital kiosk",
  icon: <HeartPulse className="w-4 h-4" />,
  workRows: [
    { label: "What We Build", text: "Clean mobile website with 1-tap call & booking forms" },
    { label: "How We Grow", text: "Google Maps #1 ranking & city-by-city service pages" },
  ],
  outcomePill: "Consistent Calls & Clinic Bookings",
};

export default function IndustriesShowcaseSection() {
  return (
    <section
      id="industries"
      className="relative py-16 sm:py-22 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-white via-[#fafcff] to-[#f4f8fe] border-b border-slate-100 overflow-hidden"
    >
      {/* Subtle Architectural Background Grid & Soft Ambient Glow */}
      <div
        className="absolute inset-0 bg-grid-ink-240 opacity-25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[280px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
              <Compass className="w-3.5 h-3.5" />
              <span>Clear Scope • Industry Playbooks</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight text-[#0f172a] leading-[1.12]">
              What We Build &amp; Grow for{" "}
              <span className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">
                Every Business Type
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-[14.5px] text-[#475569] leading-relaxed max-w-md font-normal lg:text-right">
            No confusing agency jargon — see clearly what we build on your site, how we bring customers, and the exact business result you get.
          </p>
        </div>

        {/* =====================================================================
            ASYMMETRIC AESTHETIC BENTO CANVAS (7+5 Top Row, 5+7 Bottom Row)
           ===================================================================== */}
        <div className="space-y-6">
          {/* ROW 1: Wide Spotlight Card (7 cols) + Vertical Storefront Card (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* CARD 01: Wide Horizontal Glass-White Card (SaaS & AI) */}
            <article className="lg:col-span-7 group rounded-[28px] bg-white border border-[#bfdbfe]/90 hover:border-[#3b82f6] shadow-[0_20px_50px_-28px_rgba(37,99,235,0.22)] hover:shadow-[0_26px_60px_-24px_rgba(37,99,235,0.3)] transition-all duration-300 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between order-2 sm:order-1">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-7 h-7 rounded-lg bg-[#edf5fd] border border-[#bfdbfe] text-[#2563eb] flex items-center justify-center">
                      {SAAS_CARD.icon}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                      {SAAS_CARD.num} • {SAAS_CARD.sector}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-[19px] font-extrabold text-[#0f172a] leading-snug mb-2 group-hover:text-[#2563eb] transition-colors">
                    {SAAS_CARD.headline}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-4">
                    {SAAS_CARD.summary}
                  </p>

                  <div className="space-y-2.5 mb-5">
                    {SAAS_CARD.workRows.map((row) => (
                      <div
                        key={row.label}
                        className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-200/80"
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563eb] block">
                          {row.label}
                        </span>
                        <span className="text-xs font-semibold text-[#0f172a]">
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Outcome: {SAAS_CARD.outcomePill}</span>
                </div>
              </div>

              <div className="sm:col-span-6 p-3 sm:p-4 flex order-1 sm:order-2">
                <div className="relative w-full min-h-[220px] sm:min-h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <Image
                    src={SAAS_CARD.image}
                    alt={SAAS_CARD.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 380px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/60 font-mono text-[10px] font-bold text-[#0f172a] shadow-xs">
                    SaaS &amp; Tech
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 02: Vertical Elevated Soft-Blue Card (Online Stores & D2C) */}
            <article className="lg:col-span-5 group rounded-[28px] bg-gradient-to-br from-[#ffffff] via-[#f8fbff] to-[#edf5fd] border border-[#bfdbfe] hover:border-[#3b82f6] shadow-[0_20px_50px_-28px_rgba(15,23,42,0.14)] hover:shadow-[0_26px_60px_-24px_rgba(37,99,235,0.26)] transition-all duration-300 overflow-hidden flex flex-col justify-between">
              <div className="p-3 sm:p-4 pb-0">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <Image
                    src={ECOM_CARD.image}
                    alt={ECOM_CARD.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/60 font-mono text-[10px] font-bold text-[#0f172a] shadow-xs">
                    E-Commerce &amp; D2C
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white border border-[#bfdbfe] text-[#2563eb] flex items-center justify-center">
                      {ECOM_CARD.icon}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                      {ECOM_CARD.num} • {ECOM_CARD.sector}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0f172a] leading-snug mb-2 group-hover:text-[#2563eb] transition-colors">
                    {ECOM_CARD.headline}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-4">
                    {ECOM_CARD.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                    {ECOM_CARD.workRows.map((row) => (
                      <div
                        key={row.label}
                        className="p-2.5 rounded-xl bg-white/90 border border-[#bfdbfe]/80"
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563eb] block">
                          {row.label}
                        </span>
                        <span className="text-[11.5px] font-semibold text-[#0f172a] leading-snug block mt-0.5">
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#bfdbfe]/60 flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Outcome: {ECOM_CARD.outcomePill}</span>
                </div>
              </div>
            </article>
          </div>

          {/* ROW 2: Luxury Dark-Navy Card (5 cols) + Wide Split White/Sky Card (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* CARD 03: Deep-Navy Architectural Card (Finance, Legal & Corporate) */}
            <article className="lg:col-span-5 group rounded-[28px] bg-gradient-to-br from-[#090d1f] via-[#0f172a] to-[#172554] text-white border border-slate-800 hover:border-blue-400/60 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.55)] transition-all duration-300 overflow-hidden flex flex-col justify-between relative">
              <div
                className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-blue-500/15 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="p-3 sm:p-4 pb-0 relative z-10">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/15">
                  <Image
                    src={FINTECH_CARD.image}
                    alt={FINTECH_CARD.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#090d1f]/80 backdrop-blur-md border border-white/20 font-mono text-[10px] font-bold text-blue-200">
                    Enterprise &amp; Finance
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 text-sky-300 flex items-center justify-center">
                      {FINTECH_CARD.icon}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      {FINTECH_CARD.num} • {FINTECH_CARD.sector}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white leading-snug mb-2">
                    {FINTECH_CARD.headline}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mb-4">
                    {FINTECH_CARD.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                    {FINTECH_CARD.workRows.map((row) => (
                      <div
                        key={row.label}
                        className="p-2.5 rounded-xl bg-white/[0.07] border border-white/10"
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300 block">
                          {row.label}
                        </span>
                        <span className="text-[11.5px] font-semibold text-white/95 leading-snug block mt-0.5">
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Outcome: {FINTECH_CARD.outcomePill}</span>
                </div>
              </div>
            </article>

            {/* CARD 04: Wide Horizontal Card (Clinics, Healthcare & Local Brands) */}
            <article className="lg:col-span-7 group rounded-[28px] bg-white border border-[#bfdbfe]/90 hover:border-[#3b82f6] shadow-[0_20px_50px_-28px_rgba(37,99,235,0.2)] hover:shadow-[0_26px_60px_-24px_rgba(37,99,235,0.28)] transition-all duration-300 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 p-3 sm:p-4 flex">
                <div className="relative w-full min-h-[220px] sm:min-h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <Image
                    src={CLINIC_CARD.image}
                    alt={CLINIC_CARD.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 380px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/60 font-mono text-[10px] font-bold text-[#0f172a] shadow-xs">
                    Clinics &amp; Local SEO
                  </div>
                </div>
              </div>

              <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-7 h-7 rounded-lg bg-[#edf5fd] border border-[#bfdbfe] text-[#2563eb] flex items-center justify-center">
                      {CLINIC_CARD.icon}
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                      {CLINIC_CARD.num} • {CLINIC_CARD.sector}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-[19px] font-extrabold text-[#0f172a] leading-snug mb-2 group-hover:text-[#2563eb] transition-colors">
                    {CLINIC_CARD.headline}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-4">
                    {CLINIC_CARD.summary}
                  </p>

                  <div className="space-y-2.5 mb-5">
                    {CLINIC_CARD.workRows.map((row) => (
                      <div
                        key={row.label}
                        className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-200/80"
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563eb] block">
                          {row.label}
                        </span>
                        <span className="text-xs font-semibold text-[#0f172a]">
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Outcome: {CLINIC_CARD.outcomePill}</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Clean Bottom Regional Strip */}
        <div className="mt-8 rounded-2xl bg-white border border-[#bfdbfe] px-6 py-4.5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] flex items-center justify-center text-[#2563eb] shrink-0 hidden sm:flex">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[#0f172a] tracking-tight">
                Active Delivery Across USA, United Kingdom &amp; India
              </div>
              <p className="text-xs text-[#475569]">
                Want to see the exact plan for your business? Talk directly with our senior team.
              </p>
            </div>
          </div>

          <Link
            href="/schedule-meeting"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-extrabold transition-all shrink-0 shadow-xs"
          >
            <span>Book Free Strategy Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
