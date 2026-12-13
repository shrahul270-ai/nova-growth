"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Technical3DHero from "./Technical3DHero";
import Real3DTechCard from "./Real3DTechCard";
import TechnicalSchematicBanner from "./TechnicalSchematicBanner";
import Leadership3DCards from "./Leadership3DCards";
import {
  Search,
  Globe,
  Layers,
  Smartphone,
  FileCode,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Cpu,
} from "lucide-react";

export interface HomeFaqItem {
  q: string;
  a: string;
}

export default function HomeClient({ faqs }: { faqs: HomeFaqItem[] }) {
  const [workFilter, setWorkFilter] = useState<string>("ALL");
  const [auditUrl, setAuditUrl] = useState("");
  const [auditEmail, setAuditEmail] = useState("");
  const [auditSubmitting, setAuditSubmitting] = useState(false);
  const [auditSuccess, setAuditSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const workItems = [
    {
      id: "local-growth",
      title: "JAIPUR LOCAL SEO & MAPS BLUEPRINT",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "LOCAL SEO + GBP",
      desc: "Google Business Profile optimization, NAP directory consistency, and area pages for Jaipur clinics, showrooms, and service businesses.",
      image: "/images/projects/local-growth.jpg",
      alt: "Jaipur local search and Google Maps optimization blueprint",
      span: "lg:col-span-2 lg:row-span-2",
      href: "/seo-services-jaipur",
    },
    {
      id: "fashion-brand",
      title: "HEADLESS E-COMMERCE STOREFRONT",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "STOREFRONT MODEL",
      desc: "Next.js e-commerce architecture with clean URL canonicals, Product JSON-LD schema, and mobile-first checkout flows.",
      image: "/images/projects/fashion-brand.jpg",
      alt: "Headless Next.js e-commerce storefront architecture blueprint",
      span: "lg:col-span-1 lg:row-span-1",
      href: "/projects/fashion-brand",
    },
    {
      id: "saas-pipeline",
      title: "B2B SAAS PROGRAMMATIC SEO",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "SSR + SCHEMA",
      desc: "Server-rendered comparison and integration landing pages built to remove client-side crawl traps.",
      image: "/images/projects/saas-analytics.jpg",
      alt: "B2B SaaS technical SEO and comparison page blueprint",
      span: "lg:col-span-1 lg:row-span-1",
      href: "/projects/saas-pipeline",
    },
    {
      id: "fitness-app",
      title: "CROSS-PLATFORM MOBILE & WEB APP",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "MOBILE + WEB",
      desc: "Unified Next.js and Flutter product experience designed for fast onboarding and clean analytics attribution.",
      image: "/images/projects/fitness-app.jpg",
      alt: "Mobile and web application engineering blueprint",
      span: "lg:col-span-1 lg:row-span-1",
      href: "/projects/fitness-app",
    },
    {
      id: "fintech-app",
      title: "TRUST-FIRST BUSINESS WEB PORTAL",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "CLEAN UX + SECURITY",
      desc: "Accessible, server-rendered business web portal built with React 19, clean API validation, and Core Web Vitals tuning.",
      image: "/images/projects/fintech-app.jpg",
      alt: "Fast, accessible business web portal architecture",
      span: "lg:col-span-2 lg:row-span-1",
      href: "/website-development-jaipur",
    },
  ];

  const filteredWork =
    workFilter === "ALL"
      ? workItems
      : workItems.filter((item) => item.categoryGroup === workFilter);

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditUrl || !auditEmail) return;
    setAuditSubmitting(true);
    try {
      await fetch("/api/db/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "seo_audit_request",
          name: auditEmail.split("@")[0],
          email: auditEmail,
          website: auditUrl,
          service: "Free 20-Point SEO Audit",
          sourceUrl: "/",
          message: `Requested manual & automated SEO audit for ${auditUrl}`,
        }),
      });
    } catch {
      // Proceed to confirmation UI even if logging fails
    } finally {
      setAuditSubmitting(false);
      setAuditSuccess(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#EAF3FA] text-[#020C21] font-satoshi selection:bg-[#4A78B0] selection:text-white antialiased overflow-x-hidden w-full max-w-full">
      <div className="relative">
        <Navbar activePage="home" variant="hero-glass" />
        <Technical3DHero />
      </div>

      {/* Core Services */}
      <section id="services" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white/85 backdrop-blur-md text-[#4A78B0] font-mono text-xs tracking-wider uppercase mb-3.5 font-bold shadow-xs">
              <Cpu className="w-3.5 h-3.5" />
              <span>JAIPUR SEO &amp; WEB DEVELOPMENT SERVICES</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#020C21] mb-4">
              Practical SEO &amp; Website Solutions for Growing Businesses
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#4D5B77] leading-relaxed max-w-2xl mx-auto">
              From Mansarovar, Malviya Nagar, and Vaishali Nagar to brands across India, we build fast websites and transparent Google Search &amp; Maps campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <Real3DTechCard
              id="seo-jaipur"
              title="Local & Technical SEO in Jaipur"
              description="Google Business Profile optimization, Jaipur local citations, on-page keyword structure, and Search Console reporting for real calls and leads."
              badge="JAIPUR LOCAL SEO"
              metric="SEO + GBP"
              metricLabel="Google Search & Maps"
              iconSvg={<Search className="w-6 h-6" />}
              targetUrl="/seo-services-jaipur"
            />

            <Real3DTechCard
              id="website-development"
              title="Website Development (Next.js & WP)"
              description="Fast, mobile-first business websites and e-commerce stores built with Next.js App Router, React 19, and clean technical SEO from day one."
              badge="WEB DEVELOPMENT"
              metric="Next.js + WP"
              metricLabel="Mobile-First Builds"
              iconSvg={<Globe className="w-6 h-6" />}
              targetUrl="/website-development-jaipur"
            />

            <Real3DTechCard
              id="guest-posting"
              title="Editorial PR & Media Outreach"
              description="White-hat digital PR and contributed articles on vetted publications following Google Search Essentials and proper link disclosures."
              badge="DIGITAL PR"
              metric="Editorial PR"
              metricLabel="Policy-Compliant Outreach"
              iconSvg={<Layers className="w-6 h-6" />}
              targetUrl="/guest-posting"
            />

            <Real3DTechCard
              id="flutter-app-dev"
              title="Flutter Mobile Applications"
              description="Cross-platform iOS and Android apps built from a single codebase with smooth performance, clean APIs, and store launch support."
              badge="MOBILE APPS"
              metric="iOS + Android"
              metricLabel="Single Codebase"
              iconSvg={<Smartphone className="w-6 h-6" />}
              targetUrl="/services/flutter-app-dev"
            />

            <Real3DTechCard
              id="full-stack-php-dev"
              title="PHP & Laravel Web Portals"
              description="Custom Laravel and PHP business backends with normalized relational databases, RESTful APIs, and OWASP-aligned security practices."
              badge="BACKEND SYSTEMS"
              metric="PHP / Laravel"
              metricLabel="Custom Business Software"
              iconSvg={<FileCode className="w-6 h-6" />}
              targetUrl="/services/full-stack-php-dev"
            />

            <Real3DTechCard
              id="website-maintenance"
              title="Website Maintenance & Support"
              description="Scheduled encrypted backups, security patch updates, uptime monitoring, and ongoing speed & content updates for active sites."
              badge="ONGOING SUPPORT"
              metric="24/7 Monitor"
              metricLabel="Backups & Updates"
              iconSvg={<ShieldCheck className="w-6 h-6" />}
              targetUrl="/services/website-maintenance"
            />
          </div>
        </div>
      </section>

      <TechnicalSchematicBanner />

      {/* Solution Blueprints */}
      <section id="work" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] border-b border-white/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <span className="font-mono text-xs font-bold tracking-widest text-[#4A78B0] uppercase block mb-2">
                // SOLUTION BLUEPRINTS
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#020C21]">
                How We Build &amp; Rank Websites
              </h2>
              <p className="text-xs sm:text-sm text-[#59627E] mt-2 max-w-xl">
                Representative architectures for Jaipur local businesses, e-commerce catalogs, and SaaS platforms. Live anonymized Search Console walkthroughs are shared on discovery calls.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/85 shadow-xs">
              {["ALL", "NEXT.JS WEB", "TECHNICAL SEO"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setWorkFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                    workFilter === filter
                      ? "bg-[#0F1B31] text-white shadow-sm"
                      : "text-[#4D5B77] hover:text-[#020C21]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredWork.map((item) => (
              <div
                key={item.id}
                className={`group relative rounded-3xl overflow-hidden border border-white/85 bg-white/85 backdrop-blur-md shadow-[0_14px_34px_rgba(28,52,92,0.06)] hover:shadow-[0_20px_44px_rgba(28,52,92,0.10)] transition-all duration-300 flex flex-col justify-between ${item.span}`}
              >
                <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#E6EDF6]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#020C21] font-mono text-xs font-bold border border-white/60 shadow-xs">
                      {item.metric}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="text-xs font-mono font-bold text-[#4A78B0] uppercase tracking-wider mb-2">
                      {item.category}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#020C21] mb-2 group-hover:text-[#4A78B0] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4D5B77] leading-relaxed mb-6 font-normal">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DDE4EE] flex items-center justify-between">
                    <span className="text-xs font-mono text-[#59627E]">
                      SOLUTION BLUEPRINT
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A78B0] hover:text-[#020C21] group-hover:underline cursor-pointer"
                    >
                      <span>VIEW BLUEPRINT</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] border-y border-white/70 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-xs font-bold tracking-widest text-[#4A78B0] uppercase block mb-2">
              // JAIPUR LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#020C21] mb-3">
              Direct Founder Accountability
            </h2>
            <p className="text-sm sm:text-base text-[#4D5B77] max-w-xl mx-auto">
              Work directly with Aarav Mehta and our Mansarovar, Jaipur engineering and SEO team—no hand-offs to anonymous account managers.
            </p>
          </div>

          <Leadership3DCards />
        </div>
      </section>

      {/* Interactive SEO Audit Request */}
      <section id="audit-tool" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] relative">
        <div className="max-w-4xl mx-auto bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-12 border border-white/90 shadow-[0_18px_40px_rgba(28,52,92,0.07)]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6EDF6] border border-[#DDE4EE] text-[#4A78B0] font-mono text-xs tracking-wider uppercase mb-3 font-bold">
              <Terminal className="w-3.5 h-3.5" />
              <span>FREE WEBSITE &amp; LOCAL SEO AUDIT</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#020C21] mb-3">
              Check Your Website&apos;s SEO &amp; Speed Issues
            </h2>
            <p className="text-xs sm:text-sm text-[#4D5B77] leading-relaxed">
              Submit your URL below for a reviewed audit from our Jaipur team, or run our instant automated check right away.
            </p>
          </div>

          {auditSuccess ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900">
                Audit Request Received!
              </h3>
              <p className="text-xs text-emerald-700">
                We have logged your audit request for <strong>{auditUrl}</strong> and will email your checklist to <strong>{auditEmail}</strong>.
              </p>
              <Link
                href="/audit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1B31] text-white text-xs font-bold hover:bg-[#1A2B45] transition-colors"
              >
                <span>Run Instant On-Page Scan Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleAuditSubmit} className="space-y-4 max-w-xl mx-auto">
              <div>
                <label className="block text-xs font-mono font-bold text-[#020C21] uppercase tracking-wider mb-1.5">
                  Your Website URL
                </label>
                <input
                  type="url"
                  value={auditUrl}
                  onChange={(e) => setAuditUrl(e.target.value)}
                  placeholder="https://yourcompany.in"
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F8FC] border border-[#DDE4EE] text-[#020C21] text-sm focus:bg-white focus:outline-none focus:border-[#4A78B0] font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-[#020C21] uppercase tracking-wider mb-1.5">
                  Email for Audit Report
                </label>
                <input
                  type="email"
                  value={auditEmail}
                  onChange={(e) => setAuditEmail(e.target.value)}
                  placeholder="name@company.in"
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F8FC] border border-[#DDE4EE] text-[#020C21] text-sm focus:bg-white focus:outline-none focus:border-[#4A78B0] font-mono"
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={auditSubmitting}
                  className="flex-1 py-4 rounded-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-sm tracking-wider uppercase transition-all shadow-md hover:shadow-xl cursor-pointer disabled:opacity-50"
                >
                  {auditSubmitting ? "SUBMITTING..." : "REQUEST FREE SEO AUDIT →"}
                </button>
                <Link
                  href="/audit"
                  className="py-4 px-6 rounded-full bg-white hover:bg-[#E6EDF6] text-[#020C21] border border-[#DDE4EE] font-bold text-sm tracking-wider uppercase text-center transition-all"
                >
                  INSTANT SCANNER
                </Link>
              </div>
            </form>
          )}

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs font-mono text-[#59627E]">
            <span>✓ FREE WEBSITE AUDIT</span>
            <span>✓ NO OBLIGATION</span>
            <span>✓ DIRECT FOUNDER REVIEW</span>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] overflow-hidden border-t border-white/70">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="font-mono text-xs font-bold tracking-widest text-[#4A78B0] uppercase block mb-2">
              // CLEAR ANSWERS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#020C21]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-white/85 rounded-2xl bg-white/85 backdrop-blur-md overflow-hidden transition-all hover:border-[#4A78B0]/50 shadow-[0_8px_24px_rgba(28,52,92,0.04)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 text-base sm:text-lg font-bold text-[#020C21] flex items-center justify-between gap-4 cursor-pointer hover:text-[#4A78B0] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="text-xl text-[#4A78B0] shrink-0 font-mono font-bold">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm text-[#4D5B77] leading-relaxed border-t border-[#DDE4EE] pt-4 font-normal">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
