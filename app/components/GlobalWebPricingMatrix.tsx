"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  Scale,
  Rocket,
  Wrench,
  Target,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

interface GlobalWebPricingMatrixProps {
  onOpenConsultation?: (plan?: string) => void;
}

export default function GlobalWebPricingMatrix({
  onOpenConsultation,
}: GlobalWebPricingMatrixProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>("All");

  const pricingData = [
    {
      country: "India",
      flag: "🇮🇳",
      basicWebsite: "₹5,000 – ₹15,000",
      ecommerceWebsite: "₹20,000 – ₹80,000",
      hourlyFee: "₹500 – ₹2,000",
      popular: false,
    },
    {
      country: "USA",
      flag: "🇺🇸",
      basicWebsite: "₹40,000 – ₹1,00,000",
      ecommerceWebsite: "₹1.5 Lakh – ₹5 Lakh",
      hourlyFee: "₹2,000 – ₹8,500",
      popular: true,
    },
    {
      country: "UK",
      flag: "🇬🇧",
      basicWebsite: "₹35,000 – ₹90,000",
      ecommerceWebsite: "₹1.2 Lakh – ₹4 Lakh",
      hourlyFee: "₹2,000 – ₹7,500",
      popular: true,
    },
    {
      country: "Canada",
      flag: "🇨🇦",
      basicWebsite: "₹35,000 – ₹85,000",
      ecommerceWebsite: "₹1 Lakh – ₹4 Lakh",
      hourlyFee: "₹1,800 – ₹6,500",
      popular: false,
    },
    {
      country: "Australia",
      flag: "🇦🇺",
      basicWebsite: "₹40,000 – ₹1,00,000",
      ecommerceWebsite: "₹1.5 Lakh – ₹5 Lakh",
      hourlyFee: "₹2,000 – ₹8,000",
      popular: false,
    },
    {
      country: "UAE",
      flag: "🇦🇪",
      basicWebsite: "₹25,000 – ₹75,000",
      ecommerceWebsite: "₹80,000 – ₹3 Lakh",
      hourlyFee: "₹1,500 – ₹5,000",
      popular: false,
    },
  ];

  const quickComparison = [
    { country: "India", flag: "🇮🇳", avgWebsite: "₹5k – ₹15k", avgEcommerce: "₹20k – ₹80k" },
    { country: "USA", flag: "🇺🇸", avgWebsite: "₹40k – ₹1L", avgEcommerce: "₹1.5L – ₹5L" },
    { country: "UK", flag: "🇬🇧", avgWebsite: "₹35k – ₹90k", avgEcommerce: "₹1.2L – ₹4L" },
    { country: "Canada", flag: "🇨🇦", avgWebsite: "₹35k – ₹85k", avgEcommerce: "₹1L – ₹4L" },
    { country: "Australia", flag: "🇦🇺", avgWebsite: "₹40k – ₹1L", avgEcommerce: "₹1.5L – ₹5L" },
    { country: "UAE", flag: "🇦🇪", avgWebsite: "₹25k – ₹75k", avgEcommerce: "₹80k – ₹3L" },
  ];

  const developmentTypes = [
    "Basic Website (Business / Portfolio)",
    "Login / Registration System",
    "Student Management System",
    "E-commerce Website",
    "Complete Business Software",
    "Custom Web Application",
  ];

  const keyPoints = [
    "India offers the most cost-effective full-stack PHP engineering tier globally.",
    "International clients receive scalable enterprise architecture at competitive agency rates.",
    "Project pricing adjusts by custom APIs, security hardening, and UI/UX complexity.",
    "Dedicated ongoing maintenance, monitoring, and SLA support are billed separately.",
  ];

  const tipsForDevelopers = [
    "Built on modern PHP 8+ JIT & Laravel MVC architecture.",
    "Clean responsive Tailwind & Blade UI/UX design systems.",
    "Strict SQL injection defense, CSRF tokens & speed tuning.",
    "Guaranteed milestone-based on-time delivery & SLA support.",
  ];

  const goals = [
    "Engineering scalable PHP web applications for domestic Indian enterprises.",
    "Delivering enterprise backend systems for USA, UK, Canada & UAE brands.",
    "Scaling global outsourcing partnerships with sub-second edge standards.",
  ];

  const filteredPricing =
    selectedCountry === "All"
      ? pricingData
      : pricingData.filter((item) => item.country === selectedCountry);

  return (
    <section className="relative py-16 sm:py-24 px-6 sm:px-12 z-10 font-satoshi">
      <div className="max-w-[1320px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6EDF6] border border-[#DDE4EE] font-mono text-xs uppercase tracking-[0.2em] text-[#4A78B0] mb-3">
            <Globe className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>// GLOBAL MARKET COMPARISON &amp; SCOPE</span>
          </div>

          <h2 className="font-bebas text-3xl sm:text-5xl md:text-6xl tracking-[0.14em] text-[#020C21] uppercase leading-none">
            BUILD YOUR WEB APPLICATION{" "}
            <span className="text-[#4A78B0]">GLOBALLY WITH PHP</span>
          </h2>
          <p className="font-satoshi text-xs sm:text-sm text-[#59627E] mt-3 leading-relaxed font-normal">
            Country-wise approximate development costs, hourly rates, and outsourcing scope across major global markets.
          </p>
        </div>

        {/* 1. MAIN GLOBAL PRICING TABLE */}
        <div className="relative rounded-2xl overflow-hidden border border-[#DDE4EE] bg-white shadow-2xl mb-12">
          {/* Table Header Filter (Mobile / Desktop Quick Select) */}
          <div className="p-4 sm:p-6 border-b border-[#DDE4EE] flex flex-wrap items-center justify-between gap-4 bg-[#F3F8FC]">
            <div className="flex items-center gap-2 font-bebas text-base tracking-[0.14em] uppercase text-[#020C21]">
              <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
              <span>GLOBAL COUNTRY-WISE DEVELOPMENT RATES</span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
              <button
                onClick={() => setSelectedCountry("All")}
                className={`px-3 py-1.5 rounded-2xl font-bebas tracking-[0.14em] uppercase transition-all cursor-pointer ${
                  selectedCountry === "All"
                    ? "bg-[#4A78B0] text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                    : "bg-[#E6EDF6] text-[#4D5B77] hover:bg-[#DDE4EE] hover:text-[#4A78B0] border border-[#DDE4EE]"
                }`}
              >
                ALL COUNTRIES
              </button>
              {pricingData.map((p) => (
                <button
                  key={p.country}
                  onClick={() => setSelectedCountry(p.country)}
                  className={`px-3 py-1.5 rounded-2xl font-bebas tracking-[0.14em] uppercase transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    selectedCountry === p.country
                      ? "bg-[#4A78B0] text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                      : "bg-[#E6EDF6] text-[#4D5B77] hover:bg-[#DDE4EE] hover:text-[#4A78B0] border border-[#DDE4EE]"
                  }`}
                >
                  <span>{p.flag}</span>
                  <span>{p.country}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#DDE4EE] bg-[#F3F8FC] font-bebas text-sm text-[#4A78B0] uppercase tracking-[0.14em]">
                  <th className="py-4 px-6">Country</th>
                  <th className="py-4 px-6">Basic Website (Approx.)</th>
                  <th className="py-4 px-6">E-commerce Website (Approx.)</th>
                  <th className="py-4 px-6">Hourly Fee (Approx.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE4EE]/40 text-xs font-mono">
                {filteredPricing.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-[#F3F8FC] transition-colors group"
                  >
                    <td className="py-4 px-6 font-bold text-[#020C21] flex items-center gap-2.5">
                      <span className="text-xl">{item.flag}</span>
                      <span className="font-bebas text-base tracking-[0.12em] uppercase">{item.country}</span>
                      {item.popular && (
                        <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-full bg-[#4A78B0]/20 text-[#4A78B0] border border-[#4A78B0]/40">
                          High Demand
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-[#020C21]">
                      <span className="text-[#020C21] font-mono">{item.basicWebsite}</span>
                    </td>
                    <td className="py-4 px-6 text-[#020C21]">
                      <span className="text-[#020C21] font-mono">{item.ecommerceWebsite}</span>
                    </td>
                    <td className="py-4 px-6 text-[#4D5B77]">
                      <span className="text-[#4A78B0] font-mono">{item.hourlyFee}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. GRID OF DETAILED SCOPE, COMPARISON & OPPORTUNITY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Popular Development Types */}
          <div className="rounded-2xl p-8 bg-white border border-[#DDE4EE] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#020C21] font-bebas text-lg tracking-[0.14em] uppercase mb-4 pb-3 border-b border-[#DDE4EE]">
                <Sparkles className="w-4 h-4 text-[#4A78B0]" />
                <span>POPULAR DEVELOPMENT TYPES</span>
              </div>
              <ul className="space-y-3">
                {developmentTypes.map((type, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#4D5B77]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4A78B0] mt-0.5 shrink-0" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Key Points to Remember */}
          <div className="rounded-2xl p-8 bg-white border border-[#DDE4EE] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#020C21] font-bebas text-lg tracking-[0.14em] uppercase mb-4 pb-3 border-b border-[#DDE4EE]">
                <Lightbulb className="w-4 h-4 text-[#4A78B0]" />
                <span>KEY POINTS TO REMEMBER</span>
              </div>
              <ul className="space-y-3">
                {keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#4D5B77] leading-relaxed font-normal">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4A78B0] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: India vs Other Countries – Quick Comparison */}
          <div className="rounded-2xl p-8 bg-white border border-[#DDE4EE] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#020C21] font-bebas text-lg tracking-[0.14em] uppercase mb-4 pb-3 border-b border-[#DDE4EE]">
                <Scale className="w-4 h-4 text-[#4A78B0]" />
                <span>INDIA VS OTHER COUNTRIES</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left font-mono">
                  <thead>
                    <tr className="text-[#59627E] border-b border-[#DDE4EE] pb-1 font-bebas uppercase tracking-[0.1em]">
                      <th className="py-2">Country</th>
                      <th className="py-2">Avg. Website</th>
                      <th className="py-2">Avg. E-com</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE4EE]/40">
                    {quickComparison.map((c, i) => (
                      <tr key={i} className="hover:bg-[#F3F8FC]">
                        <td className="py-2 font-medium text-[#020C21] flex items-center gap-1.5">
                          <span>{c.flag}</span>
                          <span>{c.country}</span>
                        </td>
                        <td className="py-2 text-[#4D5B77]">{c.avgWebsite}</td>
                        <td className="py-2 text-[#4A78B0]">{c.avgEcommerce}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Card 4: Business Opportunity */}
          <div className="rounded-2xl p-8 bg-white border border-[#DDE4EE] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#020C21] font-bebas text-lg tracking-[0.14em] uppercase mb-3 pb-3 border-b border-[#DDE4EE]">
                <Rocket className="w-4 h-4 text-[#4A78B0]" />
                <span>BUSINESS OPPORTUNITY</span>
              </div>
              <p className="text-xs text-[#59627E] leading-relaxed mb-4 font-normal">
                Partnering with our Jaipur engineering center delivers enterprise PHP &amp; Laravel architecture at 60–70% lower overhead than Western agencies.
              </p>
              
              <div className="p-4 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE]">
                <div className="text-xs font-mono text-[#4D5B77] mb-2 flex items-center gap-1.5 uppercase">
                  <TrendingUp className="w-3.5 h-3.5 text-[#4A78B0]" />
                  <span>EXAMPLE PROFIT MODEL:</span>
                </div>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-[#59627E]">Indian Client Project:</span>
                    <span className="font-bold text-[#020C21]">₹20,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#59627E]">Foreign Client Project:</span>
                    <span className="font-bold text-[#4A78B0]">₹50,000 – ₹1,00,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Tips for Developers */}
          <div className="rounded-2xl p-8 bg-white border border-[#DDE4EE] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#020C21] font-bebas text-lg tracking-[0.14em] uppercase mb-4 pb-3 border-b border-[#DDE4EE]">
                <Wrench className="w-4 h-4 text-[#4A78B0]" />
                <span>TIPS FOR DEVELOPERS</span>
              </div>
              <ul className="space-y-3">
                {tipsForDevelopers.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#4D5B77]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4A78B0] mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 6: Your Goal */}
          <div className="rounded-2xl p-8 bg-white border border-[#DDE4EE] shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center gap-2 text-[#020C21] font-bebas text-lg tracking-[0.14em] uppercase mb-4 pb-3 border-b border-[#DDE4EE]">
                <Target className="w-4 h-4 text-[#4A78B0]" />
                <span>YOUR GOAL</span>
              </div>
              <ol className="space-y-3">
                {goals.map((goal, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#4D5B77] font-normal">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#E6EDF6] text-[#4A78B0] font-mono font-bold text-xs shrink-0 border border-[#DDE4EE]">
                      {i + 1}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Stamp Badge */}
            <div className="mt-6 pt-3 border-t border-[#DDE4EE] flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#59627E] uppercase">Global Vision</span>
              <span className="px-3 py-1 rounded-full bg-[#4A78B0] text-white font-bebas text-xs tracking-[0.14em] uppercase shadow-md">
                CODE SMART.. GROW GLOBAL..
              </span>
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="rounded-2xl p-8 sm:p-10 bg-white border border-[#DDE4EE] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <span className="font-bebas text-xs tracking-[0.2em] text-[#4A78B0] uppercase block mb-1">
              // ARCHITECTURE SPRINT
            </span>
            <h4 className="font-bebas text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#020C21] leading-none">
              READY TO BUILD YOUR WEB APPLICATION?
            </h4>
            <p className="font-satoshi text-xs sm:text-sm text-[#59627E] mt-2 font-normal">
              Connect with Balaji Prime Media for high-speed PHP, Laravel &amp; Next.js engineering tailored for India and global markets.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {onOpenConsultation ? (
              <button
                onClick={() => onOpenConsultation("Website Development")}
                className="px-6 py-3.5 rounded-2xl bg-[#4A78B0] hover:bg-[#4A78B0] text-white font-bebas text-sm tracking-[0.16em] uppercase transition-all shadow-[0_10px_25px_rgba(37,99,235,0.35)] cursor-pointer flex items-center gap-2"
              >
                <span>GET INSTANT QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                href="/contact-us"
                className="px-6 py-3.5 rounded-2xl bg-[#4A78B0] hover:bg-[#4A78B0] text-white font-bebas text-sm tracking-[0.16em] uppercase transition-all shadow-[0_10px_25px_rgba(37,99,235,0.35)] cursor-pointer flex items-center gap-2"
              >
                <span>GET INSTANT QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
