"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Smartphone,
  Zap,
  Palette,
  Code2,
  Headphones,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Cpu,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Newspaper,
  MessageSquare,
  Users,
} from "lucide-react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

interface FlutterShowcaseViewProps {
  onOpenConsultation?: (appType?: string) => void;
}

export default function FlutterShowcaseView({
  onOpenConsultation,
}: FlutterShowcaseViewProps) {
  const [activeTab, setActiveTab] = useState<"sideBySide" | "inr" | "usd">("sideBySide");
  const [selectedApp, setSelectedApp] = useState<string>("All");

  const indiaPricing = [
    { type: "Basic App (e.g. Calculator, Notes)", inr: "₹5,000 – ₹8,000", popular: false },
    { type: "Business App (e.g. Shop, Service)", inr: "₹8,000 – ₹15,000", popular: true },
    { type: "Social Media App", inr: "₹15,000 – ₹25,000", popular: false },
    { type: "E-Commerce App", inr: "₹15,000 – ₹30,000", popular: true },
    { type: "Learning / Education App", inr: "₹12,000 – ₹20,000", popular: false },
    { type: "Healthcare App", inr: "₹15,000 – ₹25,000", popular: false },
    { type: "News / Media App", inr: "₹10,000 – ₹18,000", popular: false },
    { type: "Custom App (Any Type)", inr: "₹20,000+", popular: true },
  ];

  const internationalPricing = [
    { type: "Basic App", usd: "$80 – $120", popular: false },
    { type: "Business App", usd: "$120 – $200", popular: true },
    { type: "Social Media App", usd: "$200 – $350", popular: false },
    { type: "E-Commerce App", usd: "$250 – $400", popular: true },
    { type: "Learning / Education App", usd: "$180 – $300", popular: false },
    { type: "Healthcare App", usd: "$200 – $350", popular: false },
    { type: "News / Media App", usd: "$150 – $250", popular: false },
    { type: "Custom App (Any Type)", usd: "$300+", popular: true },
  ];

  const whyChooseUs = [
    { title: "High Quality & Clean Code", desc: "Production-grade Dart architecture with modular state management (BLoC/Provider)." },
    { title: "On-Time Delivery", desc: "Strict milestone-based sprints with live TestFlight / APK test links every week." },
    { title: "Affordable Price", desc: "Direct agency pricing with zero bloated overheads — maximum ROI on development." },
    { title: "Post-Delivery Support", desc: "Dedicated warranty, bug fixing, and continuous App Store / Play Store maintenance." },
    { title: "Firebase & API Integration", desc: "Seamless cloud database, push notifications, auth, and custom backend APIs." },
    { title: "Fully Responsive App", desc: "Flawless rendering on iPhone, iPad, Android smartphones, foldables & web browsers." },
  ];

  const popularProjects = [
    {
      name: "E-Commerce App",
      icon: <ShoppingBag className="w-5 h-5 text-[#1d4ed8]" />,
      desc: "Product catalogs, cart, payment gateways (Razorpay, Stripe) & live order tracking.",
      badge: "Top Seller",
    },
    {
      name: "Education App",
      icon: <GraduationCap className="w-5 h-5 text-amber-600" />,
      desc: "Video streaming, interactive quizzes, certificates, student progress & PDF notes.",
      badge: "High Growth",
    },
    {
      name: "Healthcare App",
      icon: <HeartPulse className="w-5 h-5 text-rose-600" />,
      desc: "Doctor appointments, tele-consultation video calls, e-prescriptions & health records.",
      badge: "HIPAA Compliant",
    },
    {
      name: "News / Media App",
      icon: <Newspaper className="w-5 h-5 text-[#0284c7]" />,
      desc: "Instant breaking news push notifications, category feeds, offline reading & dark mode.",
      badge: "Viral Traffic",
    },
    {
      name: "Chat & Social App",
      icon: <MessageSquare className="w-5 h-5 text-emerald-600" />,
      desc: "1-on-1 & group chat, real-time WebSockets, media sharing & voice/video calls.",
      badge: "Real-Time",
    },
    {
      name: "Admin Panel App",
      icon: <Users className="w-5 h-5 text-[#2563eb]" />,
      desc: "Executive role-based control dashboard, user verification, revenue analytics & logs.",
      badge: "Enterprise",
    },
  ];

  const handleBookApp = (appName: string) => {
    if (onOpenConsultation) {
      onOpenConsultation(`Flutter App: ${appName}`);
    } else {
      const waUrl = trackWhatsAppServiceClick({
        type: "whatsapp_click",
        service: `Flutter Mobile App: ${appName}`,
        sourcePage: "/services/flutter-app-dev",
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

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
              {/* Flutter Official Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-xs font-bold text-white mb-4 shadow-sm backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                <span>Build Once, Run Everywhere • Android | iOS | Web</span>
              </div>

              <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug mb-3 drop-shadow-xs">
                Flutter Project Development <br />
                <span className="text-blue-100 underline decoration-white/40 underline-offset-8">
                  Turn Your Idea into a Powerful App
                </span>
              </div>

              <p className="text-[13px] sm:text-[15px] text-blue-50 leading-relaxed max-w-xl mb-6">
                Single-codebase cross-platform mobile engineering built with Google&apos;s Flutter SDK. Get 60fps/120fps native performance on both iPhone and Android at 50% lower development cost.
              </p>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Zap className="w-5 h-5 text-amber-200 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Fast Performance</span>
                  <span className="text-[10px] text-blue-100">Native C++ Engine</span>
                </div>
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Palette className="w-5 h-5 text-white mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Beautiful UI/UX</span>
                  <span className="text-[10px] text-blue-100">Material 3 &amp; iOS</span>
                </div>
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Code2 className="w-5 h-5 text-emerald-200 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Clean Code</span>
                  <span className="text-[10px] text-blue-100">BLoC / Provider</span>
                </div>
                <div className="p-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-center">
                  <Headphones className="w-5 h-5 text-blue-100 mx-auto mb-1" />
                  <span className="text-xs font-bold text-white block">Ongoing Support</span>
                  <span className="text-[10px] text-blue-100">Store Updates</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleBookApp("New Project")}
                  className="px-7 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-xl transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Build My Flutter App Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppEnquiryUrl({
                    service: "Flutter App Development Estimate",
                    sourcePage: "/services/flutter-app-dev",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppServiceClick({
                      type: "whatsapp_click",
                      service: "Flutter App Development Estimate",
                      sourcePage: "/services/flutter-app-dev",
                    })
                  }
                  className="px-6 py-3.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer backdrop-blur-md"
                >
                  <span>💬 WhatsApp Fast Quote</span>
                </a>
              </div>
            </div>

            {/* Visual Phone Mockup Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-[36px] p-4 bg-white border-2 border-blue-200 shadow-2xl text-[#0f172a]">
                {/* Top Notch */}
                <div className="w-28 h-3 rounded-full bg-slate-200 mx-auto mb-4" />
                
                <div className="p-4 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe] text-center mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0f172a] mx-auto flex items-center justify-center text-2xl text-white font-black shadow-lg mb-2">
                    ⚡
                  </div>
                  <h3 className="text-base font-bold text-[#0f172a]">Flutter Hybrid Engine</h3>
                  <p className="text-[11px] text-[#1d4ed8] font-semibold">1 Single Codebase • iOS + Android</p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-[#475569]">Target Platforms</span>
                    <span className="text-[#1d4ed8] font-bold">Android, iOS, Web, macOS</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-[#475569]">Rendering Frame Rate</span>
                    <span className="text-emerald-700 font-bold">60fps – 120fps (Zero Lag)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-[#475569]">Development Time</span>
                    <span className="text-amber-700 font-bold">50% Faster vs Native</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#0f172a] text-center">
                  <span className="text-[11px] font-semibold text-white">
                    Backed by Google • Powers Google Pay &amp; BMW
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. ARCHITECTURE GUIDE */}
        <div className="mb-14 p-8 sm:p-10 rounded-3xl bg-white border border-[#bfdbfe] shadow-xl">
          <div className="flex items-center gap-2.5 text-[#1d4ed8] text-xs font-bold uppercase tracking-wider mb-2">
            <Cpu className="w-4 h-4 text-[#1d4ed8]" />
            <span>Complete Architecture Guide</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight mb-3">
            How Flutter Works &amp; Why Single-Codebase Wins
          </h3>
          <p className="text-[13px] sm:text-[14.5px] text-[#475569] leading-relaxed mb-7 max-w-4xl">
            Traditionally, launching on both Android and iOS required hiring <strong>two separate engineering teams</strong> (Kotlin/Java for Android and Swift for iOS), doubling development budgets and timelines. <br className="hidden sm:inline" />
            <strong>Google&apos;s Flutter SDK</strong> eliminates this overhead with a unified compiled architecture:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-2xl block mb-2">🎯</span>
              <h4 className="text-base font-bold text-[#0f172a] mb-2">1 Codebase = Android + iOS</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Your entire application is engineered once and compiles natively for both iPhone and Android devices — cutting cost and launch time by <strong>up to 50%</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-2xl block mb-2">⚡</span>
              <h4 className="text-base font-bold text-[#0f172a] mb-2">Native Compiled Performance</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Flutter is not a slow webview wrapper. It compiles directly to ARM machine code on the device GPU for ultra-smooth 60fps to 120fps animations.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-2xl block mb-2">🔒</span>
              <h4 className="text-base font-bold text-[#0f172a] mb-2">Enterprise Security &amp; Firebase</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Deep Google Cloud and Firebase integration with real-time push notifications, biometric Face/Touch ID authentication, and encrypted payment rails.
              </p>
            </div>
          </div>
        </div>

        {/* 3. DEDICATED PRICING TABLES (INDIA & INTERNATIONAL) */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Transparent Verified App Rates</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight">
                Flutter App Development Pricing
              </h3>
            </div>

            {/* View Switcher */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#edf5fd] border border-[#bfdbfe]">
              <button
                type="button"
                onClick={() => setActiveTab("sideBySide")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "sideBySide"
                    ? "bg-[#0f172a] text-white shadow-sm"
                    : "text-[#475569] hover:text-[#0f172a]"
                }`}
              >
                Side-by-Side
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inr")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "inr"
                    ? "bg-[#0f172a] text-white shadow-sm"
                    : "text-[#475569] hover:text-[#0f172a]"
                }`}
              >
                🇮🇳 India (INR)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("usd")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "usd"
                    ? "bg-[#0f172a] text-white shadow-sm"
                    : "text-[#475569] hover:text-[#0f172a]"
                }`}
              >
                🌐 International (USD)
              </button>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Table 1: India Pricing (INR - Indian Rupees) */}
            {(activeTab === "sideBySide" || activeTab === "inr") && (
              <div className="rounded-3xl overflow-hidden border border-emerald-200 bg-white shadow-xl">
                <div className="p-5 sm:p-6 border-b border-emerald-100 flex items-center justify-between bg-emerald-50">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">🇮🇳</span>
                    <div>
                      <h3 className="text-lg font-black text-[#0f172a]">India Pricing</h3>
                      <span className="text-xs text-emerald-700 font-semibold">(INR - Indian Rupees)</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white text-emerald-700 border border-emerald-200">
                    Economic Rates
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 bg-[#f8fafc] text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <th className="py-3 px-5">App Category</th>
                        <th className="py-3 px-5 text-right">Approx. Cost</th>
                        <th className="py-3 px-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {indiaPricing.map((item, i) => (
                        <tr key={i} className="hover:bg-[#f8fafc] transition-colors">
                          <td className="py-3.5 px-5 font-semibold text-[#0f172a] flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{item.type}</span>
                            {item.popular && (
                              <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Popular
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-5 text-right font-black text-emerald-700">
                            {item.inr}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              onClick={() => handleBookApp(item.type)}
                              className="px-3 py-1 rounded-lg bg-[#edf5fd] hover:bg-[#0f172a] text-[#1d4ed8] hover:text-white border border-[#bfdbfe] font-bold text-xs transition-all cursor-pointer"
                            >
                              Book →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Table 2: International Pricing (USD - US Dollars) */}
            {(activeTab === "sideBySide" || activeTab === "usd") && (
              <div className="rounded-3xl overflow-hidden border border-[#bfdbfe] bg-white shadow-xl">
                <div className="p-5 sm:p-6 border-b border-blue-100 flex items-center justify-between bg-[#edf5fd]">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">🌐</span>
                    <div>
                      <h3 className="text-lg font-black text-[#0f172a]">International Pricing</h3>
                      <span className="text-xs text-[#1d4ed8] font-semibold">(USD - US Dollars)</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white text-[#1d4ed8] border border-[#bfdbfe]">
                    Worldwide Delivery
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 bg-[#f8fafc] text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                        <th className="py-3 px-5">App Category</th>
                        <th className="py-3 px-5 text-right">Approx. Cost</th>
                        <th className="py-3 px-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {internationalPricing.map((item, i) => (
                        <tr key={i} className="hover:bg-[#f8fafc] transition-colors">
                          <td className="py-3.5 px-5 font-semibold text-[#0f172a] flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#2563eb] shrink-0" />
                            <span>{item.type}</span>
                            {item.popular && (
                              <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#edf5fd] text-[#1d4ed8] border border-[#bfdbfe]">
                                In Demand
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-5 text-right font-black text-[#1d4ed8]">
                            {item.usd}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              onClick={() => handleBookApp(item.type)}
                              className="px-3 py-1 rounded-lg bg-[#edf5fd] hover:bg-[#0f172a] text-[#1d4ed8] hover:text-white border border-[#bfdbfe] font-bold text-xs transition-all cursor-pointer"
                            >
                              Book →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4. POPULAR FLUTTER PROJECTS & APP USE CASES */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider">
              ✦ Popular Flutter Projects
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight mt-1">
              What Can We Build For You in Flutter?
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] mt-2">
              From enterprise SaaS apps to high-converting commerce engines, we deliver complete end-to-end architectures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularProjects.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-lg hover:border-[#2563eb] transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] flex items-center justify-center">
                      {p.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#edf5fd] text-[#1d4ed8] border border-[#bfdbfe]">
                      {p.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors mb-2">
                    {p.name}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed font-normal mb-5">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#64748b]">100% Custom Build</span>
                  <button
                    onClick={() => handleBookApp(p.name)}
                    className="text-xs font-bold text-[#1d4ed8] hover:text-[#0f172a] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Get Scope</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. WHY CHOOSE US? */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#bfdbfe] shadow-xl mb-12">
          <div className="flex items-center gap-2 text-[#1d4ed8] text-xs font-bold uppercase tracking-wider mb-2">
            <span>⭐ Why Choose Balaji Prime Media for Flutter?</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight mb-7">
            Engineered for Stability, Security &amp; Store Approvals
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((w, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#0f172a] mb-1">{w.title}</h4>
                  <p className="text-xs text-[#475569] leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. BOTTOM CTA BAR */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#5b9bd5] via-[#3f88c8] to-[#2563eb] border border-blue-200 text-center relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 tracking-tight">
              Ready to Turn Your Idea into a 60fps Flutter App?
            </h3>
            <p className="text-xs sm:text-sm text-blue-50 mb-8 leading-relaxed">
              Schedule a direct consultation with our Flutter technical lead. We provide wireframes, architecture roadmap, and milestone budget within 12 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => handleBookApp("Direct Project Call")}
                className="px-8 py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 transition-all cursor-pointer"
              >
                Request Free Architecture Proposal →
              </button>
              <a
                href={buildWhatsAppEnquiryUrl({
                  service: "Flutter Mobile App Project",
                  sourcePage: "/services/flutter-app-dev",
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppServiceClick({
                    type: "whatsapp_click",
                    service: "Flutter Mobile App Project",
                    sourcePage: "/services/flutter-app-dev",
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
