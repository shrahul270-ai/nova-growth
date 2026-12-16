"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

export type CountryCode = "IN" | "US" | "GB" | "CA" | "AU" | "AE";

export interface CountryInfo {
  code: CountryCode;
  name: string;
  flag: string;
  currency: string;
  symbol: string;
  rateFromUSD: number;
}

export const COUNTRIES_CONFIG: Record<CountryCode, CountryInfo> = {
  IN: { code: "IN", name: "India", flag: "🇮🇳", currency: "INR", symbol: "₹", rateFromUSD: 87 },
  US: { code: "US", name: "USA", flag: "🇺🇸", currency: "USD", symbol: "$", rateFromUSD: 1 },
  GB: { code: "GB", name: "UK", flag: "🇬🇧", currency: "GBP", symbol: "£", rateFromUSD: 0.79 },
  CA: { code: "CA", name: "Canada", flag: "🇨🇦", currency: "CAD", symbol: "C$", rateFromUSD: 1.38 },
  AU: { code: "AU", name: "Australia", flag: "🇦🇺", currency: "AUD", symbol: "A$", rateFromUSD: 1.54 },
  AE: { code: "AE", name: "UAE", flag: "🇦🇪", currency: "AED", symbol: "AED ", rateFromUSD: 3.67 },
};

export interface AgencyService {
  id: string;
  name: string;
  tagline: string;
  category: "Development" | "Optimization" | "Marketing & Content" | "Support";
  priceINR: string;
  priceUSD: string;
  pricingSuffixINR: string;
  pricingSuffixUSD: string;
  numericINR: number;
  numericUSD: number;
  tat: string;
  deliverablesSummary: string;
  deliverables: string[];
  gradient: string;
  accentColor: string;
  icon3D: string;
  badge: string;
  popular?: boolean;
  countryPricing?: Partial<
    Record<
      CountryCode,
      {
        price: string;
        suffix?: string;
        inrEquivalent?: string;
      }
    >
  >;
}

interface ThreeDServiceCardProps {
  service: AgencyService;
  country: CountryCode;
  currency?: "INR" | "USD";
  index?: number;
  onBookCall: (service: AgencyService) => void;
  onViewScope: (service: AgencyService) => void;
}

export default function ThreeDServiceCard({
  service,
  country,
  onBookCall,
  onViewScope,
}: ThreeDServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const countryConfig = COUNTRIES_CONFIG[country] || COUNTRIES_CONFIG.IN;

  let displayPrice = "";
  let displaySuffix = "";
  let inrReference = "";

  if (service.countryPricing && service.countryPricing[country]) {
    const custom = service.countryPricing[country]!;
    displayPrice = custom.price;
    displaySuffix = custom.suffix || "";
    if (country !== "IN") {
      inrReference = `Approx. ${service.priceINR}`;
    }
  } else {
    if (country === "IN") {
      displayPrice = service.priceINR;
      displaySuffix = service.pricingSuffixINR;
    } else if (country === "US") {
      displayPrice = service.priceUSD;
      displaySuffix = service.pricingSuffixUSD;
    } else {
      const converted = Math.round(service.numericUSD * countryConfig.rateFromUSD);
      displayPrice = `${countryConfig.symbol}${converted.toLocaleString()}`;
      displaySuffix = service.pricingSuffixUSD;
      inrReference = `Approx. ${service.priceINR}`;
    }
  }

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    service: service.name,
    budget: `${displayPrice} (${countryConfig.name})`,
    sourcePage: "/services",
  });

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-service-id={service.id}
      data-country={country}
      className="group relative w-full h-full rounded-2xl p-6 sm:p-7 select-none flex flex-col justify-between bg-white border border-[#bfdbfe] hover:border-blue-500 shadow-sm hover:shadow-xl transition-all duration-300 font-satoshi text-[#0f172a]"
    >
      {/* Featured Ribbon */}
      {service.popular && (
        <div className="absolute top-0 right-6 -translate-y-0.5 z-20">
          <span className="bg-[#2563eb] text-white font-mono text-xs uppercase tracking-wider px-3.5 py-1 rounded-b-lg shadow-sm flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>POPULAR</span>
          </span>
        </div>
      )}

      {/* Top Header Row */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-xs bg-[#edf5fd] border border-[#bfdbfe] group-hover:border-blue-400 transition-all shrink-0">
              <span>{service.icon3D}</span>
            </div>

            <div>
              <span className="inline-block text-[11px] font-mono font-bold tracking-wider uppercase text-[#1d4ed8] bg-[#f0f7ff] px-2.5 py-0.5 rounded-md border border-blue-200">
                {service.badge}
              </span>
              <span className="block text-[11px] text-[#64748b] mt-0.5 font-mono">
                {service.category}
              </span>
            </div>
          </div>

          {/* Turnaround Time (TAT) Badge */}
          <div className="text-right">
            <span className="text-[10px] font-mono text-[#64748b] block uppercase font-bold">
              TAT
            </span>
            <span className="text-[11px] font-mono font-bold text-[#0f172a] bg-[#f8fafc] border border-slate-200 px-2 py-0.5 rounded-md inline-block mt-0.5">
              ⏱ {service.tat}
            </span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-base sm:text-lg font-bold text-[#0f172a] tracking-tight leading-snug mb-1.5 group-hover:text-blue-600 transition-colors">
          {service.name}
        </h3>
        <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-4 font-normal">
          {service.tagline}
        </p>

        {/* Deliverables Checklist */}
        <div className="border-t border-slate-100 pt-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-mono font-bold text-[#64748b] uppercase tracking-wider">
              CORE DELIVERABLES:
            </h4>
            <button
              type="button"
              onClick={() => onViewScope(service)}
              className="px-2.5 py-0.5 rounded-md bg-[#edf5fd] hover:bg-blue-100 text-[#1d4ed8] font-mono text-xs tracking-wider border border-blue-200 transition-all cursor-pointer inline-flex items-center gap-1 font-bold"
            >
              <span>FULL SCOPE</span>
              <span>→</span>
            </button>
          </div>

          <ul className="space-y-2">
            {service.deliverables.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-[#334155] font-normal leading-tight"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pricing & CTAs */}
      <div className="relative z-10 border-t border-slate-100 pt-5 mt-auto">
        {/* Price Output */}
        <div className="flex items-start justify-between gap-2 mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#2563eb] uppercase">
              <span>{countryConfig.flag}</span>
              <span>
                {countryConfig.name} ({countryConfig.currency})
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                {displayPrice}
              </span>
              {displaySuffix && (
                <span className="text-xs text-[#64748b] font-mono">
                  {displaySuffix}
                </span>
              )}
            </div>
            {inrReference && (
              <div className="inline-block mt-1 text-[11px] font-mono text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-2 py-0.5 rounded-md">
                {inrReference}
              </div>
            )}
          </div>

          <div className="text-right shrink-0">
            <span className="text-[10px] text-[#475569] bg-[#f8fafc] border border-slate-200 px-2.5 py-0.5 rounded-md font-mono uppercase font-semibold">
              Verified SLA
            </span>
          </div>
        </div>

        {/* Dedicated Hub / Service Detail Link */}
        {(() => {
          const serviceSlugMap: Record<string, string> = {
            "starter-business-web": "website-development",
            "ecommerce-website-dev": "website-development",
            "custom-web-application": "website-development",
            "flutter-mobile-app": "flutter-app-dev",
            "flutter-app-dev": "flutter-app-dev",
            "fullstack-php-dev": "full-stack-php-dev",
            "full-stack-php-dev": "full-stack-php-dev",
            "full-funnel-seo": "seo-optimization",
            "seo-optimization": "seo-optimization",
            "monthly-link-building": "backlink-building",
            "backlink-building": "backlink-building",
            "content-strategy-writing": "content-writing",
            "content-writing": "content-writing",
            "email-revenue-automation": "email-marketing",
            "email-marketing": "email-marketing",
            "annual-site-maintenance": "website-maintenance",
            "website-maintenance": "website-maintenance",
          };
          const targetSlug = serviceSlugMap[service.id] || "website-development";
          return (
            <Link
              href={`/services/${targetSlug}`}
              className="w-full mb-3 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#f0f7ff] hover:bg-blue-100 border border-blue-200 text-[#1d4ed8] font-mono text-xs font-bold tracking-wider transition-all uppercase cursor-pointer"
            >
              <span>VIEW FULL SERVICE SPECIFICATIONS</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          );
        })()}

        {/* Action CTAs */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppServiceClick({
                type: "whatsapp_click",
                service: service.name,
                budget: `${displayPrice} (${countryConfig.name})`,
                sourcePage: "/services",
              })
            }
            className="inline-flex items-center justify-center gap-1.5 bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs sm:text-sm py-2.5 px-3 rounded-xl shadow-md transition-all cursor-pointer text-center w-full"
          >
            <span>INSTANT QUOTE</span>
            <span>💬</span>
          </a>

          <button
            type="button"
            onClick={() => onBookCall(service)}
            className="inline-flex items-center justify-center gap-1.5 bg-[#edf5fd] hover:bg-blue-100 text-[#1d4ed8] font-bold text-xs sm:text-sm py-2.5 px-3 rounded-xl border border-blue-200 transition-all cursor-pointer text-center w-full"
          >
            <span>STRATEGY CALL</span>
            <span>📅</span>
          </button>
        </div>
      </div>
    </div>
  );
}
