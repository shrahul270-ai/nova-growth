"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Globe2,
  MessageSquare,
  Sparkles,
} from "lucide-react";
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
  onSelectCountry?: (country: CountryCode) => void;
  forceShowPrice?: boolean;
  currency?: "INR" | "USD";
  index?: number;
  onBookCall: (service: AgencyService) => void;
  onViewScope: (service: AgencyService) => void;
}

const SERVICE_SLUG_MAP: Record<string, string> = {
  "basic-website-portfolio": "website-development",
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
      inrReference = `Approx. ${service.priceINR}`;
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
  country,
  onSelectCountry,
  forceShowPrice = false,
  onBookCall,
  onViewScope,
}: ThreeDServiceCardProps) {
  const [priceVisible, setPriceVisible] = useState(false);
  const [localCountry, setLocalCountry] = useState<CountryCode | null>(null);

  const activeCountry = localCountry || country;
  const isPriceShown = forceShowPrice || priceVisible;

  const { countryConfig, displayPrice, displaySuffix, inrReference } =
    getServicePricingForCountry(service, activeCountry);

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    service: service.name,
    budget: isPriceShown ? `${displayPrice} (${countryConfig.name})` : "Custom Quote Request",
    sourcePage: "/services",
  });

  const targetSlug = SERVICE_SLUG_MAP[service.id] || "website-development";
  const topDeliverables = service.deliverables.slice(0, 3);
  const remainingCount = Math.max(0, service.deliverables.length - 3);

  return (
    <article
      data-service-id={service.id}
      data-country={activeCountry}
      className="group relative w-full h-full rounded-[24px] overflow-hidden bg-white border border-slate-200/90 hover:border-blue-400/90 shadow-[0_12px_36px_-22px_rgba(15,23,42,0.18)] hover:shadow-[0_24px_54px_-18px_rgba(37,99,235,0.24)] transition-all duration-300 flex flex-col justify-between font-satoshi text-[#0f172a]"
    >
      {/* Subtle Top Brand Accent Bar */}
      <div
        className="h-1.5 w-full shrink-0"
        style={{ background: service.gradient }}
        aria-hidden="true"
      />

      {/* Popular Ribbon */}
      {service.popular && (
        <div className="absolute top-4 right-4 z-20">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2563eb] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3 h-3" />
            <span>Popular</span>
          </span>
        </div>
      )}

      {/* Main Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          {/* Card Header: Icon + Badge + TAT */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-xs border border-slate-200/80 bg-[#f8fafc] group-hover:scale-105 transition-transform shrink-0"
                style={{ boxShadow: `0 8px 20px -12px ${service.accentColor}` }}
              >
                <span>{service.icon3D}</span>
              </div>
              <div className="min-w-0">
                <span className="inline-block text-[10px] font-mono font-bold tracking-wider uppercase text-[#1d4ed8] bg-[#edf5fd] px-2.5 py-0.5 rounded-full border border-[#bfdbfe]">
                  {service.badge}
                </span>
                <span className="block text-[11px] text-[#64748b] mt-1 font-medium truncate">
                  {service.category}
                </span>
              </div>
            </div>

            {!service.popular && (
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold text-[#475569] bg-[#f8fafc] border border-slate-200 px-2.5 py-1 rounded-lg shrink-0">
                <Clock className="w-3 h-3 text-[#2563eb]" />
                <span>{service.tat}</span>
              </span>
            )}
          </div>

          {service.popular && (
            <div className="mb-2">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold text-[#475569] bg-[#f8fafc] border border-slate-200 px-2.5 py-0.5 rounded-lg">
                <Clock className="w-3 h-3 text-[#2563eb]" />
                <span>Delivery: {service.tat}</span>
              </span>
            </div>
          )}

          {/* Title & Concise Overview */}
          <h3 className="text-[17px] sm:text-lg font-extrabold text-[#0f172a] tracking-tight leading-snug mb-2 group-hover:text-[#1d4ed8] transition-colors">
            {service.name}
          </h3>
          <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed font-normal">
            {service.tagline}
          </p>

          {/* Key Service Details (Clean 3-item summary) */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[10.5px] font-mono font-bold text-[#64748b] uppercase tracking-wider">
                What&apos;s Included
              </span>
              <button
                type="button"
                onClick={() => onViewScope(service)}
                className="text-[11px] font-bold text-[#2563eb] hover:text-[#1d4ed8] hover:underline cursor-pointer inline-flex items-center gap-1"
              >
                <span>Full Scope</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <ul className="space-y-2">
              {topDeliverables.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-[#334155] leading-snug"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {remainingCount > 0 && (
              <button
                type="button"
                onClick={() => onViewScope(service)}
                className="mt-2.5 text-[11px] font-semibold text-slate-500 hover:text-[#1d4ed8] transition-colors cursor-pointer"
              >
                + {remainingCount} more deliverable{remainingCount > 1 ? "s" : ""} in full scope →
              </button>
            )}
          </div>
        </div>

        {/* Bottom Interactive Section: On-Demand Pricing + Clean CTAs */}
        <div className="pt-4 border-t border-slate-100 space-y-3 mt-auto">
          {!isPriceShown ? (
            /* Default State: Pricing hidden until client wants to see it */
            <button
              type="button"
              onClick={() => setPriceVisible(true)}
              className="w-full py-2.5 px-3.5 rounded-xl bg-[#f8fafc] hover:bg-[#edf5fd] border border-dashed border-[#93c5fd] hover:border-[#2563eb] text-[#1d4ed8] font-bold text-xs transition-all flex items-center justify-between gap-2 cursor-pointer group/price"
            >
              <span className="inline-flex items-center gap-2">
                <Eye className="w-3.5 h-3.5 text-[#2563eb]" />
                <span>View Service Price</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-[#64748b] group-hover/price:text-[#1d4ed8]">
                <Globe2 className="w-3 h-3" />
                <span>{countryConfig.flag} {countryConfig.currency}</span>
              </span>
            </button>
          ) : (
            /* Revealed State: Client clicked to inspect pricing */
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#f8fbff] to-[#edf5fd] border border-[#bfdbfe] space-y-2.5 animate-fadeIn">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10.5px] font-mono font-bold text-[#2563eb] uppercase flex items-center gap-1">
                    <span>{countryConfig.flag}</span>
                    <span>
                      {countryConfig.name} ({countryConfig.currency})
                    </span>
                  </span>
                  <div className="flex flex-wrap items-baseline gap-1.5 mt-0.5">
                    <span className="text-lg sm:text-xl font-black text-[#0f172a] tracking-tight">
                      {displayPrice}
                    </span>
                    {displaySuffix && (
                      <span className="text-[11px] text-[#64748b] font-mono">
                        {displaySuffix}
                      </span>
                    )}
                  </div>
                  {inrReference && (
                    <span className="text-[10.5px] font-mono text-[#1d4ed8] block mt-0.5">
                      {inrReference}
                    </span>
                  )}
                </div>

                {!forceShowPrice && (
                  <button
                    type="button"
                    onClick={() => {
                      setPriceVisible(false);
                      setLocalCountry(null);
                    }}
                    title="Hide price"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-500 cursor-pointer shrink-0"
                  >
                    <EyeOff className="w-3 h-3" />
                    <span>Hide</span>
                  </button>
                )}
              </div>

              {/* Compact Country Switcher inside Revealed Price Box */}
              <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-blue-200/70">
                {(Object.values(COUNTRIES_CONFIG) as typeof COUNTRIES_CONFIG[CountryCode][]).map(
                  (c) => {
                    const active = activeCountry === c.code;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setLocalCountry(c.code);
                          onSelectCountry?.(c.code);
                        }}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#2563eb] text-white"
                            : "bg-white/90 text-[#475569] hover:text-[#1d4ed8] border border-blue-100"
                        }`}
                      >
                        {c.flag} {c.currency}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onBookCall(service)}
              className="inline-flex items-center justify-center gap-1.5 bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-sm transition-all cursor-pointer w-full"
            >
              <span>Book Strategy Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppServiceClick({
                  type: "whatsapp_click",
                  service: service.name,
                  budget: isPriceShown ? `${displayPrice} (${countryConfig.name})` : "Custom Quote",
                  sourcePage: "/services",
                })
              }
              className="inline-flex items-center justify-center gap-1.5 bg-[#edf5fd] hover:bg-blue-100 text-[#1d4ed8] font-bold text-xs py-2.5 px-3 rounded-xl border border-[#bfdbfe] transition-all cursor-pointer w-full"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Get Custom Quote</span>
            </a>
          </div>

          <Link
            href={`/services/${targetSlug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#64748b] hover:text-[#1d4ed8] transition-colors pt-1"
          >
            <span>Explore Full Service Details</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
