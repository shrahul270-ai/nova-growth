"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Globe2, HeartPulse, Landmark, ShoppingBag } from "lucide-react";

interface IndustryCard {
  id: string;
  sector: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: string;
  focusTags: string[];
  icon: React.ReactNode;
}

const INDUSTRIES: IndustryCard[] = [
  {
    id: "saas-ai",
    sector: "B2B SaaS & AI Platforms",
    title: "Pipeline-Driven SaaS & AI Search Systems",
    description:
      "We build high-converting Next.js product sites, programmatic comparison pages, and AI-answer citation clusters that capture high-intent demo buyers.",
    image: "/images/industries/saas-ai.jpg",
    imageAlt: "Modern B2B SaaS and AI studio display showing clean blue data visualizations",
    badge: "GEO • AEO • Programmatic SEO",
    focusTags: ["Comparison Hubs", "AI Citation Schema", "Interactive Demos"],
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    id: "ecommerce-d2c",
    sector: "D2C & Headless E-Commerce",
    title: "Sub-Second Storefronts & Marketplace Growth",
    description:
      "From headless Next.js + Shopify builds to catalog SEO and marketplace account management, we turn slow product pages into high-margin checkout engines.",
    image: "/images/industries/ecommerce-d2c.jpg",
    imageAlt: "Luxury minimalist D2C e-commerce studio setup with laptop and product packaging",
    badge: "Headless Storefronts • Catalog Ops",
    focusTags: ["SKU Schema Clusters", "0.8s Mobile Checkout", "Marketplace SEO"],
    icon: <ShoppingBag className="w-4 h-4" />,
  },
  {
    id: "fintech-enterprise",
    sector: "Fintech, Legal & Enterprise",
    title: "Zero-Trust Web Engineering & Authority PR",
    description:
      "Strict CSP security, edge-cached speed, and editorial brand mentions across vetted DR 50–90+ business publications built for high-trust markets.",
    image: "/images/industries/fintech-enterprise.jpg",
    imageAlt: "Modern European glass corporate office with sleek dark-slate workstation",
    badge: "ISO-Grade Security • Digital PR",
    focusTags: ["Strict CSP & HSTS", "DR 50–90+ Media PR", "Edge Performance"],
    icon: <Landmark className="w-4 h-4" />,
  },
  {
    id: "healthcare-local",
    sector: "Healthcare, Clinics & Multi-Location",
    title: "Local Search Dominance & Patient Booking Flows",
    description:
      "Hyper-local map pack architecture, fast mobile appointment funnels, and medical-grade E-E-A-T authority that scale regional inquiries consistently.",
    image: "/images/industries/healthcare-local.jpg",
    imageAlt: "Bright modern minimalist medical and dental clinic interior with digital check-in",
    badge: "Local Map Pack • E-E-A-T",
    focusTags: ["Multi-City Landing Pages", "Booking UX", "Google Maps Authority"],
    icon: <HeartPulse className="w-4 h-4" />,
  },
];

export default function IndustriesShowcaseSection() {
  return (
    <section
      id="industries"
      className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100 overflow-hidden"
    >
      {/* Subtle Clean Background Grid */}
      <div
        className="absolute inset-0 bg-grid-ink-240 opacity-25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Sectors &amp; Digital Ecosystems</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-3">
            Industries We Engineer &amp;{" "}
            <span className="text-[#2563eb]">Scale Globally</span>
          </h2>

          <p className="text-[13px] sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl mx-auto font-normal">
            Purpose-built technical SEO, custom web platforms, and digital PR playbooks tailored to high-growth industries across the USA, UK, and India.
          </p>
        </div>

        {/* 2x2 Visual Photography Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {INDUSTRIES.map((item) => (
            <article
              key={item.id}
              className="group rounded-3xl bg-[#f8fafc] hover:bg-white border border-slate-200/90 hover:border-[#3b82f6] shadow-xs hover:shadow-[0_22px_50px_-22px_rgba(37,99,235,0.24)] transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Clean Framed 16:9 Studio Visual */}
              <div className="p-3 sm:p-3.5 pb-0">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1d4ed8]">
                      <span className="w-7 h-7 rounded-lg bg-[#edf5fd] border border-[#bfdbfe] flex items-center justify-center text-[#2563eb]">
                        {item.icon}
                      </span>
                      <span>{item.sector}</span>
                    </span>

                    <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 font-mono text-[10.5px] font-bold text-[#475569]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a] group-hover:text-[#2563eb] transition-colors tracking-tight leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Clean Focus Tags */}
                <div className="pt-4 border-t border-slate-200/70 flex flex-wrap gap-2">
                  {item.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-[11px] font-semibold text-[#1e293b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Bottom Regional Coverage & Strategy Strip */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#0f172a] text-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-sky-300 shrink-0 hidden sm:flex">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight">
                Serving Growth Teams Across USA, UK &amp; India
              </div>
              <p className="text-xs text-slate-300">
                Not sure which growth playbook fits your niche? Let&apos;s map out your custom roadmap.
              </p>
            </div>
          </div>

          <Link
            href="/schedule-meeting"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-blue-50 text-[#0f172a] text-xs font-extrabold transition-all shrink-0 shadow-xs"
          >
            <span>Discuss Your Industry</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
