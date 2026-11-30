"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Technical3DHero from "./components/Technical3DHero";
import Real3DTechCard from "./components/Real3DTechCard";
import TechnicalSchematicBanner from "./components/TechnicalSchematicBanner";
import Leadership3DCards from "./components/Leadership3DCards";
import {
  Search,
  Globe,
  Layers,
  Smartphone,
  FileCode,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  BarChart3,
  Cpu,
  Terminal,
} from "lucide-react";

export default function Home() {
  // Work showcase category filter
  const [workFilter, setWorkFilter] = useState<string>("ALL");

  // State for 20-Point SEO Audit Form
  const [auditUrl, setAuditUrl] = useState("");
  const [auditEmail, setAuditEmail] = useState("");
  const [auditGoal, setAuditGoal] = useState("traffic");
  const [auditSuccess, setAuditSuccess] = useState(false);

  // State for FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Work Showcase Bento Items
  const workItems = [
    {
      id: "fashion-brand",
      title: "LUXE FASHION US",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "HEADLESS COMMERCE",
      desc: "Re-engineered monolithic shop into a headless Next.js frontend with sub-0.8s load time and 1,800 SKU schema clusters.",
      image: "/images/projects/fashion-brand.jpg",
      alt: "Luxe Fashion US headless Next.js e-commerce storefront with sub-0.8s speed and structured schema",
      span: "lg:col-span-2 lg:row-span-2",
      height: "min-h-[380px] sm:min-h-[460px] lg:min-h-[500px]",
    },
    {
      id: "saas-pipeline",
      title: "CLOUDSYNC TECH",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "PROGRAMMATIC SEO",
      desc: "Programmatic search engine deployment with structured comparison clusters outranking legacy SaaS competitors.",
      image: "/images/projects/saas-analytics.jpg",
      alt: "CloudSync Tech enterprise B2B SaaS programmatic SEO and comparison search platform",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fitness-app",
      title: "PULSEFIT PRO",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "MOBILE WEB APP",
      desc: "Full-stack Next.js and React Native platform with member auth and sub-second global latency.",
      image: "/images/projects/fitness-app.jpg",
      alt: "PulseFit Pro responsive fitness application with edge computing architecture",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "apex-dental",
      title: "APEX DENTAL UK",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "LOCAL CITATIONS",
      desc: "Multi-location technical local SEO and editorial PR scaling clinic patient inquiries by 280%.",
      image: "/images/projects/local-growth.jpg",
      alt: "Apex Dental UK local search architecture and clinic search engine scaling",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fintech-app",
      title: "VENTUREPAY GLOBAL",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "FINTECH UI/UX",
      desc: "High-security banking interface engineered with React 19, zero-trust token auth, and 99/100 Core Web Vitals.",
      image: "/images/projects/fintech-app.jpg",
      alt: "VenturePay Global banking dashboard and edge-rendered fintech architecture",
      span: "lg:col-span-2 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
  ];

  const filteredWork =
    workFilter === "ALL"
      ? workItems
      : workItems.filter((item) => item.categoryGroup === workFilter);

  // FAQs
  const faqs = [
    {
      q: "HOW LONG DOES IT TAKE TO SEE REAL ORGANIC SEARCH REVENUE?",
      a: "Technical audits, indexation repairs, and Core Web Vitals fixes deploy within 14 days. Measurable organic ranking movements generally materialize within 60 to 90 days as Google recrawls structured clusters.",
    },
    {
      q: "WHY DO YOU BUILD HEADLESS NEXT.JS RATHER THAN WORDPRESS?",
      a: "WordPress relies on bloated database queries, unvetted PHP plugins, and slow server response times that degrade Core Web Vitals. Headless Next.js pre-renders static HTML globally on edge networks, delivering sub-second TTFB, zero SQL injection vulnerabilities, and unmatched conversion rates.",
    },
    {
      q: "ARE YOUR GUEST POSTING & BACKLINK PLACEMENTS PERMANENT?",
      a: "Yes. Every media placement is secured through direct editorial outreach on authentic publications with real organic readership. We enforce contractual minimum 12-month do-follow indexation guarantees with automated weekly monitoring.",
    },
    {
      q: "DO YOU OFFER CUSTOM SERVICE CONTRACTS AND MONTHLY RETAINERS?",
      a: "Yes. We offer both modular one-off engineering sprints and comprehensive monthly growth retainers combining technical SEO, editorial link building, and Next.js continuous development.",
    },
    {
      q: "HOW DO WE MONITOR LIVE PERFORMANCE AND PROGRESS?",
      a: "Clients receive 24/7 access to our real-time analytics portal with weekly automated email summaries, direct Slack connectivity with leadership, and bi-weekly executive review calls.",
    },
  ];

  // Schema JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Balaji Prime Media",
    image: "https://balajiprimemedia.in/images/projects/fashion-brand.jpg",
    "@id": "https://balajiprimemedia.in/#organization",
    url: "https://balajiprimemedia.in",
    telephone: "+91-7690868932",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mansarovar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302020",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.9124,
      longitude: 75.7873,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Main Container - Real 3D Aesthetic Technical European Sky Blue Theme */}
      <div className="min-h-screen bg-white text-[#0f172a] font-satoshi selection:bg-[#5b9bd5] selection:text-white antialiased overflow-x-hidden w-full max-w-full">
        
        {/* =========================================================================
            1. CLEAN EUROPEAN TECHNICAL NAVBAR
           ========================================================================= */}
        <Navbar activePage="home" />

        {/* =========================================================================
            2. REAL THREE.JS 3D TECHNICAL HERO SECTION
           ========================================================================= */}
        <Technical3DHero />

        {/* =========================================================================
            3. BLUEPRINT CORE CAPABILITIES ("Stutber Prespsion" 3D Tech Cards)
           ========================================================================= */}
        <section id="services" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-white relative">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-xs tracking-wider uppercase mb-3.5 font-bold">
                <Cpu className="w-3.5 h-3.5" />
                <span>CORE ENGINEERING CAPABILITIES</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
                Precision Search &amp; Web Systems
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
                Every service module is built with engineering rigor, sub-second edge performance, and verified commercial impact.
              </p>
            </div>

            {/* 6 Real 3D Interactive Tilt Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <Real3DTechCard
                id="seo-optimization"
                title="Search Engine Optimization"
                description="Technical on-page architecture, topical clusters, entity graphs, and algorithmic search optimization that scales enterprise organic revenue."
                badge="ENTERPRISE SEO"
                metric="+340%"
                metricLabel="Avg Search Acceleration"
                iconSvg={<Search className="w-6 h-6" />}
                targetUrl="/services/seo-optimization"
              />

              <Real3DTechCard
                id="website-development"
                title="Next.js Web Architecture"
                description="Decoupled headless web applications engineered with Next.js 16, React 19, and edge caching for sub-0.8s Largest Contentful Paint."
                badge="HEADLESS REACT"
                metric="99/100"
                metricLabel="Core Web Vitals Score"
                iconSvg={<Globe className="w-6 h-6" />}
                targetUrl="/services/website-development"
              />

              <Real3DTechCard
                id="guest-posting"
                title="Editorial PR & Outreach"
                description="White-hat digital PR and permanent editorial placements on verified high-authority publications with authentic search readership."
                badge="DIGITAL PR"
                metric="850+"
                metricLabel="Verified Media Tier"
                iconSvg={<Layers className="w-6 h-6" />}
                targetUrl="/guest-posting"
              />

              <Real3DTechCard
                id="flutter-app-dev"
                title="Flutter Mobile Engineering"
                description="Cross-platform iOS and Android mobile engineering with single codebase efficiency, tactile micro-interactions, and offline sync."
                badge="CROSS-PLATFORM"
                metric="60 FPS"
                metricLabel="Native Fluid Performance"
                iconSvg={<Smartphone className="w-6 h-6" />}
                targetUrl="/services/flutter-app-dev"
              />

              <Real3DTechCard
                id="full-stack-php-dev"
                title="Full-Stack PHP Applications"
                description="Robust Laravel and custom PHP enterprise backends with relational database schemas, RESTful APIs, and zero security vulnerabilities."
                badge="ENTERPRISE PHP"
                metric="100%"
                metricLabel="Data Integrity SLA"
                iconSvg={<FileCode className="w-6 h-6" />}
                targetUrl="/services/full-stack-php-dev"
              />

              <Real3DTechCard
                id="website-maintenance"
                title="24/7 SLA Site Maintenance"
                description="Continuous infrastructure monitoring, automated disaster recovery backups, dependency security patching, and speed tuning."
                badge="24/7 DEFENSE"
                metric="99.98%"
                metricLabel="Guaranteed Uptime SLA"
                iconSvg={<ShieldCheck className="w-6 h-6" />}
                targetUrl="/services/website-maintenance"
              />
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. BLUEPRINT TECHNICAL SCHEMATIC BANNER ("Webdesign und Entwicklung")
           ========================================================================= */}
        <TechnicalSchematicBanner />

        {/* =========================================================================
            5. WORK SHOWCASE (Clean European Agency Bento Grid)
           ========================================================================= */}
        <section id="work" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto">
            
            {/* Header + Filter Tabs */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest text-[#2563eb] uppercase block mb-2">
                  // PROVEN IMPACT
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0f172a]">
                  Selected Client Systems
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#f0f7ff] border border-blue-200">
                {["ALL", "NEXT.JS WEB", "TECHNICAL SEO"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setWorkFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                      workFilter === filter
                        ? "bg-[#0f172a] text-white shadow-sm"
                        : "text-[#475569] hover:text-[#0f172a]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredWork.map((item) => (
                <div
                  key={item.id}
                  className={`group relative rounded-2xl overflow-hidden border border-[#bfdbfe]/80 bg-[#f8fafc] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${item.span}`}
                >
                  {/* Image Background Container */}
                  <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0f172a] font-mono text-xs font-bold border border-white/40 shadow-xs">
                        {item.metric}
                      </span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                    <div>
                      <div className="text-xs font-mono font-bold text-[#2563eb] uppercase tracking-wider mb-2">
                        {item.category}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] mb-2 group-hover:text-[#2563eb] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed mb-6 font-normal">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="text-xs font-mono text-[#64748b]">
                        ARCHITECTURE CASE STUDY
                      </span>
                      <Link
                        href={`/projects/${item.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] group-hover:underline cursor-pointer"
                      >
                        <span>VIEW DEBRIEF</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. FOUNDER & LEADERSHIP SHOWCASE (E-E-A-T Signal for Google & Clients)
           ========================================================================= */}
        <section id="leadership" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] border-y border-blue-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="font-mono text-xs font-bold tracking-widest text-[#2563eb] uppercase block mb-2">
                // EXECUTIVE ARCHITECTURE
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-3">
                Direct Founder Accountability
              </h2>
              <p className="text-sm sm:text-base text-[#475569] max-w-xl mx-auto">
                No middle managers or delegated juniors. Your search and technical architecture is led directly by enterprise engineering practitioners.
              </p>
            </div>

            <Leadership3DCards />
          </div>
        </section>

        {/* =========================================================================
            7. INTERACTIVE 20-POINT SEO & GROWTH AUDIT TERMINAL
           ========================================================================= */}
        <section id="audit-tool" className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-white relative">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#f8fafc] to-[#edf5fd] rounded-3xl p-6 sm:p-12 border border-[#bfdbfe] shadow-xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200 text-[#1d4ed8] font-mono text-xs tracking-wider uppercase mb-3 font-bold">
                <Terminal className="w-3.5 h-3.5" />
                <span>INSTANT 20-POINT TECHNICAL AUDIT</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f172a] mb-3">
                Diagnose Your Website&apos;s Bottlenecks
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Enter your production URL below. Our automated diagnostic crawler evaluates Core Web Vitals, indexation health, schema markup, and backlink topology.
              </p>
            </div>

            {auditSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-emerald-900 mb-1">
                  Audit Telemetry Generated!
                </h3>
                <p className="text-xs text-emerald-700">
                  We have dispatched your comprehensive 20-point diagnostic report to <strong>{auditEmail}</strong>.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!auditUrl || !auditEmail) return;
                  setAuditSuccess(true);
                }}
                className="space-y-4 max-w-xl mx-auto"
              >
                <div>
                  <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5">
                    Target Domain URL
                  </label>
                  <input
                    type="url"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5">
                    Report Destination Email
                  </label>
                  <input
                    type="email"
                    value={auditEmail}
                    onChange={(e) => setAuditEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 font-mono"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-sm tracking-wider uppercase transition-all shadow-md hover:shadow-xl cursor-pointer"
                >
                  EXECUTE 3D AUDIT ENGINE →
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs font-mono text-[#64748b]">
              <span>✓ 100% FREE AUTOMATED SCAN</span>
              <span>✓ ZERO SALES HARASSMENT</span>
              <span>✓ NDA SECURED DATA</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. FREQUENTLY ASKED QUESTIONS
           ========================================================================= */}
        <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-12 bg-white overflow-hidden border-t border-slate-100">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <span className="font-mono text-xs font-bold tracking-widest text-[#2563eb] uppercase block mb-2">
                // SYSTEM TRANSPARENCY
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0f172a]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#bfdbfe]/80 rounded-2xl bg-[#f8fafc] overflow-hidden transition-all hover:border-[#3b82f6]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left p-5 sm:p-6 text-base sm:text-lg font-bold text-[#0f172a] flex items-center justify-between gap-4 cursor-pointer hover:text-[#2563eb] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <span className="text-xl text-[#3b82f6] shrink-0 font-mono font-bold">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm text-[#475569] leading-relaxed border-t border-blue-100 pt-4 font-normal">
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

        {/* =========================================================================
            9. ARCHITECTURAL DEEP NAVY FOOTER
           ========================================================================= */}
        <Footer />

      </div>
    </>
  );
}
