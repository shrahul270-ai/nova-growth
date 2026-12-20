"use client";

import React from "react";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";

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
  onSelectCountry?: (country: CountryCode) => void;
  forceShowPrice?: boolean;
  currency?: "INR" | "USD";
  index?: number;
  onBookCall: (service: AgencyService) => void;
  onViewScope: (service: AgencyService) => void;
}

export function getServicePricingForCountry(service: AgencyService, country: CountryCode) {
  const countryConfig = COUNTRIES_CONFIG[country] || COUNTRIES_CONFIG.IN;
  let displayPrice = "";
  let displaySuffix = "";
  let inrReference = "";

  if (service.countryPricing && service.countryPricing[country]) {
    const custom = service.countryPricing[country]!;
    displayPrice = custom.price;
    displaySuffix = custom.suffix || "";
    if (country !== "IN") {
      inrReference = custom.inrEquivalent || `Approx. ${service.priceINR}`;
    }
  } else if (country === "IN") {
    displayPrice = service.priceINR;
    displaySuffix = service.pricingSuffixINR;
  } else if (country === "US") {
    displayPrice = service.priceUSD;
    displaySuffix = service.pricingSuffixUSD;
    inrReference = `Approx. ${service.priceINR}`;
  } else {
    const converted = Math.round(service.numericUSD * countryConfig.rateFromUSD);
    displayPrice = `${countryConfig.symbol}${converted.toLocaleString()}`;
    displaySuffix = service.pricingSuffixUSD;
    inrReference = `Approx. ${service.priceINR}`;
  }

  return { countryConfig, displayPrice, displaySuffix, inrReference };
}

export default function ThreeDServiceCard({
  service,
  onViewScope,
}: ThreeDServiceCardProps) {
  return (
    <article
      data-service-id={service.id}
      className="group relative w-full h-full rounded-[24px] overflow-hidden bg-white/45 hover:bg-white/65 backdrop-blur-xl border border-white/80 hover:border-blue-300/90 ring-1 ring-slate-200/60 hover:ring-blue-400/50 shadow-[0_14px_40px_-20px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_24px_56px_-18px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 flex flex-col justify-between font-satoshi text-[#0f172a]"
    >
      {/* Subtle translucent sheen / accent glow inside card */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-20 group-hover:opacity-35 blur-3xl transition-opacity duration-500"
        style={{ background: service.accentColor }}
        aria-hidden="true"
      />

      {/* Subtle Top Brand Accent Bar */}
      <div
        className="h-1 w-full shrink-0 opacity-85"
        style={{ background: service.gradient }}
        aria-hidden="true"
      />

      {/* Popular Ribbon */}
      {service.popular && (
        <div className="absolute top-4 right-4 z-20">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2563eb]/90 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-sm border border-white/40">
            <Sparkles className="w-3 h-3" />
            <span>Popular</span>
          </span>
        </div>
      )}

      {/* Minimal Glass Card Content */}
      <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          {/* Card Header: Icon + Badge + Category */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl bg-white/65 backdrop-blur-md border border-white/90 ring-1 ring-slate-200/50 group-hover:scale-105 transition-transform shrink-0"
                style={{ boxShadow: `0 10px 22px -12px ${service.accentColor}` }}
              >
                <span>{service.icon3D}</span>
              </div>
              <div className="min-w-0">
                <span className="inline-block text-[10px] font-mono font-bold tracking-wider uppercase text-[#1d4ed8] bg-[#edf5fd]/80 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-[#bfdbfe]/80">
                  {service.badge}
                </span>
                <span className="block text-[11px] text-[#475569] mt-1 font-medium truncate">
                  {service.category}
                </span>
              </div>
            </div>

            {!service.popular && (
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold text-[#334155] bg-white/60 backdrop-blur-sm border border-white/80 ring-1 ring-slate-200/60 px-2.5 py-1 rounded-lg shrink-0">
                <Clock className="w-3 h-3 text-[#2563eb]" />
                <span>{service.tat}</span>
              </span>
            )}
          </div>

          {service.popular && (
            <div className="mb-2.5">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold text-[#334155] bg-white/60 backdrop-blur-sm border border-white/80 ring-1 ring-slate-200/60 px-2.5 py-0.5 rounded-lg">
                <Clock className="w-3 h-3 text-[#2563eb]" />
                <span>{service.tat}</span>
              </span>
            </div>
          )}

          {/* Title & Concise Overview */}
          <h3 className="text-[17px] sm:text-lg font-extrabold text-[#0f172a] tracking-tight leading-snug mb-2 group-hover:text-[#1d4ed8] transition-colors">
            {service.name}
          </h3>
          <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed font-normal line-clamp-2">
            {service.tagline}
          </p>
        </div>

        {/* Single Clean Button — Always Opens Popup Modal */}
        <div className="pt-4 border-t border-slate-200/60 mt-auto">
          <button
            type="button"
            onClick={() => onViewScope(service)}
            className="w-full inline-flex items-center justify-center gap-1.5 bg-white/60 hover:bg-[#0f172a] text-[#0f172a] hover:text-white border border-slate-200/80 hover:border-[#0f172a] backdrop-blur-md font-bold text-xs sm:text-[13px] py-2.5 px-4 rounded-xl shadow-xs transition-all duration-250 cursor-pointer"
          >
            <span>Explore Full Service Details</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
