"use client";

import React, { useState } from "react";
import Link from "next/link";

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
  currency?: "INR" | "USD" | string;
  country?: CountryCode;
  onBookCall: (service: AgencyService) => void;
  onViewScope: (service: AgencyService) => void;
  index?: number;
}

export default function ThreeDServiceCard({
  service,
  currency = "USD",
  country = "US",
  onBookCall,
  onViewScope,
  index = 0,
}: ThreeDServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const countryConfig = COUNTRIES_CONFIG[country] || COUNTRIES_CONFIG.US;
  const customPricing = service.countryPricing?.[country];

  let displayPrice = "";
  let displaySuffix = "";
  let inrReference = customPricing?.inrEquivalent;

  if (customPricing?.price) {
    displayPrice = customPricing.price;
    displaySuffix = customPricing.suffix || service.pricingSuffixUSD;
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

  const whatsappMessage = encodeURIComponent(
    `Hi Balaji Prime Media, I am interested in ${service.name} (${displayPrice} ${countryConfig.name}).`
  );
  const whatsappUrl = `https://wa.me/917690868932?text=${whatsappMessage}`;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-service-id={service.id}
      data-country={country}
      className="group relative w-full h-full rounded-2xl p-6 sm:p-7 select-none flex flex-col justify-between bg-white border border-[#bfdbfe] hover:border-[#3b82f6] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 font-satoshi"
    >
      {/* Featured Ribbon */}
      {service.popular && (
        <div className="absolute top-0 right-6 -translate-y-0.5 z-20">
          <span className="bg-[#172554] text-white font-bebas text-xs uppercase tracking-[0.18em] px-3.5 py-1 rounded-b-lg shadow-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5b9bd5] animate-pulse" />
            <span>POPULAR</span>
          </span>
        </div>
      )}

      {/* Top Header Row */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shadow-xs bg-[#f0f7ff] border border-[#bfdbfe] group-hover:border-[#3b82f6] group-hover:scale-105 transition-all shrink-0">
              <span>{service.icon3D}</span>
            </div>

            <div>
              <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[#1d4ed8] bg-[#edf5fd] px-2.5 py-0.5 rounded-full border border-[#bfdbfe]">
                {service.badge}
              </span>
              <span className="block text-[11px] text-[#64748b] mt-0.5 font-mono">
                {service.category}
              </span>
            </div>
          </div>

          {/* Turnaround Time (TAT) Badge */}
          <div className="text-right">
            <span className="text-[10px] font-mono text-[#64748b] block uppercase">
              TAT
            </span>
            <span className="text-[11px] font-mono font-bold text-[#172554] bg-[#f0f7ff] border border-[#bfdbfe] px-2 py-0.5 rounded-md inline-block mt-0.5">
              ⏱ {service.tat}
            </span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 className="font-bebas text-xl sm:text-2xl text-[#172554] tracking-[0.1em] uppercase leading-tight mb-2 group-hover:text-[#3b82f6] transition-colors">
          {service.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5 font-normal">
          {service.tagline}
        </p>

        {/* Deliverables Checklist */}
        <div className="border-t border-[#e2e8f0] pt-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-xs tracking-[0.14em] text-[#64748b] uppercase">
              CORE DELIVERABLES:
            </h4>
            <button
              type="button"
              onClick={() => onViewScope(service)}
              className="px-2.5 py-0.5 rounded-full bg-[#f0f7ff] hover:bg-[#172554] text-[#172554] hover:text-white font-bold text-xs tracking-[0.12em] border border-[#bfdbfe] transition-all cursor-pointer inline-flex items-center gap-1 uppercase"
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
                <span className="text-[#3b82f6] font-bold shrink-0 mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pricing & CTAs */}
      <div className="relative z-10 border-t border-[#e2e8f0] pt-5 mt-auto">
        {/* Price Output */}
        <div className="flex items-start justify-between gap-2 mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#3b82f6] uppercase">
              <span>{countryConfig.flag}</span>
              <span>
                {countryConfig.name} ({countryConfig.currency})
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="font-bebas text-2xl sm:text-3xl text-[#172554] tracking-[0.08em]">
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
            <span className="text-[10px] text-[#172554] bg-[#f0f7ff] border border-[#bfdbfe] px-2.5 py-0.5 rounded-full font-mono uppercase font-semibold">
              Verified Escrow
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
              className="w-full mb-3 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-full bg-[#f0f7ff] hover:bg-[#e0f2fe] border border-[#bfdbfe] text-[#172554] font-bold text-xs tracking-wider transition-all uppercase"
            >
              <span>VIEW FULL SERVICE SPECIFICATIONS &amp; SCOPE</span>
              <span>→</span>
            </Link>
          );
        })()}

        {/* Action CTAs */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2.5">
          {/* Primary CTA: WhatsApp Quote */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#172554] hover:bg-[#1e3a8a] text-white font-bold text-xs tracking-wider py-2.5 px-3 rounded-full shadow-sm transition-all cursor-pointer text-center w-full uppercase"
          >
            <span>INSTANT QUOTE</span>
            <span>💬</span>
          </a>

          {/* Secondary CTA: Book Strategy Call Modal */}
          <button
            type="button"
            onClick={() => onBookCall(service)}
            className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#f0f7ff] text-[#172554] font-bold text-xs tracking-wider py-2.5 px-3 rounded-full border border-[#bfdbfe] transition-all cursor-pointer text-center w-full uppercase"
          >
            <span>STRATEGY CALL</span>
            <span>📅</span>
          </button>
        </div>
      </div>
    </div>
  );
}
