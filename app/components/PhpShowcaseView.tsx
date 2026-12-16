"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Server,
  Zap,
  ShieldCheck,
  Code2,
  Headphones,
  CheckCircle2,
  Database,
  Globe,
  ArrowRight,
  Sparkles,
  Cpu,
  Layers,
  Scale,
  Rocket,
  Wrench,
  Target,
  TrendingUp,
} from "lucide-react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

interface PhpShowcaseViewProps {
  onOpenConsultation?: (phpScope?: string) => void;
}

export default function PhpShowcaseView({
  onOpenConsultation,
}: PhpShowcaseViewProps) {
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
    { name: "Basic Website (Business / Portfolio)", desc: "High-speed business showcase & lead generation funnel." },
    { name: "Login / Registration System", desc: "Role-based authentication, password hashing & JWT security." },
    { name: "Student Management System", desc: "Attendance, fees, exams, grading & parent portal architecture." },
    { name: "E-commerce Website", desc: "Product catalog, multi-currency cart, payment gateways & orders." },
    { name: "Complete Business Software", desc: "Custom CRM, inventory tracking, invoice generation & audit logs." },
    { name: "Custom Web Application", desc: "Bespoke SaaS platform with custom database schemas & REST APIs." },
  ];

  const keyPoints = [
    "PHP development provides the most cost-effective full-stack engineering tier in India.",
    "International clients receive scalable enterprise architecture at competitive agency rates.",
    "Project pricing scales dynamically with custom APIs, security hardening, and UI/UX complexity.",
    "Dedicated ongoing SLA maintenance and server optimization retainers are available separately.",
  ];

  const tipsForDevelopers = [
    "Built on modern PHP 8+ JIT & Laravel MVC architecture.",
    "Clean responsive Tailwind & Blade UI/UX design systems.",
    "Strict SQL injection prevention, CSRF tokens & query indexing.",
    "Guaranteed milestone-based on-time delivery & SLA support.",
  ];

  const goals = [
    "Engineering scalable PHP web applications for domestic Indian enterprises.",
    "Delivering enterprise backend systems for USA, UK, Canada & UAE brands.",
    "Maintaining sub-second database performance with global engineering standards.",
  ];

  const handleBook = (title: string) => {
    if (onOpenConsultation) {
      onOpenConsultation(`PHP Project: ${title}`);
    } else {
      const waUrl = trackWhatsAppServiceClick({
        type: "whatsapp_click",
        service: `Full-Stack PHP Development: ${title}`,
        sourcePage: "/services/full-stack-php-dev",
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const filteredPricing =
    selectedCountry === "All"
      ? pricingData
      : pricingData.filter((item) => item.country === selectedCountry);

  return (
    <section className="relative py-14 sm:py-20 px-4 sm:px-6 md:px-12 z-10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. HERO BANNER */}
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-14 mb-14 border border-blue-200 bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#2563eb] shadow-xl">
          {/* Ambient Lighting Orbs */}
          <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-white/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-blue-200/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              {/* PHP Official Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-xs font-bold text-white mb-4 shadow-sm backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                <span>Build Your Website / Web Application Globally with PHP</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug mb-3 drop-shadow-xs">
                Full Stack PHP Development{" "}
                <span className="bg-gradient-to-r from-[#fef08a] via-[#bae6fd] to-[#ffffff] bg-clip-text text-transparent">
                  Cost in India &amp; Other Countries
                </span>
              </h2>

              <p className="text-[13px] sm:text-[15px] text-blue-50 leading-relaxed max-w-xl mb-6">
                Enterprise PHP 8.3 &amp; Laravel backend architecture engineered with normalized MySQL/PostgreSQL databases, secure JWT/OAuth authentication, and sub-second execution speeds worldwide.
              </p>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Zap className="w-5 h-5 text-amber-200 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Fast Performance</span>
                  <span className="text-[10px] text-blue-100">PHP 8.3 JIT</span>
                </div>
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Layers className="w-5 h-5 text-white mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Beautiful UI/UX</span>
                  <span className="text-[10px] text-blue-100">Tailwind + Blade</span>
                </div>
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Code2 className="w-5 h-5 text-emerald-200 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Clean Code</span>
                  <span className="text-[10px] text-blue-100">Laravel MVC</span>
                </div>
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Headphones className="w-5 h-5 text-blue-100 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Ongoing Support</span>
                  <span className="text-[10px] text-blue-100">Server &amp; DB SLA</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleBook("Full Stack PHP Architecture")}
                  className="px-7 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-xl transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Start Your PHP Web Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppEnquiryUrl({
                    service: "PHP Web Application Development Estimate",
                    sourcePage: "/services/full-stack-php-dev",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppServiceClick({
                      type: "whatsapp_click",
                      service: "PHP Web Application Development Estimate",
                      sourcePage: "/services/full-stack-php-dev",
                    })
                  }
                  className="px-6 py-3.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer backdrop-blur-md"
                >
                  <span>💬 WhatsApp Fast Quote</span>
                </a>
              </div>
            </div>

            {/* Visual PHP Stack Code Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-[32px] p-5 bg-white border-2 border-blue-200 shadow-2xl text-[#0f172a]">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[11px] font-mono text-[#1d4ed8] font-semibold">server.php • Laravel 11</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe] text-center mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0f172a] mx-auto flex items-center justify-center text-lg text-white font-black shadow-lg mb-2 font-mono">
                    &lt;?php
                  </div>
                  <h3 className="text-base font-bold text-[#0f172a]">Full-Stack PHP Engine</h3>
                  <p className="text-[11px] text-[#1d4ed8] font-semibold">Powers 77%+ of Global Web Applications</p>
                </div>

                <div className="space-y-2 mb-4 font-mono text-xs">
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 flex items-center justify-between">
                    <span className="text-[#64748b]">Framework</span>
                    <span className="text-[#1d4ed8] font-bold">Laravel MVC</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 flex items-center justify-between">
                    <span className="text-[#64748b]">Database Engine</span>
                    <span className="text-[#0f172a] font-bold">MySQL / PostgreSQL</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 flex items-center justify-between">
                    <span className="text-[#64748b]">Security Layer</span>
                    <span className="text-emerald-700 font-bold">CSRF + Bcrypt + OAuth</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#0f172a] text-center">
                  <span className="text-[11px] font-semibold text-white">
                    Code Smart.. Grow Global..
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. WHAT IS FULL-STACK PHP & HOW IT WORKS */}
        <div className="mb-14 p-8 sm:p-10 rounded-3xl bg-white border border-[#bfdbfe] shadow-xl">
          <div className="flex items-center gap-2.5 text-[#1d4ed8] text-xs font-bold uppercase tracking-wider mb-2">
            <Cpu className="w-4 h-4 text-[#1d4ed8]" />
            <span>Complete Architecture Deep-Dive</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight mb-3">
            What is Full-Stack PHP &amp; Why It Powers the Web
          </h2>
          <p className="text-[13px] sm:text-[14.5px] text-[#475569] leading-relaxed mb-7 max-w-4xl">
            PHP (Hypertext Preprocessor) is one of the world&apos;s <strong>most reliable server-side programming languages</strong> powering 77% of dynamic web infrastructure globally. <br className="hidden sm:inline" />
            Our Full-Stack PHP engineering connects frontend interfaces, secure backend APIs, and relational databases into one cohesive system:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-2xl block mb-2">⚡</span>
              <h4 className="text-base font-bold text-[#0f172a] mb-2">Modern PHP 8+ &amp; JIT Speed</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Modern PHP 8+ includes the Just-In-Time (JIT) compiler and OPcache so dynamic pages and complex database queries execute in milliseconds.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-2xl block mb-2">🛡️</span>
              <h4 className="text-base font-bold text-[#0f172a] mb-2">Laravel MVC Architecture</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Clean Model-View-Controller separation ensures long-term maintainability with built-in SQL injection defense, CSRF tokens, and encrypted session handling.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-2xl block mb-2">💰</span>
              <h4 className="text-base font-bold text-[#0f172a] mb-2">Highly Economical &amp; Scalable</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Deploy across any cloud or edge infrastructure with zero proprietary licensing fees, horizontal scaling, and straightforward ongoing maintenance.
              </p>
            </div>
          </div>
        </div>

        {/* 3. MAIN GLOBAL PRICING TABLE (COUNTRY-WISE) */}
        <div className="relative rounded-3xl overflow-hidden border border-[#bfdbfe] bg-white shadow-xl mb-14">
          <div className="p-4 sm:p-6 border-b border-[#bfdbfe] flex flex-wrap items-center justify-between gap-3 bg-[#f8fafc]">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0f172a]">
              <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
              <span>Full Stack PHP Development Cost in India &amp; Other Countries</span>
            </div>

            {/* Country Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
              <button
                onClick={() => setSelectedCountry("All")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  selectedCountry === "All"
                    ? "bg-[#0f172a] text-white shadow-sm"
                    : "bg-[#edf5fd] text-[#475569] hover:text-[#0f172a] border border-[#bfdbfe]"
                }`}
              >
                All Countries
              </button>
              {pricingData.map((p) => (
                <button
                  key={p.country}
                  onClick={() => setSelectedCountry(p.country)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                    selectedCountry === p.country
                      ? "bg-[#0f172a] text-white shadow-sm"
                      : "bg-[#edf5fd] text-[#475569] hover:text-[#0f172a] border border-[#bfdbfe]"
                  }`}
                >
                  <span>{p.flag}</span>
                  <span>{p.country}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#bfdbfe] bg-[#edf5fd] text-[13px] font-bold text-[#1d4ed8] uppercase tracking-wider">
                  <th className="py-4 px-6">Country</th>
                  <th className="py-4 px-6">Basic Website (Approx.)</th>
                  <th className="py-4 px-6">E-commerce Website (Approx.)</th>
                  <th className="py-4 px-6">Hourly Fee (Approx.)</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredPricing.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#f8fafc] transition-colors">
                    <td className="py-4 px-6 font-bold text-[#0f172a] flex items-center gap-2.5">
                      <span className="text-xl">{item.flag}</span>
                      <span>{item.country}</span>
                      {item.popular && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#edf5fd] text-[#1d4ed8] border border-[#bfdbfe]">
                          High Demand
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 font-bold text-emerald-700">
                      {item.basicWebsite}
                    </td>
                    <td className="py-4 px-6 font-bold text-[#0f172a]">
                      {item.ecommerceWebsite}
                    </td>
                    <td className="py-4 px-6 font-bold text-[#1d4ed8]">
                      {item.hourlyFee}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => handleBook(item.country)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#edf5fd] hover:bg-[#0f172a] text-[#1d4ed8] hover:text-white border border-[#bfdbfe] font-bold text-xs transition-all cursor-pointer"
                      >
                        Inquire →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. POPULAR DEVELOPMENT TYPES & CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {/* Card 1: Popular Development Types */}
          <div className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#1d4ed8] font-bold text-base mb-4 pb-2 border-b border-slate-100">
                <Sparkles className="w-5 h-5 text-[#2563eb]" />
                <span>Popular Development Types</span>
              </div>
              <ul className="space-y-3">
                {developmentTypes.map((type, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563eb] mt-0.5 shrink-0" />
                    <div>
                      <strong className="text-[#0f172a] block">{type.name}</strong>
                      <span className="text-[11px] text-[#64748b]">{type.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Key Points to Remember */}
          <div className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#0f172a] font-bold text-base mb-4 pb-2 border-b border-slate-100">
                <Sparkles className="w-5 h-5 text-[#2563eb]" />
                <span>Key Points to Remember</span>
              </div>
              <ul className="space-y-3.5">
                {keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-[#2563eb] mt-1.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: India vs Other Countries – Quick Comparison */}
          <div className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#1d4ed8] font-bold text-base mb-4 pb-2 border-b border-slate-100">
                <Scale className="w-5 h-5 text-[#2563eb]" />
                <span>India vs Other Countries – Quick Comparison</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="text-[#64748b] border-b border-slate-200 pb-1">
                      <th className="py-2">Country</th>
                      <th className="py-2">Avg. Website</th>
                      <th className="py-2">Avg. E-commerce</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {quickComparison.map((c, i) => (
                      <tr key={i} className="hover:bg-[#f8fafc]">
                        <td className="py-2 font-bold text-[#0f172a] flex items-center gap-1.5">
                          <span>{c.flag}</span>
                          <span>{c.country}</span>
                        </td>
                        <td className="py-2 text-emerald-700 font-bold">{c.avgWebsite}</td>
                        <td className="py-2 text-[#1d4ed8] font-bold">{c.avgEcommerce}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Card 4: Business Opportunity */}
          <div className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#0f172a] font-bold text-base mb-3 pb-2 border-b border-slate-100">
                <Rocket className="w-5 h-5 text-[#2563eb]" />
                <span>Global Cost Efficiency</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                Partnering with our engineering center delivers identical enterprise Laravel architecture at 60–70% lower overhead than Western agencies.
              </p>
              
              <div className="p-3.5 rounded-xl bg-[#edf5fd] border border-[#bfdbfe]">
                <div className="text-xs font-bold text-[#1d4ed8] mb-2 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Typical Budget Comparison:</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#0f172a]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Domestic India Project:</span>
                    </span>
                    <span className="font-bold text-emerald-700">₹20,000+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2563eb]" />
                      <span>Global Enterprise Scope:</span>
                    </span>
                    <span className="font-bold text-[#1d4ed8]">₹50,000 – ₹1,00,000+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Engineering Standards */}
          <div className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-base mb-4 pb-2 border-b border-slate-100">
                <Wrench className="w-5 h-5 text-emerald-600" />
                <span>Engineering Standards</span>
              </div>
              <ul className="space-y-3">
                {tipsForDevelopers.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 6: Delivery Focus */}
          <div className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center gap-2 text-[#1d4ed8] font-bold text-base mb-4 pb-2 border-b border-slate-100">
                <Target className="w-5 h-5 text-[#2563eb]" />
                <span>Our Delivery Focus</span>
              </div>
              <ol className="space-y-3">
                {goals.map((goal, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#edf5fd] text-[#1d4ed8] font-bold text-xs shrink-0 border border-[#bfdbfe]">
                      {i + 1}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Stamp Badge */}
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-[#64748b]">Global Vision</span>
              <span className="px-3 py-1 rounded-full bg-[#0f172a] text-white font-black text-xs shadow-md tracking-wider">
                Code Smart.. Grow Global..
              </span>
            </div>
          </div>
        </div>

        {/* 5. BOTTOM DIRECT ACTION BANNER */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#5b9bd5] via-[#3f88c8] to-[#2563eb] border border-blue-200 text-center relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 tracking-tight">
              Ready to Build Your Full-Stack PHP Web Application?
            </h3>
            <p className="text-xs sm:text-sm text-blue-50 mb-8 leading-relaxed">
              Connect with Balaji Prime Media for robust, scalable Laravel &amp; PHP engineering tailored for India, USA, UK, Canada, Australia, and UAE markets.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => handleBook("Consultation Call")}
                className="px-8 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 transition-all cursor-pointer"
              >
                Request Free Architecture Proposal →
              </button>
              <a
                href={buildWhatsAppEnquiryUrl({
                  service: "Full-Stack PHP Web Project",
                  sourcePage: "/services/full-stack-php-dev",
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppServiceClick({
                    type: "whatsapp_click",
                    service: "Full-Stack PHP Web Project",
                    sourcePage: "/services/full-stack-php-dev",
                  })
                }
                className="px-8 py-3.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-semibold text-xs sm:text-sm transition-all cursor-pointer backdrop-blur-md"
              >
                Chat on WhatsApp 💬
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
